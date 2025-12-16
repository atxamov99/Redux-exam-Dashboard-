import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  unread: 5,
  items: [
    { id: 1, title: 'New order #1234 received from John Doe', time: '2 min ago', read: false, type: 'order' },
    { id: 2, title: 'Payment of $599.00 confirmed', time: '15 min ago', read: false, type: 'payment' },
    { id: 3, title: 'New customer registration: Sarah Wilson', time: '1 hour ago', read: false, type: 'customer' },
    { id: 4, title: 'Product "Premium Plan" is running low', time: '2 hours ago', read: false, type: 'product' },
    { id: 5, title: 'Weekly report is ready for review', time: '3 hours ago', read: false, type: 'report' },
    { id: 6, title: 'System update completed successfully', time: '1 day ago', read: true, type: 'system' },
    { id: 7, title: 'New feature: Export to PDF is now available', time: '2 days ago', read: true, type: 'feature' },
  ],
}

const notificationsSlice = createSlice({
  name: 'notifications',
  initialState,
  reducers: {
    addNotification: (state, action) => {
      state.items.unshift({
        id: Date.now(),
        ...action.payload,
        read: false,
        time: 'Just now',
      })
      state.unread += 1
    },
    markAsRead: (state, action) => {
      const item = state.items.find(n => n.id === action.payload)
      if (item && !item.read) {
        item.read = true
        state.unread = Math.max(0, state.unread - 1)
      }
    },
    markAllAsRead: (state) => {
      state.items.forEach(item => {
        item.read = true
      })
      state.unread = 0
    },
    removeNotification: (state, action) => {
      const index = state.items.findIndex(n => n.id === action.payload)
      if (index !== -1) {
        if (!state.items[index].read) {
          state.unread = Math.max(0, state.unread - 1)
        }
        state.items.splice(index, 1)
      }
    },
    clearAll: (state) => {
      state.items = []
      state.unread = 0
    },
  },
})

export const { addNotification, markAsRead, markAllAsRead, removeNotification, clearAll } = notificationsSlice.actions
export default notificationsSlice.reducer
