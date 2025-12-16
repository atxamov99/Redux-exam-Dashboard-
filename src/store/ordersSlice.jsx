import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  items: [
    { id: 'ORD-001', customer: 'John Doe', email: 'john@example.com', product: 'Premium Plan', amount: 599, status: 'completed', date: '2024-07-15', payment: 'Credit Card', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&crop=face' },
    { id: 'ORD-002', customer: 'Sarah Wilson', email: 'sarah@example.com', product: 'Basic Plan', amount: 199, status: 'pending', date: '2024-07-15', payment: 'PayPal', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=40&h=40&fit=crop&crop=face' },
    { id: 'ORD-003', customer: 'Mike Johnson', email: 'mike@example.com', product: 'Enterprise Plan', amount: 1299, status: 'processing', date: '2024-07-14', payment: 'Bank Transfer', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=40&h=40&fit=crop&crop=face' },
    { id: 'ORD-004', customer: 'Emily Brown', email: 'emily@example.com', product: 'Premium Plan', amount: 599, status: 'completed', date: '2024-07-14', payment: 'Credit Card', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=40&h=40&fit=crop&crop=face' },
    { id: 'ORD-005', customer: 'David Lee', email: 'david@example.com', product: 'Basic Plan', amount: 199, status: 'cancelled', date: '2024-07-13', payment: 'PayPal', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop&crop=face' },
    { id: 'ORD-006', customer: 'Lisa Garcia', email: 'lisa@example.com', product: 'Premium Plan', amount: 599, status: 'completed', date: '2024-07-13', payment: 'Credit Card', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=40&h=40&fit=crop&crop=face' },
    { id: 'ORD-007', customer: 'James Smith', email: 'james@example.com', product: 'Enterprise Plan', amount: 1299, status: 'completed', date: '2024-07-12', payment: 'Bank Transfer', avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=40&h=40&fit=crop&crop=face' },
    { id: 'ORD-008', customer: 'Anna Martinez', email: 'anna@example.com', product: 'Basic Plan', amount: 199, status: 'pending', date: '2024-07-12', payment: 'Credit Card', avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=40&h=40&fit=crop&crop=face' },
    { id: 'ORD-009', customer: 'Robert Taylor', email: 'robert@example.com', product: 'Premium Plan', amount: 599, status: 'processing', date: '2024-07-11', payment: 'PayPal', avatar: 'https://images.unsplash.com/photo-1519345182560-3f2917c472ef?w=40&h=40&fit=crop&crop=face' },
    { id: 'ORD-010', customer: 'Jennifer White', email: 'jennifer@example.com', product: 'Basic Plan', amount: 199, status: 'completed', date: '2024-07-11', payment: 'Credit Card', avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=40&h=40&fit=crop&crop=face' },
    { id: 'ORD-011', customer: 'Michael Chen', email: 'michael@example.com', product: 'Enterprise Plan', amount: 1299, status: 'completed', date: '2024-07-10', payment: 'Bank Transfer', avatar: 'https://images.unsplash.com/photo-1463453091185-61582044d556?w=40&h=40&fit=crop&crop=face' },
    { id: 'ORD-012', customer: 'Emma Davis', email: 'emma@example.com', product: 'Premium Plan', amount: 599, status: 'pending', date: '2024-07-10', payment: 'Credit Card', avatar: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=40&h=40&fit=crop&crop=face' },
    { id: 'ORD-013', customer: 'William Brown', email: 'william@example.com', product: 'Basic Plan', amount: 199, status: 'completed', date: '2024-07-09', payment: 'PayPal', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=40&h=40&fit=crop&crop=face' },
    { id: 'ORD-014', customer: 'Olivia Wilson', email: 'olivia@example.com', product: 'Premium Plan', amount: 599, status: 'processing', date: '2024-07-09', payment: 'Credit Card', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=40&h=40&fit=crop&crop=face' },
    { id: 'ORD-015', customer: 'Daniel Garcia', email: 'daniel@example.com', product: 'Enterprise Plan', amount: 1299, status: 'completed', date: '2024-07-08', payment: 'Bank Transfer', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop&crop=face' },
  ],
  stats: {
    total: 1247,
    completed: 892,
    pending: 156,
    processing: 134,
    cancelled: 65,
    revenue: 87450,
    avgOrderValue: 425,
    growthRate: 12.5,
  },
  analytics: {
    revenueByMonth: [
      { month: 'Jan', revenue: 12500, orders: 180 },
      { month: 'Feb', revenue: 14200, orders: 210 },
      { month: 'Mar', revenue: 11800, orders: 175 },
      { month: 'Apr', revenue: 15600, orders: 230 },
      { month: 'May', revenue: 16800, orders: 248 },
      { month: 'Jun', revenue: 18200, orders: 270 },
      { month: 'Jul', revenue: 19500, orders: 290 },
    ],
    ordersByStatus: [
      { name: 'Completed', value: 892, color: '#10b981' },
      { name: 'Pending', value: 156, color: '#f59e0b' },
      { name: 'Processing', value: 134, color: '#3b82f6' },
      { name: 'Cancelled', value: 65, color: '#ef4444' },
    ],
    topProducts: [
      { name: 'Enterprise Plan', orders: 245, revenue: 318255, percentage: 36.4 },
      { name: 'Premium Plan', orders: 512, revenue: 306688, percentage: 35.1 },
      { name: 'Basic Plan', orders: 490, revenue: 97510, percentage: 28.5 },
    ],
    paymentMethods: [
      { method: 'Credit Card', count: 623, percentage: 50 },
      { method: 'PayPal', count: 374, percentage: 30 },
      { method: 'Bank Transfer', count: 250, percentage: 20 },
    ],
    recentActivity: [
      { time: '2 min ago', action: 'New order', orderId: 'ORD-001', amount: 599 },
      { time: '15 min ago', action: 'Payment received', orderId: 'ORD-002', amount: 199 },
      { time: '1 hour ago', action: 'Order shipped', orderId: 'ORD-003', amount: 1299 },
      { time: '3 hours ago', action: 'New order', orderId: 'ORD-004', amount: 599 },
      { time: '5 hours ago', action: 'Order completed', orderId: 'ORD-005', amount: 199 },
    ],
  },
  filters: {
    status: 'all',
    dateRange: 'all',
    search: '',
    payment: 'all',
  },
}

const ordersSlice = createSlice({
  name: 'orders',
  initialState,
  reducers: {
    addOrder: (state, action) => {
      const orderNum = state.items.length + 1
      const newOrder = {
        id: `ORD-${String(orderNum).padStart(3, '0')}`,
        ...action.payload,
        date: new Date().toISOString().split('T')[0],
        avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(action.payload.customer)}&background=random&size=40`,
      }
      state.items.unshift(newOrder)
      state.stats.total += 1
      state.stats.revenue += newOrder.amount
      state.stats[newOrder.status] = (state.stats[newOrder.status] || 0) + 1
    },
    updateOrder: (state, action) => {
      const { id, updates } = action.payload
      const index = state.items.findIndex(o => o.id === id)
      if (index !== -1) {
        state.items[index] = { ...state.items[index], ...updates }
      }
    },
    updateOrderStatus: (state, action) => {
      const { id, status } = action.payload
      const order = state.items.find(o => o.id === id)
      if (order) {
        const oldStatus = order.status
        order.status = status
        if (oldStatus !== status) {
          state.stats[oldStatus] = Math.max(0, (state.stats[oldStatus] || 0) - 1)
          state.stats[status] = (state.stats[status] || 0) + 1
        }
      }
    },
    deleteOrder: (state, action) => {
      const index = state.items.findIndex(o => o.id === action.payload)
      if (index !== -1) {
        const order = state.items[index]
        state.stats.total -= 1
        state.stats.revenue -= order.amount
        state.stats[order.status] = Math.max(0, (state.stats[order.status] || 0) - 1)
        state.items.splice(index, 1)
      }
    },
    setFilter: (state, action) => {
      const { key, value } = action.payload
      state.filters[key] = value
    },
    clearFilters: (state) => {
      state.filters = { status: 'all', dateRange: 'all', search: '', payment: 'all' }
    },
  },
})

export const { addOrder, updateOrder, updateOrderStatus, deleteOrder, setFilter, clearFilters } = ordersSlice.actions
export default ordersSlice.reducer
