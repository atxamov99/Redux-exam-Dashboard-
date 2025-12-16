import { createSlice } from '@reduxjs/toolkit'

const generateGraphData = () => {
  const data = []
  for (let i = 1; i <= 31; i++) {
    const yellowLine = 2500 + Math.sin(i / 4) * 800 + Math.random() * 200
    const whiteLine = 2200 + Math.cos(i / 5) * 600 + Math.random() * 150
    data.push({
      day: i,
      yellow: Math.round(yellowLine),
      white: Math.round(whiteLine),
    })
  }
  return data
}

const initialState = {
  monthly: 79675,
  monthlyChange: 2.4,
  dailySubs: 312,
  dailySubsChange: 4.7,
  average: 2894,
  peak: 287,
  graphData: generateGraphData(),
  filter: 'Month',
}

const revenueSlice = createSlice({
  name: 'revenue',
  initialState,
  reducers: {
    incrementRevenue: (state, action) => {
      state.monthly += action.payload
      state.monthlyChange = Math.round((action.payload / state.monthly) * 100 * 10) / 10
    },
    decrementRevenue: (state, action) => {
      state.monthly = Math.max(0, state.monthly - action.payload)
    },
    setFilter: (state, action) => {
      state.filter = action.payload
    },
    updateDailySubs: (state, action) => {
      state.dailySubs = action.payload
    },
    setGraphData: (state, action) => {
      state.graphData = action.payload
    },
    refreshGraphData: (state) => {
      state.graphData = generateGraphData()
    },
  },
})

export const { incrementRevenue, decrementRevenue, setFilter, updateDailySubs, setGraphData, refreshGraphData } = revenueSlice.actions
export default revenueSlice.reducer
