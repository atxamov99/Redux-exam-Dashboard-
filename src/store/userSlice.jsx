import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  name: 'Olivia Brooks',
  email: 'admin2@fitn.net',
  avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=face',
  role: 'admin',
  notifications: 5,
}

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    setUser: (state, action) => {
      return { ...state, ...action.payload }
    },
    clearNotifications: (state) => {
      state.notifications = 0
    },
    addNotification: (state) => {
      state.notifications += 1
    },
  },
})

export const { setUser, clearNotifications, addNotification } = userSlice.actions
export default userSlice.reducer
