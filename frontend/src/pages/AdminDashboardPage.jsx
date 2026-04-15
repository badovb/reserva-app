import { Link, Outlet } from 'react-router-dom'
import ThemeToggle from '../components/ThemeToggle'
import { clearToken } from '../services/auth'

function AdminDashboardPage() {
  function handleLogout() {
    clearToken()
    window.location.href = '/login'
  }

  return (
    <main className="min-h-screen bg-slate-100 p-4 text-slate-900 dark:bg-slate-950 dark:text-white md:p-8">
      <div className="mx-auto max-w-6xl space-y-4">
        <header className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-slate-300 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
          <h1 className="text-2xl font-semibold">Painel Administrativo</h1>
          <div className="flex gap-2">
            <ThemeToggle />
            <button type="button" onClick={handleLogout} className="rounded-md bg-rose-600 px-3 py-2 text-sm text-white">
              Sair
            </button>
          </div>
        </header>

        <nav className="flex flex-wrap gap-2 rounded-lg border border-slate-300 bg-white p-3 text-sm dark:border-slate-800 dark:bg-slate-900">
          <Link to="/admin/services" className="rounded bg-slate-200 px-3 py-1 dark:bg-slate-700">Servicos</Link>
          <Link to="/admin/schedules" className="rounded bg-slate-200 px-3 py-1 dark:bg-slate-700">Horarios</Link>
          <Link to="/admin/blocked-dates" className="rounded bg-slate-200 px-3 py-1 dark:bg-slate-700">Bloqueios</Link>
          <Link to="/admin/users" className="rounded bg-slate-200 px-3 py-1 dark:bg-slate-700">Usuarios</Link>
          <Link to="/admin/reports" className="rounded bg-slate-200 px-3 py-1 dark:bg-slate-700">Relatorios</Link>
        </nav>

        <Outlet />
      </div>
    </main>
  )
}

export default AdminDashboardPage
