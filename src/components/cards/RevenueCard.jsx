import React from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, ReferenceDot } from 'recharts'
import { FiArrowUpRight } from 'react-icons/fi'
import { setFilter } from '../../store/revenueSlice.jsx'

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

const RevenueCard = () => {
  const dispatch = useDispatch()
  const revenue = useSelector(state => state.revenue)

  const filters = ['Today', 'Week', 'Month', 'Range']

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-zinc-800 px-3 py-2 rounded-lg border border-zinc-700">
          <p className="text-white text-sm">${payload[0].value.toLocaleString()}</p>
        </div>
      )
    }
    return null
  }

  return (
    <div className="bg-zinc-900 rounded-2xl p-5 h-full">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-white font-medium">Revenue</h3>
        <div className="flex gap-1">
          {filters.map(f => (
            <FilterButton
              key={f}
              label={f}
              active={revenue.filter === f}
              onClick={() => dispatch(setFilter(f))}
            />
          ))}
        </div>
      </div>

      <div className="flex items-baseline gap-6 mb-1">
        <div>
          <span className="text-4xl font-semibold text-white">{revenue.monthly.toLocaleString()}</span>
          <div className="flex items-center gap-1 mt-1">
            <FiArrowUpRight className="text-emerald-400 w-4 h-4" />
            <span className="text-emerald-400 text-sm">{revenue.monthlyChange}%</span>
          </div>
          <p className="text-gray-500 text-sm mt-1">This month</p>
        </div>
        <div>
          <span className="text-3xl font-semibold text-white">{revenue.dailySubs}</span>
          <div className="flex items-center gap-1 mt-1">
            <FiArrowUpRight className="text-emerald-400 w-4 h-4" />
            <span className="text-emerald-400 text-sm">{revenue.dailySubsChange}%</span>
          </div>
          <p className="text-gray-500 text-sm mt-1">Daily subscriptions</p>
        </div>
      </div>

      <div className="h-40 mt-4">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={revenue.graphData}>
            <XAxis 
              dataKey="day" 
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#6b7280', fontSize: 10 }}
              tickFormatter={(value) => value % 4 === 0 ? value : ''}
            />
            <YAxis hide domain={['dataMin - 200', 'dataMax + 200']} />
            <Tooltip content={<CustomTooltip />} />
            <Line 
              type="monotone" 
              dataKey="white" 
              stroke="#ffffff" 
              strokeWidth={2}
              dot={false}
              activeDot={{ r: 4, fill: '#fff' }}
            />
            <Line 
              type="monotone" 
              dataKey="yellow" 
              stroke="#fde047" 
              strokeWidth={2}
              dot={false}
              activeDot={{ r: 4, fill: '#fde047' }}
            />
            <ReferenceDot x={20} y={revenue.graphData[19]?.yellow} r={6} fill="#22c55e" stroke="none">
              <text x={0} y={-15} fill="#fff" fontSize={10} textAnchor="middle">
                ${revenue.average.toLocaleString()}
              </text>
            </ReferenceDot>
            <ReferenceDot x={24} y={revenue.graphData[23]?.white} r={6} fill="#a78bfa" stroke="none">
              <text x={0} y={-15} fill="#fff" fontSize={10} textAnchor="middle">
                {revenue.peak}
              </text>
            </ReferenceDot>
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="flex justify-center gap-4 mt-2">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-emerald-500"></div>
          <span className="text-gray-400 text-xs">${revenue.average.toLocaleString()}</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-purple-400"></div>
          <span className="text-gray-400 text-xs">{revenue.peak}</span>
        </div>
      </div>
    </div>
  )
}

export default RevenueCard
