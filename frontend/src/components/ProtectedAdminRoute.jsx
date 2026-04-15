import { Navigate } from 'react-router-dom'
import { isAdmin, isAuthenticated } from '../services/auth'

function ProtectedAdminRoute({ children }) {
  if (!isAuthenticated()) return <Navigate to="/login" replace />
  if (!isAdmin()) return <Navigate to="/dashboard" replace />
  return children
}

export default ProtectedAdminRoute
