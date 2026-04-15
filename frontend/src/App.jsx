import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import ProtectedAdminRoute from './components/ProtectedAdminRoute'
import ProtectedRoute from './components/ProtectedRoute'
import AdminDashboardPage from './pages/AdminDashboardPage'
import DashboardPage from './pages/DashboardPage'
import LoginPage from './pages/LoginPage'
import RegisterPage from './pages/RegisterPage'
import AdminBlockedDatesPage from './pages/admin/AdminBlockedDatesPage'
import AdminReportsPage from './pages/admin/AdminReportsPage'
import AdminSchedulesPage from './pages/admin/AdminSchedulesPage'
import AdminServicesPage from './pages/admin/AdminServicesPage'
import AdminUsersPage from './pages/admin/AdminUsersPage'
import { isAuthenticated } from './services/auth'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={
            isAuthenticated() ? <Navigate to="/dashboard" replace /> : <Navigate to="/login" replace />
          }
        />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/cadastro" element={<RegisterPage />} />
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <DashboardPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin"
          element={
            <ProtectedAdminRoute>
              <AdminDashboardPage />
            </ProtectedAdminRoute>
          }
        >
          <Route path="services" element={<AdminServicesPage />} />
          <Route path="schedules" element={<AdminSchedulesPage />} />
          <Route path="blocked-dates" element={<AdminBlockedDatesPage />} />
          <Route path="users" element={<AdminUsersPage />} />
          <Route path="reports" element={<AdminReportsPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
