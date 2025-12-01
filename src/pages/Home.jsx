import React, { useState, useEffect } from 'react'
import { Navbar } from '../components/Navbar'

export const Home = () => {
  const [prayerTimes, setPrayerTimes] = useState(null)
  const [currentTime, setCurrentTime] = useState(new Date())
  const [location, setLocation] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  // Helper: fetch prayer times by lat/lon or city
  const fetchPrayerTimes = async ({ latitude, longitude, city, country }) => {
    try {
      const today = new Date()
      const date = `${today.getDate()}-${today.getMonth() + 1}-${today.getFullYear()}`

      let url = ''
      if (latitude && longitude) {
        url = `https://api.aladhan.com/v1/timings/${date}?latitude=${latitude}&longitude=${longitude}&method=3`
      } else if (city && country) {
        url = `https://api.aladhan.com/v1/timingsByCity?city=${city}&country=${country}&method=3`
      }

      const response = await fetch(url)
      const data = await response.json()
      setPrayerTimes(data.data.timings)
      setLoading(false)
    } catch (err) {
      setError('Failed to fetch prayer times')
      setLoading(false)
    }
  }

  // Get GPS location and fetch prayer times
  useEffect(() => {
    if ('geolocation' in navigator) {
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          const { latitude, longitude } = position.coords
          setLocation({ latitude, longitude })
          await fetchPrayerTimes({ latitude, longitude })
        },
        async () => {
          // Fallback: Dhaka, Bangladesh
          setError(null) // clear GPS error
          setLocation({ city: 'Dhaka', country: 'Bangladesh' })
          await fetchPrayerTimes({ city: 'Dhaka', country: 'Bangladesh' })
        }
      )
    } else {
      // Fallback if geolocation not supported
      setError(null)
      setLocation({ city: 'Dhaka', country: 'Bangladesh' })
      fetchPrayerTimes({ city: 'Dhaka', country: 'Bangladesh' })
    }
  }, [])

  // Update current time every second
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date())
    }, 1000)
    return () => clearInterval(timer)
  }, [])

  // Convert 24-hour string to AM/PM format
  const formatTime = (time24) => {
    if (!time24) return '--:--'
    const [hours, minutes] = time24.split(':')
    const date = new Date()
    date.setHours(parseInt(hours, 10))
    date.setMinutes(parseInt(minutes, 10))

    return date.toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
    })
  }

  const prayers = [
    { name: 'Fajr', icon: '🌙', color: 'from-blue-900 to-blue-700' },
    { name: 'Dhuhr', icon: '☀️', color: 'from-yellow-500 to-yellow-400' },
    { name: 'Asr', icon: '🌤️', color: 'from-orange-500 to-orange-400' },
    { name: 'Maghrib', icon: '🌅', color: 'from-red-500 to-orange-500' },
    { name: 'Isha', icon: '⭐', color: 'from-indigo-900 to-purple-800' }
  ]

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white mx-auto mb-4"></div>
          <p className="text-white text-lg">Getting your location...</p>
        </div>
      </div>
    )
  }

  return (
    <div>
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 pt-10 pb-20 p-4 md:p-8">
        {error ? (
          <div className="max-w-md mx-auto mt-20 p-6 bg-red-500/20 border border-red-500 rounded-xl text-white text-center">
            <p className="text-lg font-semibold">⚠️ {error}</p>
          </div>
        ) : (
          <div className="max-w-6xl mx-auto">
            {/* Current Time and Location */}
            <div className="mb-8">
              <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 text-white shadow-2xl">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <p className="text-blue-100 text-sm font-semibold mb-2">CURRENT TIME</p>
                    <h1 className="text-5xl md:text-6xl font-bold">
                      {currentTime.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', second: '2-digit', hour12: true })}
                    </h1>
                    <p className="text-blue-100 mt-2">
                      {currentTime.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
                    </p>
                  </div>
                  <div className="flex flex-col justify-center">
                    <p className="text-blue-100 text-sm font-semibold mb-2">{location?.city ? `DEFAULT LOCATION` : `YOUR LOCATION`}</p>
                    <p className="text-2xl font-semibold">
                      {location?.city
                        ? `${location.city}, ${location.country}`
                        : `${location.latitude?.toFixed(2)}°N, ${location.longitude?.toFixed(2)}°E`}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Prayer Times Grid */}
            <div>
              <h2 className="text-3xl font-bold text-white mb-6">Today's Prayer Times</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
                {prayers.map((prayer) => (
                  <div key={prayer.name} className={`bg-gradient-to-br ${prayer.color} rounded-xl p-6 text-white shadow-lg hover:shadow-2xl transition-all transform hover:scale-105`}>
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-xl font-bold">{prayer.name}</h3>
                      <span className="text-3xl">{prayer.icon}</span>
                    </div>
                    <p className="text-4xl font-bold">
                      {formatTime(prayerTimes?.[prayer.name])}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Additional Info */}
            <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-slate-700/50 border border-slate-600 rounded-xl p-6 text-white">
                <p className="text-slate-300 text-sm mb-2">Sunrise</p>
                <p className="text-3xl font-bold">{formatTime(prayerTimes?.Sunrise)}</p>
              </div>
              <div className="bg-slate-700/50 border border-slate-600 rounded-xl p-6 text-white">
                <p className="text-slate-300 text-sm mb-2">Midday</p>
                <p className="text-3xl font-bold">{formatTime(prayerTimes?.Dhuhr)}</p>
              </div>
              <div className="bg-slate-700/50 border border-slate-600 rounded-xl p-6 text-white">
                <p className="text-slate-300 text-sm mb-2">Sunset</p>
                <p className="text-3xl font-bold">{formatTime(prayerTimes?.Maghrib)}</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}