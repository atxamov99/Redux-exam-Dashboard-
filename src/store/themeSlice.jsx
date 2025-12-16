import { createSlice } from '@reduxjs/toolkit'

const themeSlice = createSlice({
  name: 'theme',
  initialState: { 
    mode: 'dark',
    accentColor: 'purple',
  },
  reducers: {
    toggleTheme: state => {
      state.mode = state.mode === 'dark' ? 'light' : 'dark'
    },
    setTheme: (state, action) => {
      state.mode = action.payload
    },
    setAccentColor: (state, action) => {
      state.accentColor = action.payload
    },
  },
})

export const { toggleTheme, setTheme, setAccentColor } = themeSlice.actions
export default themeSlice.reducer
