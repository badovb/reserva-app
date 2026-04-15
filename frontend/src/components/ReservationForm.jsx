import { useEffect, useState } from 'react'

const initialData = { serviceId: '', date: '', time: '' }
const initialMessage = 'Selecione um servico e uma data para ver os horarios disponiveis.'

function getTodayInputValue() {
  const today = new Date()
  const year = today.getFullYear()
  const month = String(today.getMonth() + 1).padStart(2, '0')
  const day = String(today.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

function ReservationForm({ onSubmit, onLoadAvailability, isLoading, services = [] }) {
  const [formData, setFormData] = useState(initialData)
  const [availableTimes, setAvailableTimes] = useState([])
  const [availabilityMessage, setAvailabilityMessage] = useState(initialMessage)
  const [isLoadingTimes, setIsLoadingTimes] = useState(false)

  useEffect(() => {
    let isMounted = true

    async function loadAvailability() {
      if (!formData.serviceId || !formData.date) {
        setAvailableTimes([])
        setAvailabilityMessage(initialMessage)
        setFormData((prev) => (prev.time ? { ...prev, time: '' } : prev))
        return
      }

      setIsLoadingTimes(true)

      try {
        const availability = await onLoadAvailability({
          serviceId: formData.serviceId,
          date: formData.date,
        })

        if (!isMounted) return

        const nextTimes = Array.isArray(availability.availableTimes) ? availability.availableTimes : []
        setAvailableTimes(nextTimes)
        setAvailabilityMessage(
          availability.message || (nextTimes.length === 0 ? 'Nenhum horario disponivel para este dia.' : ''),
        )
        setFormData((prev) => ({
          ...prev,
          time: nextTimes.includes(prev.time) ? prev.time : '',
        }))
      } catch (error) {
        if (!isMounted) return

        setAvailableTimes([])
        setAvailabilityMessage(
          error.response?.data?.message || 'Nao foi possivel carregar os horarios disponiveis.',
        )
        setFormData((prev) => ({ ...prev, time: '' }))
      } finally {
        if (isMounted) {
          setIsLoadingTimes(false)
        }
      }
    }

    loadAvailability()

    return () => {
      isMounted = false
    }
  }, [formData.serviceId, formData.date, onLoadAvailability])

  function handleChange(event) {
    const { name, value } = event.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  async function handleSubmit(event) {
    event.preventDefault()
    const wasCreated = await onSubmit(formData)
    if (!wasCreated) {
      return
    }
    setFormData(initialData)
    setAvailableTimes([])
    setAvailabilityMessage(initialMessage)
  }

  const timePlaceholder = isLoadingTimes
    ? 'Carregando horarios...'
    : availableTimes.length > 0
      ? 'Selecione um horario'
      : 'Sem horarios disponiveis'

  return (
    <form
      onSubmit={handleSubmit}
      className="grid gap-3 rounded-lg border border-slate-700 bg-slate-800 p-4"
    >
      <h2 className="text-lg font-semibold text-white">Nova reserva</h2>
      <select
        name="serviceId"
        value={formData.serviceId}
        onChange={handleChange}
        required
        className="rounded-md border border-slate-600 bg-slate-900 px-3 py-2 text-white"
      >
        <option value="">Selecione um servico</option>
        {services.map((service) => (
          <option key={service.id} value={service.id}>
            {service.name} ({service.durationMin} min)
          </option>
        ))}
      </select>
      <input
        type="date"
        name="date"
        min={getTodayInputValue()}
        value={formData.date}
        onChange={handleChange}
        required
        className="rounded-md border border-slate-600 bg-slate-900 px-3 py-2 text-white"
      />
      <select
        name="time"
        value={formData.time}
        onChange={handleChange}
        required
        disabled={!formData.serviceId || !formData.date || isLoadingTimes || availableTimes.length === 0}
        className="rounded-md border border-slate-600 bg-slate-900 px-3 py-2 text-white disabled:cursor-not-allowed disabled:opacity-60"
      >
        <option value="">{timePlaceholder}</option>
        {availableTimes.map((time) => (
          <option key={time} value={time}>
            {time}
          </option>
        ))}
      </select>
      <p className="text-sm text-slate-300">
        {availabilityMessage || 'Horarios exibidos conforme a agenda do servico e os bloqueios cadastrados.'}
      </p>
      <button
        type="submit"
        disabled={isLoading || isLoadingTimes || !formData.time}
        className="rounded-md bg-violet-600 px-4 py-2 font-medium text-white hover:bg-violet-500 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isLoading ? 'Salvando...' : 'Criar reserva'}
      </button>
    </form>
  )
}

export default ReservationForm
