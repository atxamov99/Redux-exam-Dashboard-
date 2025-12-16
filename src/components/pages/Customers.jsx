import React, { useState, useEffect } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { AreaChart, Area, PieChart, Pie, Cell, LineChart, Line, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts'
import { FiSearch, FiPlus, FiMoreVertical, FiMail, FiPhone, FiMapPin, FiTrendingUp, FiTrendingDown, FiUsers, FiUserPlus, FiUserCheck, FiUserX, FiFilter, FiDownload, FiGrid, FiList, FiStar, FiEdit2, FiTrash2, FiX } from 'react-icons/fi'
import { addCustomer, deleteCustomer, updateCustomer } from '../../store/customersSlice.jsx'

const Customers = () => {
  const dispatch = useDispatch()
  const theme = useSelector(state => state.theme.mode)
  const customers = useSelector(state => state.customers)
  const [searchQuery, setSearchQuery] = useState('')
  const [viewMode, setViewMode] = useState('grid')
  const [selectedStatus, setSelectedStatus] = useState('all')
  const [selectedPlan, setSelectedPlan] = useState('all')
  const [showAddModal, setShowAddModal] = useState(false)
  const [animatedStats, setAnimatedStats] = useState({ total: 0, active: 0, new: 0, churn: 0 })
  const [isLoaded, setIsLoaded] = useState(false)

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
        total: Math.floor(customers.stats.total * easeOut),
        active: Math.floor(customers.stats.active * easeOut),
        new: Math.floor(customers.stats.newThisMonth * easeOut),
        churn: (customers.stats.churnRate * easeOut).toFixed(1),
      })
      
      if (step >= steps) clearInterval(timer)
    }, interval)
    
    return () => clearInterval(timer)
  }, [customers.stats])
  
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
      title: 'Total Customers', 
      value: animatedStats.total.toLocaleString(), 
      change: customers.stats.growthRate, 
      icon: FiUsers, 
      color: '#3b82f6',
      gradient: 'linear-gradient(135deg, #3b82f6 0%, #60a5fa 100%)',
    },
    { 
      title: 'Active Users', 
      value: animatedStats.active.toLocaleString(), 
      change: 8.2, 
      icon: FiUserCheck, 
      color: '#10b981',
      gradient: 'linear-gradient(135deg, #10b981 0%, #34d399 100%)',
    },
    { 
      title: 'New This Month', 
      value: animatedStats.new.toLocaleString(), 
      change: 15.4, 
      icon: FiUserPlus, 
      color: '#8b5cf6',
      gradient: 'linear-gradient(135deg, #8b5cf6 0%, #a78bfa 100%)',
    },
    { 
      title: 'Churn Rate', 
      value: `${animatedStats.churn}%`, 
      change: -0.5, 
      icon: FiUserX, 
      color: '#ef4444',
      gradient: 'linear-gradient(135deg, #ef4444 0%, #f87171 100%)',
      isNegativeGood: true,
    },
  ]

  const filteredCustomers = customers.items.filter(c => {
    const matchesSearch = c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.email.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesStatus = selectedStatus === 'all' || c.status === selectedStatus
    const matchesPlan = selectedPlan === 'all' || c.plan === selectedPlan
    return matchesSearch && matchesStatus && matchesPlan
  })

  const handleAddCustomer = (e) => {
    e.preventDefault()
    const form = e.target
    const newCustomer = {
      name: form.name.value,
      email: form.email.value,
      phone: form.phone.value,
      location: form.location.value,
      status: 'pending',
      plan: form.plan.value,
      avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(form.name.value)}&background=random&size=80`,
    }
    dispatch(addCustomer(newCustomer))
    setShowAddModal(false)
  }

  const handleDeleteCustomer = (id) => {
    if (confirm('Are you sure you want to delete this customer?')) {
      dispatch(deleteCustomer(id))
    }
  }

  const getStatusStyle = (status) => {
    const styles = {
      active: { bg: 'rgba(16, 185, 129, 0.15)', color: '#10b981' },
      inactive: { bg: 'rgba(113, 113, 122, 0.15)', color: '#71717a' },
      pending: { bg: 'rgba(245, 158, 11, 0.15)', color: '#f59e0b' },
    }
    return styles[status] || styles.inactive
  }

  const getPlanStyle = (plan) => {
    const styles = {
      Enterprise: { bg: 'rgba(139, 92, 246, 0.15)', color: '#8b5cf6' },
      Premium: { bg: 'rgba(59, 130, 246, 0.15)', color: '#3b82f6' },
      Basic: { bg: 'rgba(16, 185, 129, 0.15)', color: '#10b981' },
    }
    return styles[plan] || styles.Basic
  }

  return (
    <div style={containerStyle}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(4, 1fr)', 
          gap: '16px',
        }}>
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
                className="stat-card"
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
                <div style={{ color: colors.text, fontSize: '16px', fontWeight: 600 }}>Customer Growth</div>
                <div style={{ color: colors.muted, fontSize: '13px', marginTop: '4px' }}>Monthly acquisition trend</div>
              </div>
              <div style={{ display: 'flex', gap: '16px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <div style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: '#3b82f6' }} />
                  <span style={{ color: colors.muted, fontSize: '12px' }}>Customers</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <div style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: '#10b981' }} />
                  <span style={{ color: colors.muted, fontSize: '12px' }}>Revenue ($K)</span>
                </div>
              </div>
            </div>
            <div style={{ height: '260px' }}>
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={customers.analytics.monthlyGrowth}>
                  <defs>
                    <linearGradient id="colorCustomers" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                    </linearGradient>
                    <linearGradient id="colorCustRevenue" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: colors.dim, fontSize: 11 }} />
                  <YAxis yAxisId="left" axisLine={false} tickLine={false} tick={{ fill: colors.dim, fontSize: 11 }} />
                  <YAxis yAxisId="right" orientation="right" axisLine={false} tickLine={false} tick={{ fill: colors.dim, fontSize: 11 }} tickFormatter={(v) => `$${v/1000}k`} />
                  <Tooltip contentStyle={tooltipStyle} labelStyle={{ color: colors.text }} />
                  <Area yAxisId="left" type="monotone" dataKey="customers" stroke="#3b82f6" strokeWidth={2} fill="url(#colorCustomers)" />
                  <Area yAxisId="right" type="monotone" dataKey="revenue" stroke="#10b981" strokeWidth={2} fill="url(#colorCustRevenue)" />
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
            <div style={{ color: colors.text, fontSize: '16px', fontWeight: 600, marginBottom: '16px' }}>Customer Segments</div>
            <div style={{ height: '180px' }}>
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie 
                    data={customers.analytics.segmentData} 
                    cx="50%" 
                    cy="50%" 
                    innerRadius={50} 
                    outerRadius={75} 
                    paddingAngle={3} 
                    dataKey="value"
                  >
                    {customers.analytics.segmentData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={tooltipStyle} formatter={(value) => [`${value}%`, 'Share']} />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px', marginTop: '8px' }}>
              {customers.analytics.segmentData.map((item) => (
                <div key={item.name} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: item.color }} />
                  <span style={{ color: colors.muted, fontSize: '12px' }}>{item.name}</span>
                  <span style={{ color: colors.text, fontSize: '12px', fontWeight: 600, marginLeft: 'auto' }}>{item.value}%</span>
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
            <div style={{ color: colors.text, fontSize: '16px', fontWeight: 600, marginBottom: '16px' }}>Weekly Activity</div>
            <div style={{ height: '200px' }}>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={customers.analytics.activityData} barSize={24}>
                  <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fill: colors.dim, fontSize: 11 }} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fill: colors.dim, fontSize: 11 }} />
                  <Tooltip contentStyle={tooltipStyle} labelStyle={{ color: colors.text }} />
                  <Bar dataKey="active" fill="#3b82f6" radius={[6, 6, 0, 0]} />
                  <Bar dataKey="new" fill="#10b981" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div style={{
            ...cardStyle,
            opacity: isLoaded ? 1 : 0,
            transform: isLoaded ? 'translateY(0)' : 'translateY(20px)',
            transitionDelay: '700ms',
          }}>
            <div style={{ color: colors.text, fontSize: '16px', fontWeight: 600, marginBottom: '16px' }}>Retention Rate</div>
            <div style={{ height: '200px' }}>
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={customers.analytics.retentionRate}>
                  <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: colors.dim, fontSize: 11 }} />
                  <YAxis domain={[85, 100]} axisLine={false} tickLine={false} tick={{ fill: colors.dim, fontSize: 11 }} tickFormatter={(v) => `${v}%`} />
                  <Tooltip contentStyle={tooltipStyle} labelStyle={{ color: colors.text }} formatter={(v) => [`${v}%`, 'Retention']} />
                  <Line type="monotone" dataKey="rate" stroke="#8b5cf6" strokeWidth={3} dot={{ fill: '#8b5cf6', strokeWidth: 0, r: 4 }} activeDot={{ r: 6, fill: '#8b5cf6' }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        <div style={{
          ...cardStyle,
          opacity: isLoaded ? 1 : 0,
          transform: isLoaded ? 'translateY(0)' : 'translateY(20px)',
          transitionDelay: '800ms',
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
            <div style={{ color: colors.text, fontSize: '16px', fontWeight: 600 }}>Top Regions</div>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {customers.analytics.topRegions.map((region, i) => (
              <div key={region.name} style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                <span style={{ color: colors.dim, fontSize: '13px', width: '20px' }}>{i + 1}</span>
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
                    <span style={{ color: colors.text, fontSize: '14px', fontWeight: 500 }}>{region.name}</span>
                    <span style={{ color: colors.muted, fontSize: '13px' }}>{region.customers.toLocaleString()} customers</span>
                  </div>
                  <div style={{ height: '6px', backgroundColor: isLight ? '#e5e7eb' : '#27272a', borderRadius: '3px', overflow: 'hidden' }}>
                    <div 
                      style={{ 
                        height: '100%', 
                        width: `${region.percentage}%`, 
                        background: 'linear-gradient(90deg, #3b82f6, #8b5cf6)',
                        borderRadius: '3px',
                        transition: 'width 1s ease-out',
                      }} 
                    />
                  </div>
                </div>
                <div style={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: '4px', 
                  color: region.trend >= 0 ? '#10b981' : '#ef4444',
                  fontSize: '12px',
                  fontWeight: 500,
                  minWidth: '60px',
                }}>
                  {region.trend >= 0 ? <FiTrendingUp size={12} /> : <FiTrendingDown size={12} />}
                  {region.trend >= 0 ? '+' : ''}{region.trend}%
                </div>
              </div>
            ))}
          </div>
        </div>

        <div style={{
          ...cardStyle,
          padding: 0,
          opacity: isLoaded ? 1 : 0,
          transform: isLoaded ? 'translateY(0)' : 'translateY(20px)',
          transitionDelay: '900ms',
        }}>
          <div style={{ padding: '20px', borderBottom: `1px solid ${colors.cardBorder}` }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h2 style={{ color: colors.text, fontSize: '18px', fontWeight: 600, margin: 0 }}>All Customers</h2>
              <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                <div style={{ position: 'relative' }}>
                  <FiSearch style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: colors.dim }} size={16} />
                  <input
                    type="text"
                    placeholder="Search customers..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    style={{
                      padding: '10px 12px 10px 38px',
                      backgroundColor: colors.inputBg,
                      border: `1px solid ${colors.inputBorder}`,
                      borderRadius: '10px',
                      color: colors.text,
                      fontSize: '14px',
                      width: '240px',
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
                  value={selectedStatus}
                  onChange={(e) => setSelectedStatus(e.target.value)}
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
                    backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='${isLight ? '%236b7280' : '%23a1a1aa'}' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='6 9 12 15 18 9'%3E%3C/polyline%3E%3C/svg%3E")`,
                    backgroundRepeat: 'no-repeat',
                    backgroundPosition: 'right 10px center',
                  }}
                >
                  <option value="all">All Status</option>
                  <option value="active">Active</option>
                  <option value="inactive">Inactive</option>
                  <option value="pending">Pending</option>
                </select>

                <select
                  value={selectedPlan}
                  onChange={(e) => setSelectedPlan(e.target.value)}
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
                    backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='${isLight ? '%236b7280' : '%23a1a1aa'}' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='6 9 12 15 18 9'%3E%3C/polyline%3E%3C/svg%3E")`,
                    backgroundRepeat: 'no-repeat',
                    backgroundPosition: 'right 10px center',
                  }}
                >
                  <option value="all">All Plans</option>
                  <option value="Enterprise">Enterprise</option>
                  <option value="Premium">Premium</option>
                  <option value="Basic">Basic</option>
                </select>

                <div style={{ display: 'flex', borderRadius: '10px', overflow: 'hidden', border: `1px solid ${colors.inputBorder}` }}>
                  <button
                    onClick={() => setViewMode('grid')}
                    style={{
                      padding: '10px 12px',
                      backgroundColor: viewMode === 'grid' ? '#3b82f6' : colors.inputBg,
                      color: viewMode === 'grid' ? '#fff' : colors.muted,
                      border: 'none',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                    }}
                  >
                    <FiGrid size={16} />
                  </button>
                  <button
                    onClick={() => setViewMode('list')}
                    style={{
                      padding: '10px 12px',
                      backgroundColor: viewMode === 'list' ? '#3b82f6' : colors.inputBg,
                      color: viewMode === 'list' ? '#fff' : colors.muted,
                      border: 'none',
                      borderLeft: `1px solid ${colors.inputBorder}`,
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                    }}
                  >
                    <FiList size={16} />
                  </button>
                </div>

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
                  <FiPlus size={18} /> Add Customer
                </button>
              </div>
            </div>
          </div>

          {viewMode === 'grid' ? (
            <div style={{ padding: '20px', display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px' }}>
              {filteredCustomers.map((customer, index) => {
                const statusStyle = getStatusStyle(customer.status)
                const planStyle = getPlanStyle(customer.plan)
                return (
                  <div 
                    key={customer.id} 
                    style={{
                      backgroundColor: colors.cardBg,
                      border: `1px solid ${colors.cardBorder}`,
                      borderRadius: '14px',
                      padding: '20px',
                      transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                      opacity: isLoaded ? 1 : 0,
                      transform: isLoaded ? 'translateY(0) scale(1)' : 'translateY(20px) scale(0.95)',
                      transitionDelay: `${1000 + index * 50}ms`,
                    }}
                    className="customer-card"
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = 'translateY(-4px)'
                      e.currentTarget.style.boxShadow = isLight 
                        ? '0 10px 40px rgba(0,0,0,0.1)' 
                        : '0 10px 40px rgba(0,0,0,0.4)'
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = 'translateY(0)'
                      e.currentTarget.style.boxShadow = 'none'
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                        <div style={{ position: 'relative' }}>
                          <img 
                            src={customer.avatar} 
                            alt={customer.name}
                            style={{ 
                              width: '52px', 
                              height: '52px', 
                              borderRadius: '14px', 
                              objectFit: 'cover',
                              border: `2px solid ${colors.cardBorder}`,
                            }}
                          />
                          <div style={{
                            position: 'absolute',
                            bottom: '-2px',
                            right: '-2px',
                            width: '14px',
                            height: '14px',
                            borderRadius: '50%',
                            backgroundColor: customer.status === 'active' ? '#10b981' : customer.status === 'pending' ? '#f59e0b' : '#71717a',
                            border: `2px solid ${colors.cardBg}`,
                          }} />
                        </div>
                        <div>
                          <div style={{ color: colors.text, fontSize: '15px', fontWeight: 600 }}>{customer.name}</div>
                          <div style={{ display: 'flex', gap: '6px', marginTop: '4px' }}>
                            <span style={{
                              padding: '2px 8px',
                              borderRadius: '6px',
                              backgroundColor: statusStyle.bg,
                              color: statusStyle.color,
                              fontSize: '11px',
                              fontWeight: 600,
                              textTransform: 'capitalize',
                            }}>{customer.status}</span>
                            <span style={{
                              padding: '2px 8px',
                              borderRadius: '6px',
                              backgroundColor: planStyle.bg,
                              color: planStyle.color,
                              fontSize: '11px',
                              fontWeight: 600,
                            }}>{customer.plan}</span>
                          </div>
                        </div>
                      </div>
                      <button 
                        onClick={() => handleDeleteCustomer(customer.id)}
                        style={{ 
                          background: 'none', 
                          border: 'none', 
                          color: colors.muted, 
                          cursor: 'pointer', 
                          padding: '6px',
                          borderRadius: '6px',
                          transition: 'all 0.2s',
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.backgroundColor = 'rgba(239, 68, 68, 0.15)'
                          e.currentTarget.style.color = '#ef4444'
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.backgroundColor = 'transparent'
                          e.currentTarget.style.color = colors.muted
                        }}
                      >
                        <FiTrash2 size={16} />
                      </button>
                    </div>
                    
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: colors.muted, fontSize: '13px' }}>
                        <FiMail size={14} style={{ flexShrink: 0 }} /> 
                        <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{customer.email}</span>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: colors.muted, fontSize: '13px' }}>
                        <FiPhone size={14} style={{ flexShrink: 0 }} /> {customer.phone}
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: colors.muted, fontSize: '13px' }}>
                        <FiMapPin size={14} style={{ flexShrink: 0 }} /> {customer.location}
                      </div>
                    </div>
                    
                    <div style={{ 
                      display: 'grid', 
                      gridTemplateColumns: 'repeat(3, 1fr)', 
                      gap: '12px',
                      marginTop: '16px', 
                      paddingTop: '16px', 
                      borderTop: `1px solid ${colors.cardBorder}` 
                    }}>
                      <div style={{ textAlign: 'center' }}>
                        <div style={{ color: colors.dim, fontSize: '11px', marginBottom: '4px' }}>Orders</div>
                        <div style={{ color: colors.text, fontSize: '16px', fontWeight: 700 }}>{customer.orders}</div>
                      </div>
                      <div style={{ textAlign: 'center' }}>
                        <div style={{ color: colors.dim, fontSize: '11px', marginBottom: '4px' }}>Spent</div>
                        <div style={{ color: '#10b981', fontSize: '16px', fontWeight: 700 }}>${customer.spent.toLocaleString()}</div>
                      </div>
                      <div style={{ textAlign: 'center' }}>
                        <div style={{ color: colors.dim, fontSize: '11px', marginBottom: '4px' }}>Joined</div>
                        <div style={{ color: colors.text, fontSize: '14px', fontWeight: 600 }}>{customer.joined}</div>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          ) : (
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                  <tr style={{ borderBottom: `1px solid ${colors.cardBorder}` }}>
                    {['Customer', 'Email', 'Phone', 'Status', 'Plan', 'Orders', 'Spent', 'Joined', 'Actions'].map((h) => (
                      <th key={h} style={{ textAlign: 'left', padding: '14px 16px', color: colors.muted, fontSize: '13px', fontWeight: 600 }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {filteredCustomers.map((customer, index) => {
                    const statusStyle = getStatusStyle(customer.status)
                    const planStyle = getPlanStyle(customer.plan)
                    return (
                      <tr 
                        key={customer.id} 
                        style={{ 
                          borderBottom: `1px solid ${colors.cardBorder}`,
                          transition: 'background-color 0.2s',
                          opacity: isLoaded ? 1 : 0,
                          transform: isLoaded ? 'translateX(0)' : 'translateX(-20px)',
                        }}
                        onMouseEnter={(e) => e.currentTarget.style.backgroundColor = colors.hover}
                        onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
                      >
                        <td style={{ padding: '14px 16px' }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                            <img 
                              src={customer.avatar} 
                              alt={customer.name}
                              style={{ width: '40px', height: '40px', borderRadius: '10px', objectFit: 'cover' }}
                            />
                            <span style={{ color: colors.text, fontSize: '14px', fontWeight: 500 }}>{customer.name}</span>
                          </div>
                        </td>
                        <td style={{ padding: '14px 16px', color: colors.muted, fontSize: '14px' }}>{customer.email}</td>
                        <td style={{ padding: '14px 16px', color: colors.muted, fontSize: '14px' }}>{customer.phone}</td>
                        <td style={{ padding: '14px 16px' }}>
                          <span style={{
                            padding: '4px 10px',
                            borderRadius: '6px',
                            backgroundColor: statusStyle.bg,
                            color: statusStyle.color,
                            fontSize: '12px',
                            fontWeight: 600,
                            textTransform: 'capitalize',
                          }}>{customer.status}</span>
                        </td>
                        <td style={{ padding: '14px 16px' }}>
                          <span style={{
                            padding: '4px 10px',
                            borderRadius: '6px',
                            backgroundColor: planStyle.bg,
                            color: planStyle.color,
                            fontSize: '12px',
                            fontWeight: 600,
                          }}>{customer.plan}</span>
                        </td>
                        <td style={{ padding: '14px 16px', color: colors.text, fontSize: '14px', fontWeight: 500 }}>{customer.orders}</td>
                        <td style={{ padding: '14px 16px', color: '#10b981', fontSize: '14px', fontWeight: 600 }}>${customer.spent.toLocaleString()}</td>
                        <td style={{ padding: '14px 16px', color: colors.muted, fontSize: '14px' }}>{customer.joined}</td>
                        <td style={{ padding: '14px 16px' }}>
                          <button 
                            onClick={() => handleDeleteCustomer(customer.id)}
                            style={{ 
                              background: 'none', 
                              border: 'none', 
                              color: colors.muted, 
                              cursor: 'pointer', 
                              padding: '6px',
                              borderRadius: '6px',
                              transition: 'all 0.2s',
                            }}
                            onMouseEnter={(e) => {
                              e.currentTarget.style.backgroundColor = 'rgba(239, 68, 68, 0.15)'
                              e.currentTarget.style.color = '#ef4444'
                            }}
                            onMouseLeave={(e) => {
                              e.currentTarget.style.backgroundColor = 'transparent'
                              e.currentTarget.style.color = colors.muted
                            }}
                          >
                            <FiTrash2 size={16} />
                          </button>
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {showAddModal && (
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
          onClick={() => setShowAddModal(false)}
        >
          <div 
            style={{
              backgroundColor: colors.cardBg,
              borderRadius: '16px',
              padding: '28px',
              width: '100%',
              maxWidth: '480px',
              border: `1px solid ${colors.cardBorder}`,
              boxShadow: '0 20px 60px rgba(0, 0, 0, 0.3)',
              animation: 'slideUp 0.3s ease-out',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
              <h3 style={{ color: colors.text, fontSize: '20px', fontWeight: 600, margin: 0 }}>Add New Customer</h3>
              <button 
                onClick={() => setShowAddModal(false)}
                style={{ 
                  background: 'none', 
                  border: 'none', 
                  color: colors.muted, 
                  cursor: 'pointer',
                  padding: '4px',
                }}
              >
                <FiX size={20} />
              </button>
            </div>
            
            <form onSubmit={handleAddCustomer} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div>
                <label style={{ display: 'block', color: colors.muted, fontSize: '13px', marginBottom: '6px', fontWeight: 500 }}>Full Name</label>
                <input
                  name="name"
                  type="text"
                  required
                  placeholder="John Doe"
                  style={{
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
              
              <div>
                <label style={{ display: 'block', color: colors.muted, fontSize: '13px', marginBottom: '6px', fontWeight: 500 }}>Email</label>
                <input
                  name="email"
                  type="email"
                  required
                  placeholder="john@example.com"
                  style={{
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

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                <div>
                  <label style={{ display: 'block', color: colors.muted, fontSize: '13px', marginBottom: '6px', fontWeight: 500 }}>Phone</label>
                  <input
                    name="phone"
                    type="tel"
                    placeholder="+1 234 567 890"
                    style={{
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
                <div>
                  <label style={{ display: 'block', color: colors.muted, fontSize: '13px', marginBottom: '6px', fontWeight: 500 }}>Plan</label>
                  <select
                    name="plan"
                    style={{
                      width: '100%',
                      padding: '12px 14px',
                      backgroundColor: colors.inputBg,
                      border: `1px solid ${colors.inputBorder}`,
                      borderRadius: '10px',
                      color: colors.text,
                      fontSize: '14px',
                      outline: 'none',
                      cursor: 'pointer',
                      boxSizing: 'border-box',
                    }}
                  >
                    <option value="Basic">Basic</option>
                    <option value="Premium">Premium</option>
                    <option value="Enterprise">Enterprise</option>
                  </select>
                </div>
              </div>

              <div>
                <label style={{ display: 'block', color: colors.muted, fontSize: '13px', marginBottom: '6px', fontWeight: 500 }}>Location</label>
                <input
                  name="location"
                  type="text"
                  placeholder="New York, USA"
                  style={{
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

              <div style={{ display: 'flex', gap: '12px', marginTop: '8px' }}>
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  style={{
                    flex: 1,
                    padding: '12px',
                    backgroundColor: colors.inputBg,
                    border: `1px solid ${colors.inputBorder}`,
                    borderRadius: '10px',
                    color: colors.text,
                    fontSize: '14px',
                    fontWeight: 600,
                    cursor: 'pointer',
                    transition: 'background-color 0.2s',
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.backgroundColor = colors.hover}
                  onMouseLeave={(e) => e.currentTarget.style.backgroundColor = colors.inputBg}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  style={{
                    flex: 1,
                    padding: '12px',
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
                  Add Customer
                </button>
              </div>
            </form>
          </div>
        </div>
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
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.5; }
        }
      `}</style>
    </div>
  )
}

export default Customers
