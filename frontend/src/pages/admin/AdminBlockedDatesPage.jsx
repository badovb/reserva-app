import { useEffect, useState } from 'react'
import { toast } from 'sonner'
import {
  createBlockedDate,
  deleteBlockedDate,
  getBlockedDates,
  updateBlockedDate,
} from '../../services/adminService'
import { getServices } from '../../services/serviceService'

const initialForm = { id: null, date: '', reason: '', serviceId: '' }

function toDateInputValue(value) {
  const date = new Date(value)
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

function AdminBlockedDatesPage() {
  const [items, setItems] = useState([])
  const [services, setServices] = useState([])
  const [form, setForm] = useState(initialForm)

  async function loadData() {
    const [dates, serviceData] = await Promise.all([getBlockedDates(), getServices()])
    setItems(dates)
    setServices(serviceData)
  }

  useEffect(() => {
    loadData()
  }, [])

  function resetForm() {
    setForm(initialForm)
  }

  async function handleSubmit(event) {
    event.preventDefault()

    if (form.id) {
      await updateBlockedDate(form.id, {
        date: form.date,
        reason: form.reason,
        serviceId: form.serviceId,
      })
      toast.success('Data bloqueada atualizada')
    } else {
      await createBlockedDate(form)
      toast.success('Data bloqueada criada')
    }

    resetForm()
    loadData()
  }

  function handleEdit(item) {
    setForm({
      id: item.id,
      date: toDateInputValue(item.date),
      reason: item.reason || '',
      serviceId: item.serviceId ? String(item.serviceId) : '',
    })
  }

  async function handleDelete(item) {
    const confirmed = window.confirm('Excluir esta data bloqueada?')

    if (!confirmed) {
      return
    }

    await deleteBlockedDate(item.id)
    toast.success('Data bloqueada excluida')

    if (form.id === item.id) {
      resetForm()
    }

    loadData()
  }

  return (
    <section className="rounded-lg border border-slate-300 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
      <h2 className="mb-3 text-xl font-semibold">Bloqueio de datas</h2>
      <form onSubmit={handleSubmit} className="mb-4 grid gap-2 md:grid-cols-4">
        <input className="rounded border border-slate-300 px-3 py-2 text-slate-900" type="date" value={form.date} onChange={(e) => setForm((prev) => ({ ...prev, date: e.target.value }))} required />
        <input className="rounded border border-slate-300 px-3 py-2 text-slate-900" placeholder="Motivo" value={form.reason} onChange={(e) => setForm((prev) => ({ ...prev, reason: e.target.value }))} />
        <select className="rounded border border-slate-300 px-3 py-2 text-slate-900" value={form.serviceId} onChange={(e) => setForm((prev) => ({ ...prev, serviceId: e.target.value }))}>
          <option value="">Todos os servicos</option>
          {services.map((service) => <option key={service.id} value={service.id}>{service.name}</option>)}
        </select>
        <button type="submit" className="rounded bg-violet-600 px-3 py-2 text-white">
          {form.id ? 'Atualizar' : 'Bloquear'}
        </button>
      </form>
      {form.id && (
        <button type="button" onClick={resetForm} className="mb-4 rounded border border-slate-400 px-3 py-2 text-sm">
          Cancelar edicao
        </button>
      )}
      <ul className="space-y-2 text-sm">
        {items.map((item) => (
          <li key={item.id} className="flex flex-col gap-2 rounded border border-slate-300 p-3 dark:border-slate-700 md:flex-row md:items-center md:justify-between">
            <span>
              {new Date(item.date).toLocaleDateString()} - {item.reason || 'Sem motivo'} ({item.service?.name || 'geral'})
            </span>
            <div className="flex gap-2">
              <button type="button" onClick={() => handleEdit(item)} className="rounded bg-slate-700 px-3 py-1 text-xs text-white">
                Editar
              </button>
              <button type="button" onClick={() => handleDelete(item)} className="rounded bg-rose-600 px-3 py-1 text-xs text-white">
                Excluir
              </button>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default AdminBlockedDatesPage
