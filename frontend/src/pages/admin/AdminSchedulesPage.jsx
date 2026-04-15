import { useEffect, useState } from 'react'
import { toast } from 'sonner'
import { deleteSchedule, getSchedules, saveSchedule } from '../../services/adminService'
import { getServices } from '../../services/serviceService'

const weekDays = [
  { value: 0, label: 'Domingo' },
  { value: 1, label: 'Segunda' },
  { value: 2, label: 'Terca' },
  { value: 3, label: 'Quarta' },
  { value: 4, label: 'Quinta' },
  { value: 5, label: 'Sexta' },
  { value: 6, label: 'Sabado' },
]

const initialForm = { id: null, serviceId: '', weekDay: 1, startTime: '09:00', endTime: '18:00' }

function AdminSchedulesPage() {
  const [items, setItems] = useState([])
  const [services, setServices] = useState([])
  const [form, setForm] = useState(initialForm)

  async function loadData() {
    const [schedulesData, servicesData] = await Promise.all([getSchedules(), getServices()])
    setItems(schedulesData)
    setServices(servicesData)
  }

  useEffect(() => {
    loadData()
  }, [])

  function resetForm() {
    setForm(initialForm)
  }

  async function handleSubmit(event) {
    event.preventDefault()
    await saveSchedule(form)
    toast.success(form.id ? 'Horario atualizado' : 'Horario salvo')
    resetForm()
    loadData()
  }

  function handleEdit(item) {
    setForm({
      id: item.id,
      serviceId: item.serviceId,
      weekDay: item.weekDay,
      startTime: item.startTime,
      endTime: item.endTime,
    })
  }

  async function handleDelete(item) {
    const confirmed = window.confirm(`Excluir o horario de ${item.service?.name || 'servico'}?`)

    if (!confirmed) {
      return
    }

    await deleteSchedule(item.id)
    toast.success('Horario excluido')

    if (form.id === item.id) {
      resetForm()
    }

    loadData()
  }

  return (
    <section className="rounded-lg border border-slate-300 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
      <h2 className="mb-3 text-xl font-semibold">Horarios</h2>
      <form onSubmit={handleSubmit} className="mb-4 grid gap-2 md:grid-cols-5">
        <select className="rounded border border-slate-300 px-3 py-2 text-slate-900" value={form.serviceId} onChange={(e) => setForm((prev) => ({ ...prev, serviceId: Number(e.target.value) || '' }))} required>
          <option value="">Servico</option>
          {services.map((service) => <option key={service.id} value={service.id}>{service.name}</option>)}
        </select>
        <select className="rounded border border-slate-300 px-3 py-2 text-slate-900" value={form.weekDay} onChange={(e) => setForm((prev) => ({ ...prev, weekDay: Number(e.target.value) }))}>
          {weekDays.map((weekDay) => <option key={weekDay.value} value={weekDay.value}>{weekDay.label}</option>)}
        </select>
        <input className="rounded border border-slate-300 px-3 py-2 text-slate-900" type="time" value={form.startTime} onChange={(e) => setForm((prev) => ({ ...prev, startTime: e.target.value }))} required />
        <input className="rounded border border-slate-300 px-3 py-2 text-slate-900" type="time" value={form.endTime} onChange={(e) => setForm((prev) => ({ ...prev, endTime: e.target.value }))} required />
        <button type="submit" className="rounded bg-violet-600 px-3 py-2 text-white">
          {form.id ? 'Atualizar' : 'Salvar'}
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
              {item.service?.name} - {weekDays.find((weekDay) => weekDay.value === item.weekDay)?.label} ({item.startTime} as {item.endTime})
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

export default AdminSchedulesPage
