import api from './api'

export async function getServices() {
  const response = await api.get('/services')
  return response.data
}

export async function createService(payload) {
  const response = await api.post('/services', payload)
  return response.data
}

export async function updateService(id, payload) {
  const response = await api.patch(`/services/${id}`, payload)
  return response.data
}
