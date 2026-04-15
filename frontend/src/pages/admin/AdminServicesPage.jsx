import { useEffect, useState } from 'react'
import { toast } from 'sonner'
import { createService, getServices, updateService } from '../../services/serviceService'

function AdminServicesPage() {
  const [services, setServices] = useState([])
  const [form, setForm] = useState({ name: '', durationMin: 30, price: 0 })

  async function loadData() {
    const data = await getServices()
    setServices(data)
  }

  useEffect(() => {
    loadData()
  }, [])

  async function handleCreate(event) {
    event.preventDefault()
    await createService(form)
    toast.success('Servico criado')
    setForm({ name: '', durationMin: 30, price: 0 })
    loadData()
  }

  async function toggleActive(service) {
    await updateService(service.id, { active: !service.active })
    toast.success('Servico atualizado')
    loadData()
  }

  return (
    <section className="rounded-lg border border-slate-300 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
      <h2 className="mb-3 text-xl font-semibold">Servicos</h2>
      <form onSubmit={handleCreate} className="mb-4 grid gap-2 md:grid-cols-4">
        <input className="rounded border border-slate-300 px-3 py-2 text-slate-900" placeholder="Nome" value={form.name} onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))} required />
        <input className="rounded border border-slate-300 px-3 py-2 text-slate-900" type="number" placeholder="Duracao (min)" value={form.durationMin} onChange={(e) => setForm((p) => ({ ...p, durationMin: Number(e.target.value) }))} required />
        <input className="rounded border border-slate-300 px-3 py-2 text-slate-900" type="number" placeholder="Preco" value={form.price} onChange={(e) => setForm((p) => ({ ...p, price: Number(e.target.value) }))} />
        <button type="submit" className="rounded bg-violet-600 px-3 py-2 text-white">Criar</button>
      </form>
      <ul className="space-y-2">
        {services.map((service) => (
          <li key={service.id} className="flex items-center justify-between rounded border border-slate-300 p-2 dark:border-slate-700">
            <span>{service.name} ({service.durationMin} min) - {service.active ? 'Ativo' : 'Inativo'}</span>
            <button type="button" onClick={() => toggleActive(service)} className="rounded bg-slate-700 px-2 py-1 text-xs text-white">
              {service.active ? 'Desativar' : 'Ativar'}
            </button>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default AdminServicesPage
