import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  activities: [
    { id: 1, type: 'Running', duration: 45, calories: 450, distance: 5.2, date: '2024-07-15', time: '07:30', status: 'completed', icon: '🏃', color: '#3b82f6' },
    { id: 2, type: 'Cycling', duration: 60, calories: 380, distance: 15.5, date: '2024-07-15', time: '17:00', status: 'completed', icon: '🚴', color: '#10b981' },
    { id: 3, type: 'Swimming', duration: 30, calories: 280, distance: 1.2, date: '2024-07-14', time: '06:00', status: 'completed', icon: '🏊', color: '#06b6d4' },
    { id: 4, type: 'Yoga', duration: 45, calories: 150, distance: 0, date: '2024-07-14', time: '08:00', status: 'completed', icon: '🧘', color: '#8b5cf6' },
    { id: 5, type: 'Weight Training', duration: 50, calories: 320, distance: 0, date: '2024-07-13', time: '18:30', status: 'completed', icon: '🏋️', color: '#f59e0b' },
    { id: 6, type: 'Walking', duration: 35, calories: 120, distance: 2.8, date: '2024-07-13', time: '19:00', status: 'completed', icon: '🚶', color: '#84cc16' },
    { id: 7, type: 'HIIT', duration: 25, calories: 350, distance: 0, date: '2024-07-12', time: '07:00', status: 'completed', icon: '⚡', color: '#ef4444' },
    { id: 8, type: 'Running', duration: 40, calories: 400, distance: 4.8, date: '2024-07-12', time: '06:30', status: 'completed', icon: '🏃', color: '#3b82f6' },
    { id: 9, type: 'Stretching', duration: 20, calories: 50, distance: 0, date: '2024-07-11', time: '21:00', status: 'completed', icon: '🤸', color: '#ec4899' },
    { id: 10, type: 'Basketball', duration: 90, calories: 650, distance: 0, date: '2024-07-11', time: '16:00', status: 'completed', icon: '🏀', color: '#f97316' },
  ],
  stats: {
    totalWorkouts: 156,
    thisWeek: 12,
    thisMonth: 48,
    avgDuration: 42,
    totalCalories: 45600,
    totalDistance: 234.5,
    goalsCompleted: 8,
    totalGoals: 10,
    streak: 15,
    longestStreak: 28,
  },
  goals: [
    { id: 1, name: 'Weekly Cardio', target: 5, current: 4, unit: 'sessions', type: 'cardio', color: '#3b82f6' },
    { id: 2, name: 'Calories Burn', target: 3500, current: 2850, unit: 'kcal', type: 'calories', color: '#ef4444' },
    { id: 3, name: 'Running Distance', target: 25, current: 18.5, unit: 'km', type: 'distance', color: '#10b981' },
    { id: 4, name: 'Strength Training', target: 3, current: 3, unit: 'sessions', type: 'strength', color: '#f59e0b' },
  ],
  analytics: {
    weeklyData: [
      { day: 'Mon', calories: 450, duration: 45, activities: 2 },
      { day: 'Tue', calories: 680, duration: 75, activities: 3 },
      { day: 'Wed', calories: 320, duration: 40, activities: 2 },
      { day: 'Thu', calories: 520, duration: 55, activities: 2 },
      { day: 'Fri', calories: 750, duration: 90, activities: 4 },
      { day: 'Sat', calories: 480, duration: 60, activities: 2 },
      { day: 'Sun', calories: 280, duration: 35, activities: 1 },
    ],
    monthlyProgress: [
      { week: 'Week 1', workouts: 10, calories: 4200 },
      { week: 'Week 2', workouts: 12, calories: 4800 },
      { week: 'Week 3', workouts: 14, calories: 5600 },
      { week: 'Week 4', workouts: 12, calories: 4900 },
    ],
    activityBreakdown: [
      { name: 'Cardio', value: 45, color: '#3b82f6' },
      { name: 'Strength', value: 25, color: '#f59e0b' },
      { name: 'Flexibility', value: 15, color: '#8b5cf6' },
      { name: 'Sports', value: 15, color: '#10b981' },
    ],
    caloriesTrend: [
      { date: 'Jul 9', value: 420 },
      { date: 'Jul 10', value: 580 },
      { date: 'Jul 11', value: 700 },
      { date: 'Jul 12', value: 520 },
      { date: 'Jul 13', value: 440 },
      { date: 'Jul 14', value: 610 },
      { date: 'Jul 15', value: 830 },
    ],
  },
  activityTypes: [
    { id: 'running', name: 'Running', icon: '🏃', color: '#3b82f6' },
    { id: 'cycling', name: 'Cycling', icon: '🚴', color: '#10b981' },
    { id: 'swimming', name: 'Swimming', icon: '🏊', color: '#06b6d4' },
    { id: 'yoga', name: 'Yoga', icon: '🧘', color: '#8b5cf6' },
    { id: 'weights', name: 'Weight Training', icon: '🏋️', color: '#f59e0b' },
    { id: 'walking', name: 'Walking', icon: '🚶', color: '#84cc16' },
    { id: 'hiit', name: 'HIIT', icon: '⚡', color: '#ef4444' },
    { id: 'stretching', name: 'Stretching', icon: '🤸', color: '#ec4899' },
    { id: 'basketball', name: 'Basketball', icon: '🏀', color: '#f97316' },
    { id: 'soccer', name: 'Soccer', icon: '⚽', color: '#22c55e' },
  ],
  filters: {
    type: 'all',
    dateRange: 'week',
    status: 'all',
  },
}

const workoutsSlice = createSlice({
  name: 'workouts',
  initialState,
  reducers: {
    addActivity: (state, action) => {
      const newActivity = {
        id: Date.now(),
        ...action.payload,
        date: new Date().toISOString().split('T')[0],
        time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false }),
        status: 'completed',
      }
      state.activities.unshift(newActivity)
      state.stats.totalWorkouts += 1
      state.stats.thisWeek += 1
      state.stats.thisMonth += 1
      state.stats.totalCalories += newActivity.calories
      state.stats.totalDistance += newActivity.distance || 0
    },
    updateActivity: (state, action) => {
      const { id, updates } = action.payload
      const index = state.activities.findIndex(a => a.id === id)
      if (index !== -1) {
        const oldActivity = state.activities[index]
        state.stats.totalCalories -= oldActivity.calories
        state.stats.totalDistance -= oldActivity.distance || 0
        state.activities[index] = { ...oldActivity, ...updates }
        state.stats.totalCalories += updates.calories || oldActivity.calories
        state.stats.totalDistance += updates.distance || oldActivity.distance || 0
      }
    },
    deleteActivity: (state, action) => {
      const index = state.activities.findIndex(a => a.id === action.payload)
      if (index !== -1) {
        const activity = state.activities[index]
        state.stats.totalWorkouts -= 1
        state.stats.totalCalories -= activity.calories
        state.stats.totalDistance -= activity.distance || 0
        state.activities.splice(index, 1)
      }
    },
    updateGoalProgress: (state, action) => {
      const { id, progress } = action.payload
      const goal = state.goals.find(g => g.id === id)
      if (goal) {
        goal.current = Math.min(progress, goal.target)
        if (goal.current >= goal.target && state.stats.goalsCompleted < state.stats.totalGoals) {
          state.stats.goalsCompleted += 1
        }
      }
    },
    setFilter: (state, action) => {
      const { key, value } = action.payload
      state.filters[key] = value
    },
    incrementStreak: (state) => {
      state.stats.streak += 1
      if (state.stats.streak > state.stats.longestStreak) {
        state.stats.longestStreak = state.stats.streak
      }
    },
    resetStreak: (state) => {
      state.stats.streak = 0
    },
  },
})

export const { 
  addActivity, 
  updateActivity, 
  deleteActivity, 
  updateGoalProgress, 
  setFilter, 
  incrementStreak, 
  resetStreak 
} = workoutsSlice.actions
export default workoutsSlice.reducer
