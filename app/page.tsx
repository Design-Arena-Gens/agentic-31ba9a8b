'use client'

import { useState, useEffect } from 'react'
import QRScanner from './components/QRScanner'
import PatrolLog from './components/PatrolLog'
import LocationTracker from './components/LocationTracker'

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

export default function Home() {
  const [patrolRecords, setPatrolRecords] = useState<PatrolRecord[]>([])
  const [currentLocation, setCurrentLocation] = useState<{
    latitude: number
    longitude: number
  } | null>(null)
  const [guardName, setGuardName] = useState('')
  const [showScanner, setShowScanner] = useState(false)

  useEffect(() => {
    const stored = localStorage.getItem('patrolRecords')
    if (stored) {
      const parsed = JSON.parse(stored)
      setPatrolRecords(parsed.map((r: any) => ({
        ...r,
        timestamp: new Date(r.timestamp)
      })))
    }

    const storedName = localStorage.getItem('guardName')
    if (storedName) {
      setGuardName(storedName)
    }
  }, [])

  const handleQRScan = (qrData: string, notes: string) => {
    if (!currentLocation) {
      alert('Location not available. Please enable location services.')
      return
    }

    if (!guardName.trim()) {
      alert('Please enter your name first.')
      return
    }

    const newRecord: PatrolRecord = {
      id: Date.now().toString(),
      qrData,
      location: currentLocation,
      timestamp: new Date(),
      guardName,
      notes
    }

    const updatedRecords = [newRecord, ...patrolRecords]
    setPatrolRecords(updatedRecords)
    localStorage.setItem('patrolRecords', JSON.stringify(updatedRecords))
    setShowScanner(false)
  }

  const handleDeleteRecord = (id: string) => {
    const updatedRecords = patrolRecords.filter(r => r.id !== id)
    setPatrolRecords(updatedRecords)
    localStorage.setItem('patrolRecords', JSON.stringify(updatedRecords))
  }

  const handleNameChange = (name: string) => {
    setGuardName(name)
    localStorage.setItem('guardName', name)
  }

  const exportData = () => {
    const dataStr = JSON.stringify(patrolRecords, null, 2)
    const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr)
    const exportFileDefaultName = `patrol-records-${new Date().toISOString().split('T')[0]}.json`

    const linkElement = document.createElement('a')
    linkElement.setAttribute('href', dataUri)
    linkElement.setAttribute('download', exportFileDefaultName)
    linkElement.click()
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="bg-white rounded-lg shadow-xl p-6 mb-6">
          <h1 className="text-4xl font-bold text-indigo-900 mb-2 flex items-center gap-3">
            🛡️ Security Patrol System
          </h1>
          <p className="text-gray-600">QR Code & Location Based Patrolling</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
          <div className="lg:col-span-2 bg-white rounded-lg shadow-lg p-6">
            <div className="mb-6">
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Guard Name
              </label>
              <input
                type="text"
                value={guardName}
                onChange={(e) => handleNameChange(e.target.value)}
                placeholder="Enter your name"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              />
            </div>

            <LocationTracker onLocationUpdate={setCurrentLocation} />

            {currentLocation && (
              <div className="mt-4 p-4 bg-green-50 border border-green-200 rounded-lg">
                <p className="text-sm font-semibold text-green-800 mb-1">📍 Current Location</p>
                <p className="text-xs text-green-700">
                  Lat: {currentLocation.latitude.toFixed(6)},
                  Lng: {currentLocation.longitude.toFixed(6)}
                </p>
              </div>
            )}

            <button
              onClick={() => setShowScanner(!showScanner)}
              disabled={!guardName.trim() || !currentLocation}
              className="w-full mt-6 bg-indigo-600 hover:bg-indigo-700 disabled:bg-gray-400 text-white font-bold py-3 px-6 rounded-lg transition duration-200 shadow-md"
            >
              {showScanner ? '❌ Close Scanner' : '📷 Scan QR Code'}
            </button>

            {showScanner && (
              <div className="mt-6">
                <QRScanner onScan={handleQRScan} />
              </div>
            )}
          </div>

          <div className="bg-white rounded-lg shadow-lg p-6">
            <h2 className="text-xl font-bold text-gray-800 mb-4">📊 Statistics</h2>
            <div className="space-y-4">
              <div className="p-4 bg-indigo-50 rounded-lg">
                <p className="text-sm text-gray-600">Total Patrols</p>
                <p className="text-3xl font-bold text-indigo-600">{patrolRecords.length}</p>
              </div>
              <div className="p-4 bg-green-50 rounded-lg">
                <p className="text-sm text-gray-600">Today's Patrols</p>
                <p className="text-3xl font-bold text-green-600">
                  {patrolRecords.filter(r => {
                    const today = new Date()
                    const recordDate = new Date(r.timestamp)
                    return recordDate.toDateString() === today.toDateString()
                  }).length}
                </p>
              </div>
              <button
                onClick={exportData}
                disabled={patrolRecords.length === 0}
                className="w-full bg-gray-600 hover:bg-gray-700 disabled:bg-gray-300 text-white font-semibold py-2 px-4 rounded-lg transition duration-200"
              >
                💾 Export Data
              </button>
            </div>
          </div>
        </div>

        <PatrolLog
          records={patrolRecords}
          onDelete={handleDeleteRecord}
        />
      </div>
    </main>
  )
}
