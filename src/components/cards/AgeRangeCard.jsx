import React from 'react'
import { useSelector } from 'react-redux'
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts'
import { FiClock } from 'react-icons/fi'

const AgeRangeCard = () => {
  const ageRange = useSelector(state => state.ageRange)

  const renderCustomLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, value, name, index }) => {
    const RADIAN = Math.PI / 180
    const radius = innerRadius + (outerRadius - innerRadius) * 0.5
    const x = cx + radius * Math.cos(-midAngle * RADIAN)
    const y = cy + radius * Math.sin(-midAngle * RADIAN)

    const labelRadius = outerRadius + 30
    const labelX = cx + labelRadius * Math.cos(-midAngle * RADIAN)
    const labelY = cy + labelRadius * Math.sin(-midAngle * RADIAN)

    if (value < 10) return null

    return (
      <g>
        <text
          x={x}
          y={y}
          fill="white"
          textAnchor="middle"
          dominantBaseline="central"
          fontSize={16}
          fontWeight="bold"
        >
          {value}%
        </text>
        <text
          x={labelX}
          y={labelY + 15}
          fill="#9ca3af"
          textAnchor="middle"
          dominantBaseline="central"
          fontSize={10}
        >
          {name}
        </text>
      </g>
    )
  }

  return (
    <div className="bg-zinc-900/50 rounded-2xl p-5 h-full">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-white font-medium">Age range</h3>
        <button className="w-8 h-8 flex items-center justify-center rounded-lg bg-zinc-800 hover:bg-zinc-700 transition-colors">
          <FiClock className="text-gray-400 w-4 h-4" />
        </button>
      </div>

      <div className="h-48 relative">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={ageRange.data}
              cx="50%"
              cy="50%"
              innerRadius={45}
              outerRadius={75}
              paddingAngle={2}
              dataKey="value"
              labelLine={false}
              label={renderCustomLabel}
            >
              {ageRange.data.map((entry, index) => (
                <Cell 
                  key={`cell-${index}`} 
                  fill={entry.color}
                  stroke="transparent"
                />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
        
        <div className="absolute top-1 right-1 text-xs text-emerald-400 bg-zinc-800 px-2 py-1 rounded-full">
          4%
        </div>
      </div>
    </div>
  )
}

export default AgeRangeCard
