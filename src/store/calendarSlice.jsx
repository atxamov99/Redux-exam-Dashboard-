import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  currentMonth: 'July',
  currentYear: 2024,
  selectedDays: [13, 14, 15, 16, 17, 18, 19],
  highlightedDays: [27, 31],
  totalRevenue: 18434,
}

const calendarSlice = createSlice({
  name: 'calendar',
  initialState,
  reducers: {
    setMonth: (state, action) => {
      state.currentMonth = action.payload
    },
    setYear: (state, action) => {
      state.currentYear = action.payload
    },
    toggleSelectedDay: (state, action) => {
      const day = action.payload
      if (state.selectedDays.includes(day)) {
        state.selectedDays = state.selectedDays.filter(d => d !== day)
      } else {
        state.selectedDays.push(day)
        state.selectedDays.sort((a, b) => a - b)
      }
    },
    setSelectedDays: (state, action) => {
      state.selectedDays = action.payload
    },
    updateTotalRevenue: (state, action) => {
      state.totalRevenue = action.payload
    },
  },
})

export const { setMonth, setYear, toggleSelectedDay, setSelectedDays, updateTotalRevenue } = calendarSlice.actions
export default calendarSlice.reducer
