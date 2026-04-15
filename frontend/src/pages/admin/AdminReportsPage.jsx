import { useState } from 'react'
import { toast } from 'sonner'
import { getReport } from '../../services/adminService'

function downloadTextFile(content, filename, mimeType) {
  const blob = new Blob([content], { type: mimeType })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = filename
  link.click()
  URL.revokeObjectURL(url)
}

function AdminReportsPage() {
  const [jsonPreview, setJsonPreview] = useState([])

  async function handleExport(type, format) {
    const data = await getReport(type, format)
    if (format === 'csv') {
      downloadTextFile(data, `${type}-report.csv`, 'text/csv')
      toast.success('Relatorio CSV baixado')
      return
    }
    setJsonPreview(data)
    downloadTextFile(JSON.stringify(data, null, 2), `${type}-report.json`, 'application/json')
    toast.success('Relatorio JSON baixado')
  }

  return (
    <section className="rounded-lg border border-slate-300 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
      <h2 className="mb-3 text-xl font-semibold">Relatorios</h2>
      <div className="mb-4 flex flex-wrap gap-2">
        <button type="button" onClick={() => handleExport('reservations', 'json')} className="rounded bg-violet-600 px-3 py-2 text-white">Reservas JSON</button>
        <button type="button" onClick={() => handleExport('reservations', 'csv')} className="rounded bg-violet-600 px-3 py-2 text-white">Reservas CSV</button>
        <button type="button" onClick={() => handleExport('users', 'json')} className="rounded bg-slate-700 px-3 py-2 text-white">Usuarios JSON</button>
        <button type="button" onClick={() => handleExport('users', 'csv')} className="rounded bg-slate-700 px-3 py-2 text-white">Usuarios CSV</button>
      </div>
      <pre className="max-h-72 overflow-auto rounded border border-slate-300 bg-slate-100 p-3 text-xs dark:border-slate-700 dark:bg-slate-950">
        {JSON.stringify(jsonPreview, null, 2)}
      </pre>
    </section>
  )
}

export default AdminReportsPage
