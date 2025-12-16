import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  items: [
    { id: 1, name: 'Basic Plan', description: 'Perfect for individuals starting out', price: 199, category: 'subscription', status: 'active', stock: 999, sales: 245, image: 'https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=200&h=200&fit=crop', features: ['5 Projects', 'Basic Analytics', 'Email Support'] },
    { id: 2, name: 'Premium Plan', description: 'Best for growing businesses', price: 599, category: 'subscription', status: 'active', stock: 999, sales: 189, image: 'https://images.unsplash.com/photo-1553729459-efe14ef6055d?w=200&h=200&fit=crop', features: ['Unlimited Projects', 'Advanced Analytics', 'Priority Support', 'API Access'] },
    { id: 3, name: 'Enterprise Plan', description: 'For large organizations', price: 1299, category: 'subscription', status: 'active', stock: 999, sales: 67, image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=200&h=200&fit=crop', features: ['Everything in Premium', 'Custom Integrations', 'Dedicated Account Manager', '24/7 Phone Support'] },
    { id: 4, name: 'Starter Kit', description: 'One-time purchase for beginners', price: 49, category: 'one-time', status: 'active', stock: 150, sales: 523, image: 'https://images.unsplash.com/photo-1586281380349-632531db7ed4?w=200&h=200&fit=crop', features: ['Templates Pack', 'Tutorial Videos', 'Community Access'] },
    { id: 5, name: 'Pro Templates', description: 'Premium template collection', price: 99, category: 'one-time', status: 'active', stock: 200, sales: 312, image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop', features: ['50+ Templates', 'Figma Files', 'Lifetime Updates'] },
    { id: 6, name: 'Consulting Hour', description: '1-on-1 expert consultation', price: 150, category: 'service', status: 'active', stock: 50, sales: 89, image: 'https://images.unsplash.com/photo-1553877522-43269d4ea984?w=200&h=200&fit=crop', features: ['Video Call', 'Screen Sharing', 'Action Plan'] },
    { id: 7, name: 'Training Course', description: 'Complete video training program', price: 299, category: 'course', status: 'draft', stock: 999, sales: 0, image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=200&h=200&fit=crop', features: ['20+ Hours', 'Certificates', 'Projects'] },
    { id: 8, name: 'API Access', description: 'Developer API subscription', price: 99, category: 'subscription', status: 'active', stock: 999, sales: 156, image: 'https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=200&h=200&fit=crop', features: ['RESTful API', '10k Requests/day', 'Documentation'] },
  ],
  categories: ['subscription', 'one-time', 'service', 'course'],
  stats: {
    totalProducts: 8,
    activeProducts: 7,
    totalSales: 1581,
    totalRevenue: 487650,
  },
  filters: {
    category: 'all',
    status: 'all',
    search: '',
  },
}

const productsSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    addProduct: (state, action) => {
      const newProduct = {
        id: Date.now(),
        ...action.payload,
        sales: 0,
      }
      state.items.push(newProduct)
      state.stats.totalProducts += 1
      if (newProduct.status === 'active') {
        state.stats.activeProducts += 1
      }
    },
    updateProduct: (state, action) => {
      const { id, updates } = action.payload
      const index = state.items.findIndex(p => p.id === id)
      if (index !== -1) {
        const oldStatus = state.items[index].status
        state.items[index] = { ...state.items[index], ...updates }
        if (updates.status && updates.status !== oldStatus) {
          if (oldStatus === 'active') state.stats.activeProducts -= 1
          if (updates.status === 'active') state.stats.activeProducts += 1
        }
      }
    },
    deleteProduct: (state, action) => {
      const index = state.items.findIndex(p => p.id === action.payload)
      if (index !== -1) {
        const product = state.items[index]
        state.stats.totalProducts -= 1
        if (product.status === 'active') state.stats.activeProducts -= 1
        state.stats.totalSales -= product.sales
        state.items.splice(index, 1)
      }
    },
    incrementSales: (state, action) => {
      const { productId, quantity = 1 } = action.payload
      const product = state.items.find(p => p.id === productId)
      if (product) {
        product.sales += quantity
        if (product.stock !== 999) {
          product.stock = Math.max(0, product.stock - quantity)
        }
        state.stats.totalSales += quantity
        state.stats.totalRevenue += product.price * quantity
      }
    },
    setFilter: (state, action) => {
      const { key, value } = action.payload
      state.filters[key] = value
    },
  },
})

export const { addProduct, updateProduct, deleteProduct, incrementSales, setFilter } = productsSlice.actions
export default productsSlice.reducer
