import api from './api'

export async function simulatePayment(reservationId) {
  const response = await api.post('/payments/simulate', { reservationId })
  return response.data
}
