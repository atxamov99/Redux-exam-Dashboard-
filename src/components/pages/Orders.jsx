import React, { useState, useEffect } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { AreaChart, Area, PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts'
import { 
  FiSearch, FiFilter, FiDownload, FiPlus, FiMoreVertical, FiEdit2, FiTrash2, FiEye, 
  FiX, FiCheck, FiClock, FiTruck, FiPackage, FiDollarSign, FiShoppingCart,
  FiTrendingUp, FiTrendingDown, FiCreditCard, FiRefreshCw, FiChevronLeft, FiChevronRight
} from 'react-icons/fi'
import { addOrder, deleteOrder, updateOrderStatus, updateOrder } from '../../store/ordersSlice.jsx'

const Orders = () => {
  const dispatch = useDispatch()
  const orders = useSelector(state => state.orders)
  const theme = useSelector(state => state.theme.mode)
  const [searchQuery, setSearchQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [paymentFilter, setPaymentFilter] = useState('all')
  const [activeMenu, setActiveMenu] = useState(null)
  const [showAddModal, setShowAddModal] = useState(false)
  const [showViewModal, setShowViewModal] = useState(null)
  const [showEditModal, setShowEditModal] = useState(null)
  const [currentPage, setCurrentPage] = useState(1)
  const [animatedStats, setAnimatedStats] = useState({ total: 0, completed: 0, pending: 0, revenue: 0 })
  const [isLoaded, setIsLoaded] = useState(false)
  const itemsPerPage = 8

  const isLight = theme === 'light'
  
  useEffect(() => {
    setIsLoaded(true)
    const duration = 1500
    const steps = 60
    const interval = duration / steps
    
    let step = 0
    const timer = setInterval(() => {
      step++
      const progress = step / steps
      const easeOut = 1 - Math.pow(1 - progress, 3)
      
      setAnimatedStats({
        total: Math.floor(orders.stats.total * easeOut),
        completed: Math.floor(orders.stats.completed * easeOut),
        pending: Math.floor(orders.stats.pending * easeOut),
        revenue: Math.floor(orders.stats.revenue * easeOut),
      })
      
      if (step >= steps) clearInterval(timer)
    }, interval)
    
    return () => clearInterval(timer)
  }, [orders.stats])

  useEffect(() => {
    const handleClickOutside = () => setActiveMenu(null)
    document.addEventListener('click', handleClickOutside)
    return () => document.removeEventListener('click', handleClickOutside)
  }, [])
  
  const colors = {
    cardBg: isLight ? '#ffffff' : '#18181b',
    cardBorder: isLight ? '#e5e7eb' : '#27272a',
    text: isLight ? '#111827' : '#ffffff',
    muted: isLight ? '#6b7280' : '#a1a1aa',
    dim: isLight ? '#9ca3af' : '#71717a',
    inputBg: isLight ? '#f3f4f6' : '#27272a',
    inputBorder: isLight ? '#d1d5db' : '#3f3f46',
    hover: isLight ? '#f9fafb' : '#1f1f23',
  }

  const statusColors = {
    completed: { bg: 'rgba(16, 185, 129, 0.15)', text: '#10b981', icon: FiCheck },
    pending: { bg: 'rgba(245, 158, 11, 0.15)', text: '#f59e0b', icon: FiClock },
    processing: { bg: 'rgba(59, 130, 246, 0.15)', text: '#3b82f6', icon: FiTruck },
    cancelled: { bg: 'rgba(239, 68, 68, 0.15)', text: '#ef4444', icon: FiX },
  }

  const filteredOrders = orders.items.filter(order => {
    const matchesSearch = order.customer.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         order.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         order.product.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesStatus = statusFilter === 'all' || order.status === statusFilter
    const matchesPayment = paymentFilter === 'all' || order.payment === paymentFilter
    return matchesSearch && matchesStatus && matchesPayment
  })

  const totalPages = Math.ceil(filteredOrders.length / itemsPerPage)
  const paginatedOrders = filteredOrders.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage)

  const handleDelete = (id) => {
    if (confirm('Are you sure you want to delete this order?')) {
      dispatch(deleteOrder(id))
    }
    setActiveMenu(null)
  }

  const handleStatusChange = (id, newStatus) => {
    dispatch(updateOrderStatus({ id, status: newStatus }))
    setActiveMenu(null)
  }

  const handleAddOrder = (e) => {
    e.preventDefault()
    const form = e.target
    const newOrder = {
      customer: form.customer.value,
      email: form.email.value,
      product: form.product.value,
      amount: parseFloat(form.amount.value),
      payment: form.payment.value,
      status: 'pending',
    }
    dispatch(addOrder(newOrder))
    setShowAddModal(false)
  }

  const handleEditOrder = (e) => {
    e.preventDefault()
    const form = e.target
    dispatch(updateOrder({
      id: showEditModal.id,
      updates: {
        customer: form.customer.value,
        email: form.email.value,
        product: form.product.value,
        amount: parseFloat(form.amount.value),
        payment: form.payment.value,
        status: form.status.value,
      }
    }))
    setShowEditModal(null)
  }

  const containerStyle = {
    padding: '24px',
    backgroundColor: isLight ? '#ffffff' : '#111113',
    borderRadius: '16px',
    minHeight: '100%',
    border: `1px solid ${isLight ? '#e5e7eb' : '#1f1f23'}`,
  }

  const cardStyle = {
    backgroundColor: colors.cardBg,
    border: `1px solid ${colors.cardBorder}`,
    borderRadius: '12px',
    padding: '20px',
    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
  }

  const tooltipStyle = {
    backgroundColor: colors.cardBg,
    border: `1px solid ${colors.cardBorder}`,
    borderRadius: '8px',
  }

  const statCards = [
    { 
      title: 'Total Orders', 
      value: animatedStats.total.toLocaleString(), 
      change: orders.stats.growthRate, 
      icon: FiShoppingCart, 
      color: '#3b82f6',
      gradient: 'linear-gradient(135deg, #3b82f6 0%, #60a5fa 100%)',
    },
    { 
      title: 'Completed', 
      value: animatedStats.completed.toLocaleString(), 
      change: 8.2, 
      icon: FiCheck, 
      color: '#10b981',
      gradient: 'linear-gradient(135deg, #10b981 0%, #34d399 100%)',
    },
    { 
      title: 'Pending', 
      value: animatedStats.pending.toLocaleString(), 
      change: -5.4, 
      icon: FiClock, 
      color: '#f59e0b',
      gradient: 'linear-gradient(135deg, #f59e0b 0%, #fbbf24 100%)',
      isNegativeGood: true,
    },
    { 
      title: 'Total Revenue', 
      value: `$${animatedStats.revenue.toLocaleString()}`, 
      change: 15.8, 
      icon: FiDollarSign, 
      color: '#8b5cf6',
      gradient: 'linear-gradient(135deg, #8b5cf6 0%, #a78bfa 100%)',
    },
  ]

  const Modal = ({ title, onClose, children }) => (
    <div 
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: 'rgba(0, 0, 0, 0.6)',
        backdropFilter: 'blur(4px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 1000,
        animation: 'fadeIn 0.2s ease-out',
      }}
      onClick={onClose}
    >
      <div 
        style={{
          backgroundColor: colors.cardBg,
          borderRadius: '16px',
          padding: '28px',
          width: '100%',
          maxWidth: '520px',
          border: `1px solid ${colors.cardBorder}`,
          boxShadow: '0 20px 60px rgba(0, 0, 0, 0.3)',
          animation: 'slideUp 0.3s ease-out',
          maxHeight: '90vh',
          overflowY: 'auto',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
          <h3 style={{ color: colors.text, fontSize: '20px', fontWeight: 600, margin: 0 }}>{title}</h3>
          <button 
            onClick={onClose}
            style={{ background: 'none', border: 'none', color: colors.muted, cursor: 'pointer', padding: '4px' }}
          >
            <FiX size={20} />
          </button>
        </div>
        {children}
      </div>
    </div>
  )

  const inputStyle = {
    width: '100%',
    padding: '12px 14px',
    backgroundColor: colors.inputBg,
    border: `1px solid ${colors.inputBorder}`,
    borderRadius: '10px',
    color: colors.text,
    fontSize: '14px',
    outline: 'none',
    transition: 'border-color 0.2s, box-shadow 0.2s',
    boxSizing: 'border-box',
  }

  return (
    <div style={containerStyle}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px' }}>
          {statCards.map((stat, i) => {
            const Icon = stat.icon
            const isPositive = stat.isNegativeGood ? stat.change < 0 : stat.change >= 0
            return (
              <div 
                key={i} 
                style={{
                  ...cardStyle,
                  opacity: isLoaded ? 1 : 0,
                  transform: isLoaded ? 'translateY(0)' : 'translateY(20px)',
                  transitionDelay: `${i * 100}ms`,
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
                  <div style={{ 
                    width: '48px', 
                    height: '48px', 
                    borderRadius: '12px', 
                    background: stat.gradient,
                    display: 'flex', 
                    alignItems: 'center', 
                    justifyContent: 'center',
                    boxShadow: `0 4px 14px ${stat.color}40`,
                  }}>
                    <Icon size={24} color="#fff" />
                  </div>
                  <div style={{ 
                    display: 'flex', 
                    alignItems: 'center', 
                    gap: '4px', 
                    padding: '4px 10px', 
                    borderRadius: '20px', 
                    backgroundColor: isPositive ? 'rgba(16,185,129,0.15)' : 'rgba(239,68,68,0.15)', 
                    color: isPositive ? '#10b981' : '#ef4444', 
                    fontSize: '12px', 
                    fontWeight: 600,
                  }}>
                    {isPositive ? <FiTrendingUp size={12} /> : <FiTrendingDown size={12} />}
                    {Math.abs(stat.change)}%
                  </div>
                </div>
                <div style={{ color: colors.muted, fontSize: '13px', marginBottom: '4px' }}>{stat.title}</div>
                <div style={{ color: colors.text, fontSize: '28px', fontWeight: 700, letterSpacing: '-0.5px' }}>{stat.value}</div>
              </div>
            )
          })}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '24px' }}>
          <div style={{
            ...cardStyle,
            opacity: isLoaded ? 1 : 0,
            transform: isLoaded ? 'translateY(0)' : 'translateY(20px)',
            transitionDelay: '400ms',
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <div>
                <div style={{ color: colors.text, fontSize: '16px', fontWeight: 600 }}>Revenue & Orders</div>
                <div style={{ color: colors.muted, fontSize: '13px', marginTop: '4px' }}>Monthly performance</div>
              </div>
              <div style={{ display: 'flex', gap: '16px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <div style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: '#8b5cf6' }} />
                  <span style={{ color: colors.muted, fontSize: '12px' }}>Revenue</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <div style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: '#10b981' }} />
                  <span style={{ color: colors.muted, fontSize: '12px' }}>Orders</span>
                </div>
              </div>
            </div>
            <div style={{ height: '260px' }}>
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={orders.analytics.revenueByMonth}>
                  <defs>
                    <linearGradient id="colorOrderRevenue" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0}/>
                    </linearGradient>
                    <linearGradient id="colorOrderCount" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: colors.dim, fontSize: 11 }} />
                  <YAxis yAxisId="left" axisLine={false} tickLine={false} tick={{ fill: colors.dim, fontSize: 11 }} tickFormatter={(v) => `$${v/1000}k`} />
                  <YAxis yAxisId="right" orientation="right" axisLine={false} tickLine={false} tick={{ fill: colors.dim, fontSize: 11 }} />
                  <Tooltip contentStyle={tooltipStyle} labelStyle={{ color: colors.text }} />
                  <Area yAxisId="left" type="monotone" dataKey="revenue" stroke="#8b5cf6" strokeWidth={2} fill="url(#colorOrderRevenue)" />
                  <Area yAxisId="right" type="monotone" dataKey="orders" stroke="#10b981" strokeWidth={2} fill="url(#colorOrderCount)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div style={{
            ...cardStyle,
            opacity: isLoaded ? 1 : 0,
            transform: isLoaded ? 'translateY(0)' : 'translateY(20px)',
            transitionDelay: '500ms',
          }}>
            <div style={{ color: colors.text, fontSize: '16px', fontWeight: 600, marginBottom: '16px' }}>Orders by Status</div>
            <div style={{ height: '180px' }}>
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie 
                    data={orders.analytics.ordersByStatus} 
                    cx="50%" 
                    cy="50%" 
                    innerRadius={50} 
                    outerRadius={75} 
                    paddingAngle={3} 
                    dataKey="value"
                  >
                    {orders.analytics.ordersByStatus.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={tooltipStyle} formatter={(value) => [value.toLocaleString(), 'Orders']} />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px', marginTop: '8px' }}>
              {orders.analytics.ordersByStatus.map((item) => (
                <div key={item.name} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: item.color }} />
                  <span style={{ color: colors.muted, fontSize: '12px' }}>{item.name}</span>
                  <span style={{ color: colors.text, fontSize: '12px', fontWeight: 600, marginLeft: 'auto' }}>{item.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
          <div style={{
            ...cardStyle,
            opacity: isLoaded ? 1 : 0,
            transform: isLoaded ? 'translateY(0)' : 'translateY(20px)',
            transitionDelay: '600ms',
          }}>
            <div style={{ color: colors.text, fontSize: '16px', fontWeight: 600, marginBottom: '20px' }}>Top Products</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {orders.analytics.topProducts.map((product, i) => (
                <div key={product.name}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                      <span style={{ 
                        width: '28px', 
                        height: '28px', 
                        borderRadius: '8px', 
                        backgroundColor: i === 0 ? '#fbbf24' : i === 1 ? '#9ca3af' : '#cd7c32',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: '#fff',
                        fontSize: '12px',
                        fontWeight: 700,
                      }}>{i + 1}</span>
                      <span style={{ color: colors.text, fontSize: '14px', fontWeight: 500 }}>{product.name}</span>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <div style={{ color: colors.text, fontSize: '14px', fontWeight: 600 }}>${product.revenue.toLocaleString()}</div>
                      <div style={{ color: colors.dim, fontSize: '11px' }}>{product.orders} orders</div>
                    </div>
                  </div>
                  <div style={{ height: '6px', backgroundColor: isLight ? '#e5e7eb' : '#27272a', borderRadius: '3px', overflow: 'hidden' }}>
                    <div 
                      style={{ 
                        height: '100%', 
                        width: `${product.percentage}%`, 
                        background: i === 0 ? 'linear-gradient(90deg, #8b5cf6, #a78bfa)' : i === 1 ? 'linear-gradient(90deg, #3b82f6, #60a5fa)' : 'linear-gradient(90deg, #10b981, #34d399)',
                        borderRadius: '3px',
                        transition: 'width 1s ease-out',
                      }} 
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div style={{
            ...cardStyle,
            opacity: isLoaded ? 1 : 0,
            transform: isLoaded ? 'translateY(0)' : 'translateY(20px)',
            transitionDelay: '700ms',
          }}>
            <div style={{ color: colors.text, fontSize: '16px', fontWeight: 600, marginBottom: '20px' }}>Payment Methods</div>
            <div style={{ height: '200px' }}>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={orders.analytics.paymentMethods} layout="vertical" barSize={20}>
                  <XAxis type="number" axisLine={false} tickLine={false} tick={{ fill: colors.dim, fontSize: 11 }} />
                  <YAxis type="category" dataKey="method" axisLine={false} tickLine={false} tick={{ fill: colors.muted, fontSize: 12 }} width={100} />
                  <Tooltip contentStyle={tooltipStyle} labelStyle={{ color: colors.text }} formatter={(v) => [v, 'Orders']} />
                  <Bar dataKey="count" radius={[0, 6, 6, 0]} fill="#3b82f6" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        <div style={{
          ...cardStyle,
          padding: 0,
          opacity: isLoaded ? 1 : 0,
          transform: isLoaded ? 'translateY(0)' : 'translateY(20px)',
          transitionDelay: '800ms',
        }}>
          <div style={{ padding: '20px', borderBottom: `1px solid ${colors.cardBorder}` }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h2 style={{ color: colors.text, fontSize: '18px', fontWeight: 600, margin: 0 }}>All Orders</h2>
              <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                <div style={{ position: 'relative' }}>
                  <FiSearch style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: colors.dim }} size={16} />
                  <input
                    type="text"
                    placeholder="Search orders..."
                    value={searchQuery}
                    onChange={(e) => { setSearchQuery(e.target.value); setCurrentPage(1) }}
                    style={{
                      padding: '10px 12px 10px 38px',
                      backgroundColor: colors.inputBg,
                      border: `1px solid ${colors.inputBorder}`,
                      borderRadius: '10px',
                      color: colors.text,
                      fontSize: '14px',
                      width: '220px',
                      outline: 'none',
                      transition: 'border-color 0.2s, box-shadow 0.2s',
                    }}
                    onFocus={(e) => {
                      e.target.style.borderColor = '#3b82f6'
                      e.target.style.boxShadow = '0 0 0 3px rgba(59, 130, 246, 0.15)'
                    }}
                    onBlur={(e) => {
                      e.target.style.borderColor = colors.inputBorder
                      e.target.style.boxShadow = 'none'
                    }}
                  />
                </div>
                
                <select
                  value={statusFilter}
                  onChange={(e) => { setStatusFilter(e.target.value); setCurrentPage(1) }}
                  style={{
                    padding: '10px 32px 10px 12px',
                    backgroundColor: colors.inputBg,
                    border: `1px solid ${colors.inputBorder}`,
                    borderRadius: '10px',
                    color: colors.text,
                    fontSize: '14px',
                    outline: 'none',
                    cursor: 'pointer',
                    appearance: 'none',
                    backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='${isLight ? '%236b7280' : '%23a1a1aa'}' stroke-width='2'%3E%3Cpolyline points='6 9 12 15 18 9'%3E%3C/polyline%3E%3C/svg%3E")`,
                    backgroundRepeat: 'no-repeat',
                    backgroundPosition: 'right 10px center',
                  }}
                >
                  <option value="all">All Status</option>
                  <option value="completed">Completed</option>
                  <option value="pending">Pending</option>
                  <option value="processing">Processing</option>
                  <option value="cancelled">Cancelled</option>
                </select>

                <select
                  value={paymentFilter}
                  onChange={(e) => { setPaymentFilter(e.target.value); setCurrentPage(1) }}
                  style={{
                    padding: '10px 32px 10px 12px',
                    backgroundColor: colors.inputBg,
                    border: `1px solid ${colors.inputBorder}`,
                    borderRadius: '10px',
                    color: colors.text,
                    fontSize: '14px',
                    outline: 'none',
                    cursor: 'pointer',
                    appearance: 'none',
                    backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='${isLight ? '%236b7280' : '%23a1a1aa'}' stroke-width='2'%3E%3Cpolyline points='6 9 12 15 18 9'%3E%3C/polyline%3E%3C/svg%3E")`,
                    backgroundRepeat: 'no-repeat',
                    backgroundPosition: 'right 10px center',
                  }}
                >
                  <option value="all">All Payments</option>
                  <option value="Credit Card">Credit Card</option>
                  <option value="PayPal">PayPal</option>
                  <option value="Bank Transfer">Bank Transfer</option>
                </select>

                <button 
                  onClick={() => setShowAddModal(true)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    padding: '10px 18px',
                    background: 'linear-gradient(135deg, #3b82f6 0%, #6366f1 100%)',
                    border: 'none',
                    borderRadius: '10px',
                    color: '#ffffff',
                    fontSize: '14px',
                    fontWeight: 600,
                    cursor: 'pointer',
                    boxShadow: '0 4px 14px rgba(59, 130, 246, 0.4)',
                    transition: 'transform 0.2s, box-shadow 0.2s',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'translateY(-2px)'
                    e.currentTarget.style.boxShadow = '0 6px 20px rgba(59, 130, 246, 0.5)'
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'translateY(0)'
                    e.currentTarget.style.boxShadow = '0 4px 14px rgba(59, 130, 246, 0.4)'
                  }}
                >
                  <FiPlus size={18} /> Add Order
                </button>
              </div>
            </div>
          </div>

          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ borderBottom: `1px solid ${colors.cardBorder}` }}>
                  {['Order ID', 'Customer', 'Product', 'Amount', 'Status', 'Date', 'Payment', 'Actions'].map((h) => (
                    <th key={h} style={{ textAlign: 'left', padding: '14px 16px', color: colors.muted, fontSize: '13px', fontWeight: 600 }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {paginatedOrders.map((order, index) => {
                  const sc = statusColors[order.status] || statusColors.pending
                  const StatusIcon = sc.icon
                  return (
                    <tr 
                      key={order.id} 
                      style={{ 
                        borderBottom: `1px solid ${colors.cardBorder}`,
                        transition: 'background-color 0.2s',
                      }}
                      onMouseEnter={(e) => e.currentTarget.style.backgroundColor = colors.hover}
                      onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
                    >
                      <td style={{ padding: '14px 16px', color: '#3b82f6', fontWeight: 600, fontSize: '14px' }}>{order.id}</td>
                      <td style={{ padding: '14px 16px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                          <img 
                            src={order.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(order.customer)}&background=random&size=40`} 
                            alt={order.customer}
                            style={{ width: '36px', height: '36px', borderRadius: '10px', objectFit: 'cover' }}
                          />
                          <div>
                            <div style={{ color: colors.text, fontSize: '14px', fontWeight: 500 }}>{order.customer}</div>
                            <div style={{ color: colors.dim, fontSize: '12px' }}>{order.email}</div>
                          </div>
                        </div>
                      </td>
                      <td style={{ padding: '14px 16px', color: colors.muted, fontSize: '14px' }}>{order.product}</td>
                      <td style={{ padding: '14px 16px', color: colors.text, fontWeight: 600, fontSize: '14px' }}>${order.amount.toLocaleString()}</td>
                      <td style={{ padding: '14px 16px' }}>
                        <span style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '6px',
                          padding: '6px 12px',
                          borderRadius: '8px',
                          backgroundColor: sc.bg,
                          color: sc.text,
                          fontSize: '12px',
                          fontWeight: 600,
                          textTransform: 'capitalize',
                        }}>
                          <StatusIcon size={12} />
                          {order.status}
                        </span>
                      </td>
                      <td style={{ padding: '14px 16px', color: colors.muted, fontSize: '14px' }}>{order.date}</td>
                      <td style={{ padding: '14px 16px' }}>
                        <span style={{ 
                          display: 'inline-flex', 
                          alignItems: 'center', 
                          gap: '6px',
                          color: colors.muted, 
                          fontSize: '14px' 
                        }}>
                          <FiCreditCard size={14} />
                          {order.payment}
                        </span>
                      </td>
                      <td style={{ padding: '14px 16px', position: 'relative' }}>
                        <button
                          onClick={(e) => {
                            e.stopPropagation()
                            setActiveMenu(activeMenu === order.id ? null : order.id)
                          }}
                          style={{
                            background: 'none',
                            border: 'none',
                            color: colors.muted,
                            cursor: 'pointer',
                            padding: '6px',
                            borderRadius: '6px',
                            transition: 'all 0.2s',
                          }}
                          onMouseEnter={(e) => e.currentTarget.style.backgroundColor = colors.hover}
                          onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
                        >
                          <FiMoreVertical size={16} />
                        </button>
                        {activeMenu === order.id && (
                          <div 
                            style={{
                              position: 'absolute',
                              right: '16px',
                              top: '48px',
                              backgroundColor: colors.cardBg,
                              border: `1px solid ${colors.cardBorder}`,
                              borderRadius: '10px',
                              boxShadow: '0 10px 40px rgba(0,0,0,0.2)',
                              zIndex: 100,
                              minWidth: '160px',
                              overflow: 'hidden',
                              animation: 'fadeIn 0.15s ease-out',
                            }}
                            onClick={(e) => e.stopPropagation()}
                          >
                            <button 
                              onClick={() => { setShowViewModal(order); setActiveMenu(null) }}
                              style={{ width: '100%', display: 'flex', alignItems: 'center', gap: '10px', padding: '12px 14px', border: 'none', backgroundColor: 'transparent', color: colors.text, fontSize: '13px', cursor: 'pointer', textAlign: 'left', transition: 'background-color 0.15s' }}
                              onMouseEnter={(e) => e.currentTarget.style.backgroundColor = colors.hover}
                              onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
                            >
                              <FiEye size={14} /> View Details
                            </button>
                            <button 
                              onClick={() => { setShowEditModal(order); setActiveMenu(null) }}
                              style={{ width: '100%', display: 'flex', alignItems: 'center', gap: '10px', padding: '12px 14px', border: 'none', backgroundColor: 'transparent', color: colors.text, fontSize: '13px', cursor: 'pointer', textAlign: 'left', transition: 'background-color 0.15s' }}
                              onMouseEnter={(e) => e.currentTarget.style.backgroundColor = colors.hover}
                              onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
                            >
                              <FiEdit2 size={14} /> Edit Order
                            </button>
                            <div style={{ height: '1px', backgroundColor: colors.cardBorder, margin: '4px 0' }} />
                            <div style={{ padding: '8px 14px', color: colors.dim, fontSize: '11px', fontWeight: 600, textTransform: 'uppercase' }}>Change Status</div>
                            {['pending', 'processing', 'completed', 'cancelled'].map((status) => (
                              <button 
                                key={status}
                                onClick={() => handleStatusChange(order.id, status)}
                                style={{ 
                                  width: '100%', 
                                  display: 'flex', 
                                  alignItems: 'center', 
                                  gap: '10px', 
                                  padding: '10px 14px', 
                                  border: 'none', 
                                  backgroundColor: order.status === status ? statusColors[status].bg : 'transparent', 
                                  color: order.status === status ? statusColors[status].text : colors.muted, 
                                  fontSize: '13px', 
                                  cursor: 'pointer', 
                                  textAlign: 'left',
                                  textTransform: 'capitalize',
                                  transition: 'background-color 0.15s',
                                }}
                                onMouseEnter={(e) => e.currentTarget.style.backgroundColor = statusColors[status].bg}
                                onMouseLeave={(e) => e.currentTarget.style.backgroundColor = order.status === status ? statusColors[status].bg : 'transparent'}
                              >
                                {React.createElement(statusColors[status].icon, { size: 14 })}
                                {status}
                              </button>
                            ))}
                            <div style={{ height: '1px', backgroundColor: colors.cardBorder, margin: '4px 0' }} />
                            <button 
                              onClick={() => handleDelete(order.id)} 
                              style={{ width: '100%', display: 'flex', alignItems: 'center', gap: '10px', padding: '12px 14px', border: 'none', backgroundColor: 'transparent', color: '#ef4444', fontSize: '13px', cursor: 'pointer', textAlign: 'left', transition: 'background-color 0.15s' }}
                              onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'rgba(239, 68, 68, 0.1)'}
                              onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
                            >
                              <FiTrash2 size={14} /> Delete Order
                            </button>
                          </div>
                        )}
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>

          {totalPages > 1 && (
            <div style={{ 
              padding: '16px 20px', 
              borderTop: `1px solid ${colors.cardBorder}`,
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}>
              <div style={{ color: colors.muted, fontSize: '13px' }}>
                Showing {((currentPage - 1) * itemsPerPage) + 1} to {Math.min(currentPage * itemsPerPage, filteredOrders.length)} of {filteredOrders.length} orders
              </div>
              <div style={{ display: 'flex', gap: '8px' }}>
                <button
                  onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                  disabled={currentPage === 1}
                  style={{
                    padding: '8px 12px',
                    backgroundColor: colors.inputBg,
                    border: `1px solid ${colors.inputBorder}`,
                    borderRadius: '8px',
                    color: currentPage === 1 ? colors.dim : colors.text,
                    cursor: currentPage === 1 ? 'not-allowed' : 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '4px',
                    fontSize: '13px',
                    opacity: currentPage === 1 ? 0.5 : 1,
                  }}
                >
                  <FiChevronLeft size={16} /> Previous
                </button>
                <div style={{ display: 'flex', gap: '4px' }}>
                  {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                    let pageNum
                    if (totalPages <= 5) {
                      pageNum = i + 1
                    } else if (currentPage <= 3) {
                      pageNum = i + 1
                    } else if (currentPage >= totalPages - 2) {
                      pageNum = totalPages - 4 + i
                    } else {
                      pageNum = currentPage - 2 + i
                    }
                    return (
                      <button
                        key={pageNum}
                        onClick={() => setCurrentPage(pageNum)}
                        style={{
                          width: '36px',
                          height: '36px',
                          backgroundColor: currentPage === pageNum ? '#3b82f6' : colors.inputBg,
                          border: `1px solid ${currentPage === pageNum ? '#3b82f6' : colors.inputBorder}`,
                          borderRadius: '8px',
                          color: currentPage === pageNum ? '#fff' : colors.text,
                          cursor: 'pointer',
                          fontSize: '13px',
                          fontWeight: currentPage === pageNum ? 600 : 400,
                        }}
                      >
                        {pageNum}
                      </button>
                    )
                  })}
                </div>
                <button
                  onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                  disabled={currentPage === totalPages}
                  style={{
                    padding: '8px 12px',
                    backgroundColor: colors.inputBg,
                    border: `1px solid ${colors.inputBorder}`,
                    borderRadius: '8px',
                    color: currentPage === totalPages ? colors.dim : colors.text,
                    cursor: currentPage === totalPages ? 'not-allowed' : 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '4px',
                    fontSize: '13px',
                    opacity: currentPage === totalPages ? 0.5 : 1,
                  }}
                >
                  Next <FiChevronRight size={16} />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {showAddModal && (
        <Modal title="Add New Order" onClose={() => setShowAddModal(false)}>
          <form onSubmit={handleAddOrder} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div>
              <label style={{ display: 'block', color: colors.muted, fontSize: '13px', marginBottom: '6px', fontWeight: 500 }}>Customer Name</label>
              <input name="customer" type="text" required placeholder="John Doe" style={inputStyle} />
            </div>
            <div>
              <label style={{ display: 'block', color: colors.muted, fontSize: '13px', marginBottom: '6px', fontWeight: 500 }}>Email</label>
              <input name="email" type="email" required placeholder="john@example.com" style={inputStyle} />
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
              <div>
                <label style={{ display: 'block', color: colors.muted, fontSize: '13px', marginBottom: '6px', fontWeight: 500 }}>Product</label>
                <select name="product" style={{ ...inputStyle, cursor: 'pointer' }}>
                  <option value="Basic Plan">Basic Plan - $199</option>
                  <option value="Premium Plan">Premium Plan - $599</option>
                  <option value="Enterprise Plan">Enterprise Plan - $1299</option>
                </select>
              </div>
              <div>
                <label style={{ display: 'block', color: colors.muted, fontSize: '13px', marginBottom: '6px', fontWeight: 500 }}>Amount ($)</label>
                <input name="amount" type="number" required placeholder="199" min="0" step="0.01" style={inputStyle} />
              </div>
            </div>
            <div>
              <label style={{ display: 'block', color: colors.muted, fontSize: '13px', marginBottom: '6px', fontWeight: 500 }}>Payment Method</label>
              <select name="payment" style={{ ...inputStyle, cursor: 'pointer' }}>
                <option value="Credit Card">Credit Card</option>
                <option value="PayPal">PayPal</option>
                <option value="Bank Transfer">Bank Transfer</option>
              </select>
            </div>
            <div style={{ display: 'flex', gap: '12px', marginTop: '8px' }}>
              <button type="button" onClick={() => setShowAddModal(false)} style={{
                flex: 1, padding: '12px', backgroundColor: colors.inputBg, border: `1px solid ${colors.inputBorder}`,
                borderRadius: '10px', color: colors.text, fontSize: '14px', fontWeight: 600, cursor: 'pointer',
              }}>Cancel</button>
              <button type="submit" style={{
                flex: 1, padding: '12px', background: 'linear-gradient(135deg, #3b82f6 0%, #6366f1 100%)',
                border: 'none', borderRadius: '10px', color: '#ffffff', fontSize: '14px', fontWeight: 600, cursor: 'pointer',
                boxShadow: '0 4px 14px rgba(59, 130, 246, 0.4)',
              }}>Add Order</button>
            </div>
          </form>
        </Modal>
      )}

      {showViewModal && (
        <Modal title="Order Details" onClose={() => setShowViewModal(null)}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px', padding: '16px', backgroundColor: colors.inputBg, borderRadius: '12px' }}>
              <img 
                src={showViewModal.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(showViewModal.customer)}&background=random&size=60`}
                alt={showViewModal.customer}
                style={{ width: '60px', height: '60px', borderRadius: '12px', objectFit: 'cover' }}
              />
              <div>
                <div style={{ color: colors.text, fontSize: '18px', fontWeight: 600 }}>{showViewModal.customer}</div>
                <div style={{ color: colors.muted, fontSize: '14px' }}>{showViewModal.email}</div>
              </div>
            </div>
            
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
              <div style={{ padding: '16px', backgroundColor: colors.inputBg, borderRadius: '12px' }}>
                <div style={{ color: colors.dim, fontSize: '12px', marginBottom: '4px' }}>Order ID</div>
                <div style={{ color: '#3b82f6', fontSize: '16px', fontWeight: 600 }}>{showViewModal.id}</div>
              </div>
              <div style={{ padding: '16px', backgroundColor: colors.inputBg, borderRadius: '12px' }}>
                <div style={{ color: colors.dim, fontSize: '12px', marginBottom: '4px' }}>Date</div>
                <div style={{ color: colors.text, fontSize: '16px', fontWeight: 500 }}>{showViewModal.date}</div>
              </div>
              <div style={{ padding: '16px', backgroundColor: colors.inputBg, borderRadius: '12px' }}>
                <div style={{ color: colors.dim, fontSize: '12px', marginBottom: '4px' }}>Product</div>
                <div style={{ color: colors.text, fontSize: '16px', fontWeight: 500 }}>{showViewModal.product}</div>
              </div>
              <div style={{ padding: '16px', backgroundColor: colors.inputBg, borderRadius: '12px' }}>
                <div style={{ color: colors.dim, fontSize: '12px', marginBottom: '4px' }}>Amount</div>
                <div style={{ color: '#10b981', fontSize: '20px', fontWeight: 700 }}>${showViewModal.amount.toLocaleString()}</div>
              </div>
              <div style={{ padding: '16px', backgroundColor: colors.inputBg, borderRadius: '12px' }}>
                <div style={{ color: colors.dim, fontSize: '12px', marginBottom: '4px' }}>Payment</div>
                <div style={{ color: colors.text, fontSize: '16px', fontWeight: 500, display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <FiCreditCard size={16} /> {showViewModal.payment}
                </div>
              </div>
              <div style={{ padding: '16px', backgroundColor: colors.inputBg, borderRadius: '12px' }}>
                <div style={{ color: colors.dim, fontSize: '12px', marginBottom: '4px' }}>Status</div>
                <span style={{
                  display: 'inline-flex', alignItems: 'center', gap: '6px', padding: '6px 12px', borderRadius: '8px',
                  backgroundColor: statusColors[showViewModal.status].bg, color: statusColors[showViewModal.status].text,
                  fontSize: '14px', fontWeight: 600, textTransform: 'capitalize',
                }}>
                  {React.createElement(statusColors[showViewModal.status].icon, { size: 14 })}
                  {showViewModal.status}
                </span>
              </div>
            </div>
            
            <button onClick={() => setShowViewModal(null)} style={{
              padding: '12px', backgroundColor: colors.inputBg, border: `1px solid ${colors.inputBorder}`,
              borderRadius: '10px', color: colors.text, fontSize: '14px', fontWeight: 600, cursor: 'pointer',
            }}>Close</button>
          </div>
        </Modal>
      )}

      {showEditModal && (
        <Modal title="Edit Order" onClose={() => setShowEditModal(null)}>
          <form onSubmit={handleEditOrder} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div>
              <label style={{ display: 'block', color: colors.muted, fontSize: '13px', marginBottom: '6px', fontWeight: 500 }}>Customer Name</label>
              <input name="customer" type="text" required defaultValue={showEditModal.customer} style={inputStyle} />
            </div>
            <div>
              <label style={{ display: 'block', color: colors.muted, fontSize: '13px', marginBottom: '6px', fontWeight: 500 }}>Email</label>
              <input name="email" type="email" required defaultValue={showEditModal.email} style={inputStyle} />
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
              <div>
                <label style={{ display: 'block', color: colors.muted, fontSize: '13px', marginBottom: '6px', fontWeight: 500 }}>Product</label>
                <select name="product" defaultValue={showEditModal.product} style={{ ...inputStyle, cursor: 'pointer' }}>
                  <option value="Basic Plan">Basic Plan</option>
                  <option value="Premium Plan">Premium Plan</option>
                  <option value="Enterprise Plan">Enterprise Plan</option>
                </select>
              </div>
              <div>
                <label style={{ display: 'block', color: colors.muted, fontSize: '13px', marginBottom: '6px', fontWeight: 500 }}>Amount ($)</label>
                <input name="amount" type="number" required defaultValue={showEditModal.amount} min="0" step="0.01" style={inputStyle} />
              </div>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
              <div>
                <label style={{ display: 'block', color: colors.muted, fontSize: '13px', marginBottom: '6px', fontWeight: 500 }}>Payment Method</label>
                <select name="payment" defaultValue={showEditModal.payment} style={{ ...inputStyle, cursor: 'pointer' }}>
                  <option value="Credit Card">Credit Card</option>
                  <option value="PayPal">PayPal</option>
                  <option value="Bank Transfer">Bank Transfer</option>
                </select>
              </div>
              <div>
                <label style={{ display: 'block', color: colors.muted, fontSize: '13px', marginBottom: '6px', fontWeight: 500 }}>Status</label>
                <select name="status" defaultValue={showEditModal.status} style={{ ...inputStyle, cursor: 'pointer' }}>
                  <option value="pending">Pending</option>
                  <option value="processing">Processing</option>
                  <option value="completed">Completed</option>
                  <option value="cancelled">Cancelled</option>
                </select>
              </div>
            </div>
            <div style={{ display: 'flex', gap: '12px', marginTop: '8px' }}>
              <button type="button" onClick={() => setShowEditModal(null)} style={{
                flex: 1, padding: '12px', backgroundColor: colors.inputBg, border: `1px solid ${colors.inputBorder}`,
                borderRadius: '10px', color: colors.text, fontSize: '14px', fontWeight: 600, cursor: 'pointer',
              }}>Cancel</button>
              <button type="submit" style={{
                flex: 1, padding: '12px', background: 'linear-gradient(135deg, #3b82f6 0%, #6366f1 100%)',
                border: 'none', borderRadius: '10px', color: '#ffffff', fontSize: '14px', fontWeight: 600, cursor: 'pointer',
                boxShadow: '0 4px 14px rgba(59, 130, 246, 0.4)',
              }}>Save Changes</button>
            </div>
          </form>
        </Modal>
      )}

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes slideUp {
          from { opacity: 0; transform: translateY(20px) scale(0.95); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }
      `}</style>
    </div>
  )
}

export default Orders
