import React from 'react'
import { useSelector } from 'react-redux'
import { FiArrowUpRight } from 'react-icons/fi'

const WorldMap = () => {
  return (
    <div className="relative w-full h-full flex items-center justify-center">
      <svg viewBox="0 0 400 200" className="w-full h-full opacity-60">
        <defs>
          <pattern id="dots" x="0" y="0" width="8" height="8" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="1" fill="#6b7280" />
          </pattern>
        </defs>
        
        <ellipse cx="80" cy="80" rx="50" ry="60" fill="url(#dots)" opacity="0.7" />
        
        <ellipse cx="70" cy="140" rx="30" ry="50" fill="url(#dots)" opacity="0.7" />
        
        <ellipse cx="200" cy="70" rx="60" ry="40" fill="url(#dots)" opacity="0.7" />
        
        <ellipse cx="190" cy="120" rx="40" ry="50" fill="url(#dots)" opacity="0.7" />
        
        <ellipse cx="280" cy="90" rx="70" ry="50" fill="url(#dots)" opacity="0.7" />
        
        <ellipse cx="350" cy="150" rx="30" ry="25" fill="url(#dots)" opacity="0.7" />
      </svg>
    </div>
  )
}

const ImpressionsCard = () => {
  const impressions = useSelector(state => state.impressions)

  const getFlagEmoji = (code) => {
    const flags = {
      'US': '🇺🇸',
      'AU': '🇦🇺',
      'DE': '🇩🇪',
      'ES': '🇪🇸',
      'AR': '🇦🇷',
    }
    return flags[code] || '🏳️'
  }

  return (
    <div className="bg-zinc-900/50 rounded-2xl p-5 h-full flex">
      <div className="flex-1 relative">
        <h3 className="text-white font-medium mb-2">Impressions</h3>
        <WorldMap />
      </div>

      <div className="w-56 pl-5 border-l border-zinc-800">
        <div className="flex items-center justify-between mb-2">
          <span className="text-3xl font-bold text-white">{impressions.total.toLocaleString()}</span>
          <button className="w-8 h-8 flex items-center justify-center rounded-lg bg-zinc-800 hover:bg-zinc-700 transition-colors">
            <FiArrowUpRight className="text-gray-400 w-4 h-4" />
          </button>
        </div>
        <p className="text-gray-500 text-sm mb-4">Impressions worldwide</p>

        <div className="space-y-3">
          {impressions.countries.map((country) => (
            <div 
              key={country.code} 
              className="flex items-center justify-between hover:bg-zinc-800/50 p-2 rounded-lg transition-colors cursor-pointer"
            >
              <div className="flex items-center gap-2">
                <span className="text-lg">{getFlagEmoji(country.code)}</span>
                <span className="text-white text-sm">{country.name}</span>
              </div>
              <span className="text-white font-medium text-sm">{country.value.toLocaleString()}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default ImpressionsCard
