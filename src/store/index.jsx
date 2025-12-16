import { combineReducers } from '@reduxjs/toolkit'
import themeReducer from './themeSlice.jsx'
import revenueReducer from './revenueSlice.jsx'
import installsReducer from './installsSlice.jsx'
import workoutsReducer from './workoutsSlice.jsx'
import ageRangeReducer from './ageRangeSlice.jsx'
import impressionsReducer from './impressionsSlice.jsx'
import calendarReducer from './calendarSlice.jsx'
import userReducer from './userSlice.jsx'
import notificationsReducer from './notificationsSlice.jsx'
import ordersReducer from './ordersSlice.jsx'
import customersReducer from './customersSlice.jsx'
import productsReducer from './productsSlice.jsx'
import authReducer from './authSlice.jsx'

const rootReducer = combineReducers({
  theme: themeReducer,
  revenue: revenueReducer,
  installs: installsReducer,
  workouts: workoutsReducer,
  ageRange: ageRangeReducer,
  impressions: impressionsReducer,
  calendar: calendarReducer,
  user: userReducer,
  notifications: notificationsReducer,
  orders: ordersReducer,
  customers: customersReducer,
  products: productsReducer,
  auth: authReducer,
})

export default rootReducer
