import { useEffect, useState } from 'react'
import { toast } from 'sonner'
import { getUsers, updateUserRole } from '../../services/adminService'

function AdminUsersPage() {
  const [users, setUsers] = useState([])

  async function loadData() {
    const data = await getUsers()
    setUsers(data)
  }

  useEffect(() => {
    loadData()
  }, [])

  async function handleRoleChange(id, role) {
    await updateUserRole(id, role)
    toast.success('Role atualizada')
    loadData()
  }

  return (
    <section className="rounded-lg border border-slate-300 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
      <h2 className="mb-3 text-xl font-semibold">Usuarios</h2>
      <ul className="space-y-2">
        {users.map((user) => (
          <li key={user.id} className="flex items-center justify-between rounded border border-slate-300 p-2 text-sm dark:border-slate-700">
            <span>{user.name} - {user.email}</span>
            <select className="rounded border border-slate-300 px-2 py-1 text-slate-900" value={user.role} onChange={(e) => handleRoleChange(user.id, e.target.value)}>
              <option value="USER">USER</option>
              <option value="ADMIN">ADMIN</option>
            </select>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default AdminUsersPage
