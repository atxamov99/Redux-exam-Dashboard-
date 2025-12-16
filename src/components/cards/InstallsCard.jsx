import React from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { BarChart, Bar, XAxis, ResponsiveContainer, Cell } from 'recharts'
import { FaApple, FaGooglePlay } from 'react-icons/fa'
import { setFilter as setInstallsFilter } from '../../store/installsSlice.jsx'

const FilterButton = ({ label, active, onClick }) => (
  <button
    onClick={onClick}
    className={`px-3 py-1 text-xs rounded-md transition-all ${
      active 
        ? 'bg-purple-500 text-white' 
        : 'text-gray-400 hover:text-white hover:bg-zinc-700'
    }`}
  >
    {label}
  </button>
)

const InstallsCard = () => {
  const dispatch = useDispatch()
  const installs = useSelector(state => state.installs)

  const filters = ['Today', 'Week', 'Month', 'Range']

  const CustomBar = (props) => {
    const { x, y, width, height, highlight, value } = props
    const radius = 8
    
    return (
      <g>
        <defs>
          <linearGradient id={`barGradient-${highlight ? 'highlight' : 'normal'}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={highlight ? '#fbbf24' : '#3f3f46'} />
            <stop offset="100%" stopColor={highlight ? '#d97706' : '#27272a'} />
          </linearGradient>
        </defs>
        <rect
          x={x}
          y={y}
          width={width}
          height={height}
          rx={radius}
          ry={radius}
          fill={`url(#barGradient-${highlight ? 'highlight' : 'normal'})`}
        />
        {highlight && (
          <text
            x={x + width / 2}
            y={y - 8}
            fill="#fff"
            fontSize={10}
            textAnchor="middle"
          >
            {value}
          </text>
        )}
      </g>
    )
  }

  return (
    <div className="bg-zinc-900 rounded-2xl p-5 h-full">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-white font-medium">Installs</h3>
        <div className="flex gap-1">
          {filters.map(f => (
            <FilterButton
              key={f}
              label={f}
              active={installs.filter === f}
              onClick={() => dispatch(setInstallsFilter(f))}
            />
          ))}
        </div>
      </div>

      <div className="flex items-baseline gap-4 mb-2">
        <span className="text-4xl font-semibold text-white">{installs.weekly.toLocaleString()}</span>
        <span className="text-gray-500 text-sm">This week</span>
      </div>

      <div className="flex items-center gap-6 mb-4">
        <div className="flex items-center gap-2 bg-zinc-800 rounded-xl px-3 py-2">
          <FaApple className="text-gray-400 w-5 h-5" />
          <span className="text-white font-medium">{installs.apple.toLocaleString()}</span>
        </div>
        <div className="flex items-center gap-2">
          <FaGooglePlay className="text-amber-400 w-5 h-5" />
          <span className="text-white font-medium">{installs.android.toLocaleString()}</span>
        </div>
      </div>

      <div className="h-32">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={installs.barData} barCategoryGap="20%">
            <XAxis 
              dataKey="day" 
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#6b7280', fontSize: 11 }}
            />
            <Bar 
              dataKey="value" 
              shape={<CustomBar />}
              radius={[8, 8, 0, 0]}
            >
              {installs.barData.map((entry, index) => (
                <Cell key={`cell-${index}`} highlight={entry.highlight} value={entry.value} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}

export default InstallsCard
