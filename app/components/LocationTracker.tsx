'use client'

import { useEffect, useState } from 'react'

interface LocationTrackerProps {
  onLocationUpdate: (location: { latitude: number; longitude: number }) => void
}

export default function LocationTracker({ onLocationUpdate }: LocationTrackerProps) {
  const [status, setStatus] = useState<'loading' | 'success' | 'error'>('loading')
  const [error, setError] = useState('')

  useEffect(() => {
    if (!navigator.geolocation) {
      setStatus('error')
      setError('Geolocation is not supported by your browser')
      return
    }

    const watchId = navigator.geolocation.watchPosition(
      (position) => {
        setStatus('success')
        onLocationUpdate({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude
        })
      },
      (err) => {
        setStatus('error')
        setError(err.message)
      },
      {
        enableHighAccuracy: true,
        timeout: 5000,
        maximumAge: 0
      }
    )

    return () => {
      navigator.geolocation.clearWatch(watchId)
    }
  }, [onLocationUpdate])

  return (
    <div className="p-4 rounded-lg border">
      {status === 'loading' && (
        <div className="flex items-center gap-2 text-blue-600">
          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-600"></div>
          <span className="text-sm">Getting your location...</span>
        </div>
      )}
      {status === 'success' && (
        <div className="flex items-center gap-2 text-green-600">
          <span className="text-xl">✓</span>
          <span className="text-sm font-semibold">Location tracking active</span>
        </div>
      )}
      {status === 'error' && (
        <div className="text-red-600">
          <p className="text-sm font-semibold">❌ Location Error</p>
          <p className="text-xs mt-1">{error}</p>
        </div>
      )}
    </div>
  )
}
