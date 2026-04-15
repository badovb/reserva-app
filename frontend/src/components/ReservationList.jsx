function ReservationList({ reservations, onCancel, onSimulatePayment }) {
  return (
    <div className="rounded-lg border border-slate-700 bg-slate-800 p-4">
      <h2 className="mb-3 text-lg font-semibold text-white">Reservas</h2>
      {reservations.length === 0 ? (
        <p className="text-slate-300">Nenhuma reserva cadastrada.</p>
      ) : (
        <ul className="space-y-2">
          {reservations.map((reservation) => (
            <li
              key={reservation.id ?? `${reservation.date}-${reservation.time}`}
              className="rounded-md border border-slate-700 bg-slate-900 px-3 py-2 text-slate-100"
            >
              <div className="flex items-center justify-between gap-2">
                <div className="text-sm">
                  <p className="font-medium">
                    {new Date(reservation.date).toLocaleDateString()} - {reservation.time}
                  </p>
                  <p className="text-slate-400">
                    {reservation.service?.name || 'Servico'} | {reservation.status} | pagamento:{' '}
                    {reservation.paymentStatus}
                  </p>
                </div>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => onSimulatePayment(reservation.id)}
                    className="rounded bg-indigo-600 px-2 py-1 text-xs"
                  >
                    Simular pagamento
                  </button>
                  {reservation.status !== 'CANCELLED' && (
                    <button
                      type="button"
                      onClick={() => onCancel(reservation.id)}
                      className="rounded bg-rose-600 px-2 py-1 text-xs"
                    >
                      Cancelar
                    </button>
                  )}
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default ReservationList
