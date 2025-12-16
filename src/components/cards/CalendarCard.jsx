import React from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { FiArrowUpRight, FiChevronDown, FiBarChart2 } from 'react-icons/fi'
import { toggleSelectedDay } from '../../store/calendarSlice.jsx'

const CalendarCard = () => {
  const dispatch = useDispatch()
  const calendar = useSelector(state => state.calendar)
  
  const daysInMonth = 31
  const startDay = 1
  const days = Array.from({ length: daysInMonth }, (_, i) => i + 1)
  const emptyDays = Array.from({ length: startDay }, (_, i) => null)
  const endEmptyDays = Array.from({ length: (7 - ((daysInMonth + startDay) % 7)) % 7 }, () => null)
  
  const allDays = [...emptyDays, ...days, ...endEmptyDays]
  const weeks = []
  for (let i = 0; i < allDays.length; i += 7) {
    weeks.push(allDays.slice(i, i + 7))
  }

  const isSelected = (day) => calendar.selectedDays.includes(day)
  const isHighlighted = (day) => calendar.highlightedDays.includes(day)

  return (
    <div className="bg-zinc-900 rounded-2xl p-5 h-full flex flex-col">
      <div className="flex items-center justify-between mb-4">
        <button className="flex items-center gap-2 text-white hover:text-gray-300 transition-colors">
          <span className="font-medium">{calendar.currentMonth} {calendar.currentYear}</span>
          <FiChevronDown className="w-4 h-4" />
        </button>
        <button className="w-8 h-8 flex items-center justify-center rounded-lg bg-zinc-800 hover:bg-zinc-700 transition-colors">
          <FiArrowUpRight className="text-gray-400 w-4 h-4" />
        </button>
      </div>

      <div className="flex-1">
        <div className="grid grid-cols-7 gap-1 mb-2">
          {['', '', '', '', '', '', ''].map((_, i) => (
            <div key={i} className="text-center text-gray-500 text-xs py-1">
              {i + 1}
            </div>
          ))}
        </div>

        <div className="space-y-1">
          {weeks.map((week, weekIndex) => (
            <div key={weekIndex} className="grid grid-cols-7 gap-1">
              {week.map((day, dayIndex) => (
                <button
                  key={dayIndex}
                  onClick={() => day && dispatch(toggleSelectedDay(day))}
                  disabled={!day}
                  className={`
                    aspect-square flex items-center justify-center text-sm rounded-lg transition-all relative
                    ${!day ? 'invisible' : ''}
                    ${isSelected(day) 
                      ? 'bg-purple-500 text-white font-medium' 
                      : 'text-gray-400 hover:bg-zinc-800'
                    }
                  `}
                >
                  {day}
                  {isHighlighted(day) && (
                    <span className="absolute bottom-1 w-1 h-1 rounded-full bg-emerald-400"></span>
                  )}
                </button>
              ))}
            </div>
          ))}
        </div>
      </div>

      <div className="mt-4 pt-4 border-t border-zinc-800">
        <div className="flex items-center justify-between">
          <span className="text-3xl font-semibold text-white">
            ${calendar.totalRevenue.toLocaleString()}
          </span>
          <button className="w-10 h-10 flex items-center justify-center rounded-xl bg-zinc-800 hover:bg-zinc-700 transition-colors">
            <FiBarChart2 className="text-gray-400 w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  )
}

export default CalendarCard
