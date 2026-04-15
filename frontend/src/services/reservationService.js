import api from './api'

export async function getReservations() {
  const response = await api.get('/reservations')
  return response.data
}

export async function getReservationAvailability({ serviceId, date }) {
  const response = await api.get('/reservations/availability', {
    params: { serviceId, date },
  })
  return response.data
}

export async function createReservation(payload) {
  const response = await api.post('/reservations', payload)
  return response.data
}

export async function cancelReservation(id) {
  const response = await api.patch(`/reservations/${id}/cancel`)
  return response.data
}
