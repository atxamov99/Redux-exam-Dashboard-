import React from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { FiChevronDown } from 'react-icons/fi'
import { setGender, setSearchTerm } from '../../store/workoutsSlice.jsx'

const PopularWorkoutsCard = () => {
  const dispatch = useDispatch()
  const workouts = useSelector(state => state.workouts)

  const filteredWorkouts = workouts.popular.filter(w => 
    w.name.toLowerCase().includes(workouts.searchTerm.toLowerCase()) ||
    w.target.toLowerCase().includes(workouts.searchTerm.toLowerCase())
  )

  const getTargetColor = (target) => {
    const colors = {
      'Shoulders': 'bg-purple-600',
      'Lower Back': 'bg-rose-600',
      'Back': 'bg-zinc-700',
    }
    return colors[target] || 'bg-zinc-700'
  }

  return (
    <div className="bg-zinc-900/50 rounded-2xl p-5 h-full">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-white font-medium">Popular workouts</h3>
        <button 
          className="flex items-center gap-2 bg-zinc-800 rounded-full px-4 py-2 text-gray-300 text-sm hover:bg-zinc-700 transition-colors"
          onClick={() => dispatch(setGender(workouts.gender === 'Male' ? 'Female' : 'Male'))}
        >
          {workouts.gender}
          <FiChevronDown className="w-4 h-4" />
        </button>
      </div>

      <div className="space-y-3">
        {filteredWorkouts.map((workout) => (
          <div 
            key={workout.id} 
            className="flex items-center gap-3 p-2 rounded-xl hover:bg-zinc-800/50 transition-colors cursor-pointer"
          >
            <img 
              src={workout.image} 
              alt={workout.name}
              className="w-14 h-14 rounded-xl object-cover"
            />
            <div className="flex-1">
              <h4 className="text-white font-medium text-sm">{workout.name}</h4>
              <div className="flex items-center gap-2 mt-1">
                <span className={`text-xs px-2 py-0.5 rounded-full ${getTargetColor(workout.target)} text-white`}>
                  {workout.target}
                </span>
                <span className="text-gray-500 text-xs">{workout.reps}</span>
              </div>
            </div>
            <span className="text-white font-semibold">{workout.views}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

export default PopularWorkoutsCard
