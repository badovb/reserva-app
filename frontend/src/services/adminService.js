import api from './api'

export async function getUsers() {
  const response = await api.get('/users')
  return response.data
}

export async function updateUserRole(id, role) {
  const response = await api.patch(`/users/${id}/role`, { role })
  return response.data
}

export async function getSchedules() {
  const response = await api.get('/schedules')
  return response.data
}

export async function saveSchedule(payload) {
  const response = await api.post('/schedules', payload)
  return response.data
}

export async function deleteSchedule(id) {
  const response = await api.delete(`/schedules/${id}`)
  return response.data
}

export async function getBlockedDates() {
  const response = await api.get('/blocked-dates')
  return response.data
}

export async function createBlockedDate(payload) {
  const response = await api.post('/blocked-dates', payload)
  return response.data
}

export async function updateBlockedDate(id, payload) {
  const response = await api.patch(`/blocked-dates/${id}`, payload)
  return response.data
}

export async function deleteBlockedDate(id) {
  const response = await api.delete(`/blocked-dates/${id}`)
  return response.data
}

export async function getReport(type, format = 'json') {
  const response = await api.get(`/reports/${type}?format=${format}`, {
    responseType: format === 'csv' ? 'text' : 'json',
  })
  return response.data
}
