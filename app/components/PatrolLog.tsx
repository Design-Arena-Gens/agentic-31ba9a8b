'use client'

import { format } from 'date-fns'

interface PatrolRecord {
  id: string
  qrData: string
  location: {
    latitude: number
    longitude: number
  }
  timestamp: Date
  guardName: string
  notes: string
}

interface PatrolLogProps {
  records: PatrolRecord[]
  onDelete: (id: string) => void
}

export default function PatrolLog({ records, onDelete }: PatrolLogProps) {
  const openMap = (lat: number, lng: number) => {
    window.open(`https://www.google.com/maps?q=${lat},${lng}`, '_blank')
  }

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <h2 className="text-2xl font-bold text-gray-800 mb-4">📋 Patrol Log</h2>

      {records.length === 0 ? (
        <div className="text-center py-12 text-gray-500">
          <p className="text-lg">No patrol records yet</p>
          <p className="text-sm mt-2">Scan a QR code to create your first record</p>
        </div>
      ) : (
        <div className="space-y-4">
          {records.map((record) => (
            <div
              key={record.id}
              className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition duration-200"
            >
              <div className="flex justify-between items-start mb-3">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="px-3 py-1 bg-indigo-100 text-indigo-800 rounded-full text-xs font-semibold">
                      {record.guardName}
                    </span>
                    <span className="text-xs text-gray-500">
                      {format(new Date(record.timestamp), 'MMM dd, yyyy HH:mm:ss')}
                    </span>
                  </div>

                  <div className="space-y-2">
                    <div>
                      <p className="text-xs font-semibold text-gray-600">QR Code Data:</p>
                      <p className="text-sm text-gray-800 break-all">{record.qrData}</p>
                    </div>

                    {record.notes && (
                      <div>
                        <p className="text-xs font-semibold text-gray-600">Notes:</p>
                        <p className="text-sm text-gray-800">{record.notes}</p>
                      </div>
                    )}

                    <div>
                      <p className="text-xs font-semibold text-gray-600">Location:</p>
                      <div className="flex items-center gap-2">
                        <p className="text-xs text-gray-700">
                          Lat: {record.location.latitude.toFixed(6)},
                          Lng: {record.location.longitude.toFixed(6)}
                        </p>
                        <button
                          onClick={() => openMap(record.location.latitude, record.location.longitude)}
                          className="text-xs text-blue-600 hover:text-blue-800 underline"
                        >
                          View Map
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => {
                    if (confirm('Delete this patrol record?')) {
                      onDelete(record.id)
                    }
                  }}
                  className="ml-4 text-red-500 hover:text-red-700 font-bold"
                >
                  🗑️
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
