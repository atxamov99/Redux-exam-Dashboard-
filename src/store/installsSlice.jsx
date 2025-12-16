import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  weekly: 4365,
  apple: 2876,
  android: 1489,
  filter: 'Week',
  barData: [
    { day: 'Mon', value: 180, highlight: false },
    { day: 'Tue', value: 200, highlight: false },
    { day: 'Wed', value: 220, highlight: false },
    { day: 'Thu', value: 286, highlight: true },
    { day: 'Fri', value: 562, highlight: true },
    { day: 'Sat', value: 350, highlight: false },
    { day: 'Sun', value: 280, highlight: false },
  ],
}

const installsSlice = createSlice({
  name: 'installs',
  initialState,
  reducers: {
    addInstalls: (state, action) => {
      const { total, apple, android } = action.payload
      if (total) {
        state.weekly += total
        state.apple += Math.round(total * 0.65)
        state.android += Math.round(total * 0.35)
      }
      if (apple) state.apple += apple
      if (android) state.android += android
    },
    setFilter: (state, action) => {
      state.filter = action.payload
    },
    updateBarData: (state, action) => {
      state.barData = action.payload
    },
    toggleHighlight: (state, action) => {
      const index = action.payload
      state.barData[index].highlight = !state.barData[index].highlight
    },
  },
})

export const { addInstalls, setFilter, updateBarData, toggleHighlight } = installsSlice.actions
export default installsSlice.reducer
