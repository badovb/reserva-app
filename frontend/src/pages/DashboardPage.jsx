import { useEffect, useState } from 'react'
import { toast } from 'sonner'
import { useNavigate } from 'react-router-dom'
import ReservationForm from '../components/ReservationForm'
import ReservationList from '../components/ReservationList'
import ThemeToggle from '../components/ThemeToggle'
import { clearToken } from '../services/auth'
import { getNotifications } from '../services/notificationService'
import { simulatePayment } from '../services/paymentService'
import {
  cancelReservation,
  createReservation,
  getReservationAvailability,
  getReservations,
} from '../services/reservationService'
import { getServices } from '../services/serviceService'

function sortReservations(left, right) {
  const dateDifference = new Date(left.date) - new Date(right.date)

  if (dateDifference !== 0) {
    return dateDifference
  }

  return String(left.time).localeCompare(String(right.time))
}

function DashboardPage() {
  const navigate = useNavigate()
  const [reservations, setReservations] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [isCreating, setIsCreating] = useState(false)
  const [services, setServices] = useState([])
  const [notifications, setNotifications] = useState([])
  const [error, setError] = useState('')

  async function refreshNotifications() {
    try {
      const notificationData = await getNotifications()
      setNotifications(Array.isArray(notificationData) ? notificationData : [])
    } catch (_error) {
      // Mantem a acao principal bem-sucedida mesmo se a lista de notificacoes falhar.
    }
  }

  useEffect(() => {
    async function loadPageData() {
      setIsLoading(true)
      setError('')

      try {
        const [reservationData, servicesData, notificationsData] = await Promise.all([
          getReservations(),
          getServices(),
          getNotifications(),
        ])

        setReservations(
          Array.isArray(reservationData) ? [...reservationData].sort(sortReservations) : [],
        )
        setServices(Array.isArray(servicesData) ? servicesData.filter((item) => item.active) : [])
        setNotifications(Array.isArray(notificationsData) ? notificationsData : [])
      } catch (requestError) {
        setError(requestError.response?.data?.message || 'Nao foi possivel carregar as reservas.')
      } finally {
        setIsLoading(false)
      }
    }

    loadPageData()
  }, [])

  async function handleCreateReservation(formData) {
    setIsCreating(true)
    setError('')

    try {
      const created = await createReservation(formData)
      setReservations((prev) => [...prev, created].sort(sortReservations))
      await refreshNotifications()
      toast.success('Reserva criada com sucesso')
      return true
    } catch (requestError) {
      setError(requestError.response?.data?.message || 'Nao foi possivel criar a reserva.')
      return false
    } finally {
      setIsCreating(false)
    }
  }

  async function handleCancelReservation(id) {
    setError('')

    try {
      await cancelReservation(id)
      setReservations((prev) => prev.filter((item) => item.id !== id))
      await refreshNotifications()
      toast.success('Reserva cancelada')
    } catch (requestError) {
      setError(requestError.response?.data?.message || 'Falha ao cancelar reserva.')
    }
  }

  async function handleSimulatePayment(id) {
    setError('')

    try {
      const payment = await simulatePayment(id)
      setReservations((prev) =>
        payment.status === 'CANCELLED'
          ? prev.filter((item) => item.id !== id)
          : prev.map((item) =>
              item.id === id
                ? {
                    ...item,
                    paymentStatus: payment.paymentStatus,
                    status: payment.status,
                  }
                : item,
            ),
      )
      await refreshNotifications()
      toast.success(`Pagamento ${payment.paymentStatus}`)
    } catch (requestError) {
      setError(requestError.response?.data?.message || 'Falha ao simular pagamento.')
    }
  }

  function handleLogout() {
    clearToken()
    navigate('/login', { replace: true })
  }

  return (
    <main className="min-h-screen bg-slate-100 p-4 text-slate-900 dark:bg-slate-950 dark:text-white md:p-8">
      <div className="mx-auto max-w-4xl space-y-4">
        <header className="flex items-center justify-between rounded-lg border border-slate-300 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
          <h1 className="text-2xl font-semibold">Dashboard de Reservas</h1>
          <div className="flex gap-2">
            <ThemeToggle />
            <button type="button" onClick={handleLogout} className="rounded-md border border-slate-600 px-3 py-2 text-sm hover:bg-slate-200 dark:hover:bg-slate-800">
              Sair
            </button>
          </div>
        </header>

        {error && <p className="rounded-md bg-rose-950 p-3 text-sm text-rose-300">{error}</p>}

        <div className="grid gap-4 md:grid-cols-2">
          <ReservationForm
            onSubmit={handleCreateReservation}
            onLoadAvailability={getReservationAvailability}
            isLoading={isCreating}
            services={services}
          />
          {isLoading ? (
            <div className="rounded-lg border border-slate-300 bg-white p-4 text-slate-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300">
              Carregando reservas...
            </div>
          ) : (
            <ReservationList
              reservations={reservations}
              onCancel={handleCancelReservation}
              onSimulatePayment={handleSimulatePayment}
            />
          )}
        </div>
        <section className="rounded-lg border border-slate-300 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
          <h2 className="mb-2 text-lg font-semibold">Notificacoes</h2>
          {notifications.length === 0 ? (
            <p className="text-sm text-slate-500 dark:text-slate-400">Sem notificacoes.</p>
          ) : (
            <ul className="space-y-2 text-sm">
              {notifications.slice(0, 5).map((item) => (
                <li key={item.id} className="rounded border border-slate-200 p-2 dark:border-slate-700">
                  {item.message}
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </main>
  )
}

export default DashboardPage
