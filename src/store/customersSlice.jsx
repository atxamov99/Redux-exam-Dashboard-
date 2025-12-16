import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  items: [
    { id: 1, name: 'John Doe', email: 'john@example.com', phone: '+1 234 567 890', location: 'New York, USA', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=80&h=80&fit=crop&crop=face', status: 'active', plan: 'Premium', totalSpent: 2499, orders: 5, spent: 2499, joined: 'Jan 2024', joinedDate: '2024-01-15', lastActive: '2024-07-15' },
    { id: 2, name: 'Sarah Wilson', email: 'sarah@example.com', phone: '+1 234 567 891', location: 'Los Angeles, USA', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&h=80&fit=crop&crop=face', status: 'active', plan: 'Enterprise', totalSpent: 5200, orders: 12, spent: 5200, joined: 'Nov 2023', joinedDate: '2023-11-20', lastActive: '2024-07-14' },
    { id: 3, name: 'Mike Johnson', email: 'mike@example.com', phone: '+1 234 567 892', location: 'Chicago, USA', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=80&h=80&fit=crop&crop=face', status: 'inactive', plan: 'Basic', totalSpent: 399, orders: 2, spent: 399, joined: 'Mar 2024', joinedDate: '2024-03-10', lastActive: '2024-06-20' },
    { id: 4, name: 'Emily Brown', email: 'emily@example.com', phone: '+1 234 567 893', location: 'Houston, USA', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=80&h=80&fit=crop&crop=face', status: 'active', plan: 'Premium', totalSpent: 1799, orders: 4, spent: 1799, joined: 'Feb 2024', joinedDate: '2024-02-28', lastActive: '2024-07-15' },
    { id: 5, name: 'David Lee', email: 'david@example.com', phone: '+1 234 567 894', location: 'Phoenix, USA', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop&crop=face', status: 'active', plan: 'Basic', totalSpent: 599, orders: 3, spent: 599, joined: 'Apr 2024', joinedDate: '2024-04-05', lastActive: '2024-07-13' },
    { id: 6, name: 'Lisa Garcia', email: 'lisa@example.com', phone: '+1 234 567 895', location: 'Philadelphia, USA', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=80&h=80&fit=crop&crop=face', status: 'pending', plan: 'Premium', totalSpent: 0, orders: 0, spent: 0, joined: 'Jul 2024', joinedDate: '2024-07-10', lastActive: '2024-07-10' },
    { id: 7, name: 'James Smith', email: 'james@example.com', phone: '+1 234 567 896', location: 'San Antonio, USA', avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=80&h=80&fit=crop&crop=face', status: 'active', plan: 'Enterprise', totalSpent: 8900, orders: 18, spent: 8900, joined: 'Aug 2023', joinedDate: '2023-08-15', lastActive: '2024-07-15' },
    { id: 8, name: 'Anna Martinez', email: 'anna@example.com', phone: '+1 234 567 897', location: 'San Diego, USA', avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=80&h=80&fit=crop&crop=face', status: 'active', plan: 'Basic', totalSpent: 299, orders: 1, spent: 299, joined: 'Jun 2024', joinedDate: '2024-06-01', lastActive: '2024-07-12' },
    { id: 9, name: 'Robert Taylor', email: 'robert@example.com', phone: '+1 234 567 898', location: 'Dallas, USA', avatar: 'https://images.unsplash.com/photo-1519345182560-3f2917c472ef?w=80&h=80&fit=crop&crop=face', status: 'active', plan: 'Premium', totalSpent: 3450, orders: 8, spent: 3450, joined: 'Dec 2023', joinedDate: '2023-12-05', lastActive: '2024-07-15' },
    { id: 10, name: 'Jennifer White', email: 'jennifer@example.com', phone: '+1 234 567 899', location: 'San Jose, USA', avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=80&h=80&fit=crop&crop=face', status: 'active', plan: 'Enterprise', totalSpent: 12500, orders: 25, spent: 12500, joined: 'Jun 2023', joinedDate: '2023-06-20', lastActive: '2024-07-14' },
    { id: 11, name: 'Michael Chen', email: 'michael@example.com', phone: '+1 234 567 900', location: 'Austin, USA', avatar: 'https://images.unsplash.com/photo-1463453091185-61582044d556?w=80&h=80&fit=crop&crop=face', status: 'inactive', plan: 'Basic', totalSpent: 150, orders: 1, spent: 150, joined: 'May 2024', joinedDate: '2024-05-15', lastActive: '2024-05-20' },
    { id: 12, name: 'Emma Davis', email: 'emma@example.com', phone: '+1 234 567 901', location: 'Jacksonville, USA', avatar: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=80&h=80&fit=crop&crop=face', status: 'active', plan: 'Premium', totalSpent: 2100, orders: 6, spent: 2100, joined: 'Jan 2024', joinedDate: '2024-01-25', lastActive: '2024-07-13' },
  ],
  stats: {
    total: 12847,
    active: 10532,
    inactive: 1893,
    pending: 422,
    newThisMonth: 847,
    churnRate: 2.4,
    avgLifetimeValue: 1250,
    totalRevenue: 36896,
    growthRate: 12.5,
  },
  analytics: {
    monthlyGrowth: [
      { month: 'Jan', customers: 9850, revenue: 28500 },
      { month: 'Feb', customers: 10200, revenue: 31200 },
      { month: 'Mar', customers: 10650, revenue: 33800 },
      { month: 'Apr', customers: 11100, revenue: 35100 },
      { month: 'May', customers: 11580, revenue: 36500 },
      { month: 'Jun', customers: 12100, revenue: 38200 },
      { month: 'Jul', customers: 12847, revenue: 41500 },
    ],
    segmentData: [
      { name: 'Enterprise', value: 15, color: '#8b5cf6' },
      { name: 'Premium', value: 35, color: '#3b82f6' },
      { name: 'Basic', value: 40, color: '#10b981' },
      { name: 'Trial', value: 10, color: '#f59e0b' },
    ],
    activityData: [
      { day: 'Mon', active: 8520, new: 120 },
      { day: 'Tue', active: 9200, new: 180 },
      { day: 'Wed', active: 8800, new: 150 },
      { day: 'Thu', active: 11000, new: 220 },
      { day: 'Fri', active: 12500, new: 280 },
      { day: 'Sat', active: 9800, new: 190 },
      { day: 'Sun', active: 7500, new: 100 },
    ],
    topRegions: [
      { name: 'North America', customers: 5200, percentage: 40.5, trend: 8.2 },
      { name: 'Europe', customers: 3500, percentage: 27.2, trend: 5.4 },
      { name: 'Asia Pacific', customers: 2800, percentage: 21.8, trend: 12.1 },
      { name: 'Latin America', customers: 847, percentage: 6.6, trend: -2.3 },
      { name: 'Other', customers: 500, percentage: 3.9, trend: 1.5 },
    ],
    retentionRate: [
      { month: 'Jan', rate: 92 },
      { month: 'Feb', rate: 94 },
      { month: 'Mar', rate: 91 },
      { month: 'Apr', rate: 95 },
      { month: 'May', rate: 93 },
      { month: 'Jun', rate: 96 },
      { month: 'Jul', rate: 97 },
    ],
  },
  filters: {
    status: 'all',
    plan: 'all',
    search: '',
  },
}

const customersSlice = createSlice({
  name: 'customers',
  initialState,
  reducers: {
    addCustomer: (state, action) => {
      const newCustomer = {
        id: Date.now(),
        ...action.payload,
        totalSpent: 0,
        orders: 0,
        spent: 0,
        joined: new Date().toLocaleDateString('en-US', { month: 'short', year: 'numeric' }),
        joinedDate: new Date().toISOString().split('T')[0],
        lastActive: new Date().toISOString().split('T')[0],
      }
      state.items.unshift(newCustomer)
      state.stats.total += 1
      state.stats[newCustomer.status] = (state.stats[newCustomer.status] || 0) + 1
      state.stats.newThisMonth += 1
    },
    updateCustomer: (state, action) => {
      const { id, updates } = action.payload
      const index = state.items.findIndex(c => c.id === id)
      if (index !== -1) {
        const oldStatus = state.items[index].status
        state.items[index] = { ...state.items[index], ...updates }
        if (updates.status && updates.status !== oldStatus) {
          state.stats[oldStatus] = Math.max(0, state.stats[oldStatus] - 1)
          state.stats[updates.status] = (state.stats[updates.status] || 0) + 1
        }
      }
    },
    deleteCustomer: (state, action) => {
      const index = state.items.findIndex(c => c.id === action.payload)
      if (index !== -1) {
        const customer = state.items[index]
        state.stats.total -= 1
        state.stats[customer.status] = Math.max(0, state.stats[customer.status] - 1)
        state.stats.totalRevenue -= customer.totalSpent
        state.items.splice(index, 1)
      }
    },
    setFilter: (state, action) => {
      const { key, value } = action.payload
      state.filters[key] = value
    },
    incrementOrderCount: (state, action) => {
      const { customerId, amount } = action.payload
      const customer = state.items.find(c => c.id === customerId)
      if (customer) {
        customer.orders += 1
        customer.totalSpent += amount
        customer.spent += amount
        customer.lastActive = new Date().toISOString().split('T')[0]
        state.stats.totalRevenue += amount
      }
    },
  },
})

export const { addCustomer, updateCustomer, deleteCustomer, setFilter, incrementOrderCount } = customersSlice.actions
export default customersSlice.reducer
