import { createSlice } from '@reduxjs/toolkit'

const dashboardSlice = createSlice({
  name: 'dashboard',
  initialState: {
    isLoading: false,
    lastUpdated: null,
  },
  reducers: {
    setLoading: (state, action) => {
      state.isLoading = action.payload
    },
    setLastUpdated: (state) => {
      state.lastUpdated = new Date().toISOString()
    },
  },
})

export const { setLoading, setLastUpdated } = dashboardSlice.actions
export default dashboardSlice.reducer
