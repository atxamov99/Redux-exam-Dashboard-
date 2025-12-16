import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  data: [
    { name: '45-60 years', value: 18, color: '#06b6d4' },
    { name: '18-30 years', value: 46, color: '#c084fc' },
    { name: '30-45 years', value: 32, color: '#fbbf24' },
    { name: 'Other', value: 4, color: '#10b981' },
  ],
}

const ageRangeSlice = createSlice({
  name: 'ageRange',
  initialState,
  reducers: {
    updateAgeRange: (state, action) => {
      const { name, value } = action.payload
      const index = state.data.findIndex(item => item.name === name)
      if (index !== -1) {
        state.data[index].value = value
      }
    },
    setAgeRangeData: (state, action) => {
      state.data = action.payload
    },
  },
})

export const { updateAgeRange, setAgeRangeData } = ageRangeSlice.actions
export default ageRangeSlice.reducer
