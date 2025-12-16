import React, { useState, useEffect } from 'react'
import { useSelector } from 'react-redux'
import { 
  LineChart, Line, AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell, 
  XAxis, YAxis, Tooltip, ResponsiveContainer, RadialBarChart, RadialBar
} from 'recharts'
import { 
  FiTrendingUp, FiTrendingDown, FiDollarSign, FiUsers, FiShoppingCart, FiActivity,
  FiEye, FiMousePointer, FiClock, FiGlobe, FiMonitor, FiSmartphone, FiTablet,
  FiArrowUpRight, FiCalendar, FiRefreshCw
} from 'react-icons/fi'

const Analytics = () => {
  const theme = useSelector(state => state.theme.mode)
  const revenue = useSelector(state => state.revenue)
  const impressions = useSelector(state => state.impressions)
  const customers = useSelector(state => state.customers)
  const orders = useSelector(state => state.orders)
  
  const [selectedPeriod, setSelectedPeriod] = useState('7d')
  const [animatedStats, setAnimatedStats] = useState({ revenue: 0, users: 0, orders: 0, impressions: 0 })
  const [isLoaded, setIsLoaded] = useState(false)
  const [realtimeVisitors, setRealtimeVisitors] = useState(234)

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
        revenue: Math.floor(revenue.monthly * easeOut),
        users: Math.floor(12847 * easeOut),
        orders: Math.floor(orders.stats.total * easeOut),
        impressions: Math.floor(impressions.total * easeOut),
      })
      
      if (step >= steps) clearInterval(timer)
    }, interval)
    
    return () => clearInterval(timer)
  }, [revenue.monthly, orders.stats.total, impressions.total])

  useEffect(() => {
    const interval = setInterval(() => {
      setRealtimeVisitors(prev => Math.max(100, prev + Math.floor(Math.random() * 21) - 10))
    }, 3000)
    return () => clearInterval(interval)
  }, [])
  
  const colors = {
    cardBg: isLight ? '#ffffff' : '#18181b',
    cardBorder: isLight ? '#e5e7eb' : '#27272a',
    text: isLight ? '#111827' : '#ffffff',
    muted: isLight ? '#6b7280' : '#a1a1aa',
    dim: isLight ? '#9ca3af' : '#71717a',
    inputBg: isLight ? '#f3f4f6' : '#27272a',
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
      title: 'Total Revenue', 
      value: `$${animatedStats.revenue.toLocaleString()}`, 
      change: 12.5, 
      icon: FiDollarSign, 
      color: '#10b981',
      gradient: 'linear-gradient(135deg, #10b981 0%, #34d399 100%)',
    },
    { 
      title: 'Total Users', 
      value: animatedStats.users.toLocaleString(), 
      change: 8.2, 
      icon: FiUsers, 
      color: '#8b5cf6',
      gradient: 'linear-gradient(135deg, #8b5cf6 0%, #a78bfa 100%)',
    },
    { 
      title: 'Total Orders', 
      value: animatedStats.orders.toLocaleString(), 
      change: 15.4, 
      icon: FiShoppingCart, 
      color: '#3b82f6',
      gradient: 'linear-gradient(135deg, #3b82f6 0%, #60a5fa 100%)',
    },
    { 
      title: 'Impressions', 
      value: animatedStats.impressions.toLocaleString(), 
      change: 22.8, 
      icon: FiEye, 
      color: '#f59e0b',
      gradient: 'linear-gradient(135deg, #f59e0b 0%, #fbbf24 100%)',
    },
  ]

  const trafficData = [
    { date: 'Jan 1', visitors: 4200, pageViews: 12600, sessions: 5800 },
    { date: 'Jan 2', visitors: 5100, pageViews: 15300, sessions: 6900 },
    { date: 'Jan 3', visitors: 4800, pageViews: 14400, sessions: 6200 },
    { date: 'Jan 4', visitors: 6200, pageViews: 18600, sessions: 8100 },
    { date: 'Jan 5', visitors: 7500, pageViews: 22500, sessions: 9800 },
    { date: 'Jan 6', visitors: 5800, pageViews: 17400, sessions: 7400 },
    { date: 'Jan 7', visitors: 6900, pageViews: 20700, sessions: 8900 },
  ]

  const userActivityData = [
    { hour: '00:00', users: 120 },
    { hour: '03:00', users: 80 },
    { hour: '06:00', users: 150 },
    { hour: '09:00', users: 420 },
    { hour: '12:00', users: 680 },
    { hour: '15:00', users: 590 },
    { hour: '18:00', users: 720 },
    { hour: '21:00', users: 480 },
  ]

  const deviceData = [
    { name: 'Desktop', value: 58, color: '#3b82f6', icon: FiMonitor },
    { name: 'Mobile', value: 32, color: '#10b981', icon: FiSmartphone },
    { name: 'Tablet', value: 10, color: '#f59e0b', icon: FiTablet },
  ]

  const trafficSources = [
    { source: 'Direct', visitors: 4523, percentage: 35.2, change: 12.5 },
    { source: 'Organic Search', visitors: 3847, percentage: 29.9, change: 8.3 },
    { source: 'Social Media', visitors: 2156, percentage: 16.8, change: -4.2 },
    { source: 'Referral', visitors: 1432, percentage: 11.1, change: 15.7 },
    { source: 'Email', visitors: 894, percentage: 7.0, change: 6.1 },
  ]

  const countries = [
    { code: 'US', name: 'United States', flag: '🇺🇸', users: 43987, revenue: 109967, conversion: 3.2, trend: 5.0 },
    { code: 'UK', name: 'United Kingdom', flag: '🇬🇧', users: 32648, revenue: 81620, conversion: 3.7, trend: 8.2 },
    { code: 'DE', name: 'Germany', flag: '🇩🇪', users: 26563, revenue: 66407, conversion: 4.2, trend: 7.4 },
    { code: 'FR', name: 'France', flag: '🇫🇷', users: 21514, revenue: 53785, conversion: 4.7, trend: -2.6 },
    { code: 'CA', name: 'Canada', flag: '🇨🇦', users: 18932, revenue: 47330, conversion: 3.9, trend: 9.8 },
    { code: 'AU', name: 'Australia', flag: '🇦🇺', users: 15678, revenue: 39195, conversion: 4.1, trend: 4.3 },
  ]

  const topPages = [
    { page: '/dashboard', views: 12543, unique: 8921, avgTime: '4:32', bounce: 24.5 },
    { page: '/products', views: 9876, unique: 7234, avgTime: '3:45', bounce: 31.2 },
    { page: '/pricing', views: 7654, unique: 5432, avgTime: '2:58', bounce: 42.8 },
    { page: '/about', views: 5432, unique: 4321, avgTime: '1:45', bounce: 55.3 },
    { page: '/contact', views: 3210, unique: 2876, avgTime: '2:12', bounce: 38.7 },
  ]

  const conversionFunnel = [
    { stage: 'Visitors', value: 12847, percentage: 100 },
    { stage: 'Product Views', value: 8234, percentage: 64.1 },
    { stage: 'Add to Cart', value: 3456, percentage: 26.9 },
    { stage: 'Checkout', value: 1876, percentage: 14.6 },
    { stage: 'Purchase', value: 1247, percentage: 9.7 },
  ]

  const performanceMetrics = [
    { name: 'Page Load Time', value: 2.4, unit: 's', target: 3, status: 'good' },
    { name: 'Time to First Byte', value: 0.8, unit: 's', target: 1, status: 'good' },
    { name: 'First Contentful Paint', value: 1.2, unit: 's', target: 1.5, status: 'good' },
    { name: 'Bounce Rate', value: 34.5, unit: '%', target: 40, status: 'good' },
  ]

  const periods = [
    { label: '24h', value: '24h' },
    { label: '7d', value: '7d' },
    { label: '30d', value: '30d' },
    { label: '90d', value: '90d' },
  ]

  return (
    <div style={containerStyle}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <h1 style={{ color: colors.text, fontSize: '24px', fontWeight: 700, margin: 0 }}>Analytics</h1>
            <p style={{ color: colors.muted, fontSize: '14px', margin: '4px 0 0' }}>Track your website performance and user behavior</p>
          </div>
          <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
            <div style={{ display: 'flex', borderRadius: '10px', overflow: 'hidden', border: `1px solid ${colors.cardBorder}` }}>
              {periods.map((period) => (
                <button
                  key={period.value}
                  onClick={() => setSelectedPeriod(period.value)}
                  style={{
                    padding: '8px 16px',
                    backgroundColor: selectedPeriod === period.value ? '#3b82f6' : colors.inputBg,
                    color: selectedPeriod === period.value ? '#fff' : colors.muted,
                    border: 'none',
                    cursor: 'pointer',
                    fontSize: '13px',
                    fontWeight: 500,
                    transition: 'all 0.2s',
                  }}
                >
                  {period.label}
                </button>
              ))}
            </div>
            <button style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              padding: '10px 16px',
              backgroundColor: colors.inputBg,
              border: `1px solid ${colors.cardBorder}`,
              borderRadius: '10px',
              color: colors.text,
              fontSize: '14px',
              cursor: 'pointer',
            }}>
              <FiCalendar size={16} /> Custom Range
            </button>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr) 1.2fr', gap: '16px' }}>
          {statCards.map((stat, i) => {
            const Icon = stat.icon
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
                    backgroundColor: stat.change >= 0 ? 'rgba(16,185,129,0.15)' : 'rgba(239,68,68,0.15)', 
                    color: stat.change >= 0 ? '#10b981' : '#ef4444', 
                    fontSize: '12px', 
                    fontWeight: 600,
                  }}>
                    {stat.change >= 0 ? <FiTrendingUp size={12} /> : <FiTrendingDown size={12} />}
                    {Math.abs(stat.change)}%
                  </div>
                </div>
                <div style={{ color: colors.muted, fontSize: '13px', marginBottom: '4px' }}>{stat.title}</div>
                <div style={{ color: colors.text, fontSize: '28px', fontWeight: 700, letterSpacing: '-0.5px' }}>{stat.value}</div>
              </div>
            )
          })}
          
          <div style={{ 
            ...cardStyle, 
            background: 'linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%)', 
            border: 'none',
            position: 'relative',
            overflow: 'hidden',
            opacity: isLoaded ? 1 : 0,
            transform: isLoaded ? 'translateY(0)' : 'translateY(20px)',
            transitionDelay: '400ms',
          }}>
            <div style={{ position: 'absolute', top: '-30px', right: '-30px', width: '120px', height: '120px', borderRadius: '50%', background: 'rgba(255,255,255,0.1)' }} />
            <div style={{ position: 'absolute', bottom: '-20px', left: '-20px', width: '80px', height: '80px', borderRadius: '50%', background: 'rgba(255,255,255,0.05)' }} />
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
              <span style={{ color: 'rgba(255,255,255,0.8)', fontSize: '14px' }}>Live Visitors</span>
              <div style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: '#34d399', animation: 'pulse 2s infinite' }} />
            </div>
            <div style={{ color: '#fff', fontSize: '42px', fontWeight: 700 }}>{realtimeVisitors}</div>
            <div style={{ color: 'rgba(255,255,255,0.7)', fontSize: '13px', marginTop: '4px' }}>Currently on your site</div>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '24px' }}>
          <div style={{
            ...cardStyle,
            opacity: isLoaded ? 1 : 0,
            transform: isLoaded ? 'translateY(0)' : 'translateY(20px)',
            transitionDelay: '500ms',
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <div>
                <div style={{ color: colors.text, fontSize: '16px', fontWeight: 600 }}>Traffic Overview</div>
                <div style={{ color: colors.muted, fontSize: '13px', marginTop: '4px' }}>Visitors, page views, and sessions</div>
              </div>
              <div style={{ display: 'flex', gap: '16px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <div style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: '#3b82f6' }} />
                  <span style={{ color: colors.muted, fontSize: '12px' }}>Visitors</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <div style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: '#10b981' }} />
                  <span style={{ color: colors.muted, fontSize: '12px' }}>Page Views</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <div style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: '#f59e0b' }} />
                  <span style={{ color: colors.muted, fontSize: '12px' }}>Sessions</span>
                </div>
              </div>
            </div>
            <div style={{ height: '280px' }}>
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={trafficData}>
                  <defs>
                    <linearGradient id="colorVisitors" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                    </linearGradient>
                    <linearGradient id="colorPageViews" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                    </linearGradient>
                    <linearGradient id="colorSessions" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#f59e0b" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{ fill: colors.dim, fontSize: 11 }} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fill: colors.dim, fontSize: 11 }} />
                  <Tooltip contentStyle={tooltipStyle} labelStyle={{ color: colors.text }} />
                  <Area type="monotone" dataKey="pageViews" stroke="#10b981" strokeWidth={2} fill="url(#colorPageViews)" />
                  <Area type="monotone" dataKey="sessions" stroke="#f59e0b" strokeWidth={2} fill="url(#colorSessions)" />
                  <Area type="monotone" dataKey="visitors" stroke="#3b82f6" strokeWidth={2} fill="url(#colorVisitors)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div style={{
            ...cardStyle,
            opacity: isLoaded ? 1 : 0,
            transform: isLoaded ? 'translateY(0)' : 'translateY(20px)',
            transitionDelay: '600ms',
          }}>
            <div style={{ color: colors.text, fontSize: '16px', fontWeight: 600, marginBottom: '20px' }}>Device Breakdown</div>
            <div style={{ height: '180px' }}>
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie 
                    data={deviceData} 
                    cx="50%" 
                    cy="50%" 
                    innerRadius={55} 
                    outerRadius={80} 
                    paddingAngle={3} 
                    dataKey="value"
                  >
                    {deviceData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={tooltipStyle} formatter={(value) => [`${value}%`, 'Share']} />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginTop: '16px' }}>
              {deviceData.map((device) => {
                const Icon = device.icon
                return (
                  <div key={device.name} style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <div style={{ 
                      width: '36px', 
                      height: '36px', 
                      borderRadius: '10px', 
                      backgroundColor: `${device.color}20`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}>
                      <Icon size={18} color={device.color} />
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                        <span style={{ color: colors.text, fontSize: '14px', fontWeight: 500 }}>{device.name}</span>
                        <span style={{ color: colors.text, fontSize: '14px', fontWeight: 600 }}>{device.value}%</span>
                      </div>
                      <div style={{ height: '4px', backgroundColor: isLight ? '#e5e7eb' : '#27272a', borderRadius: '2px', marginTop: '6px', overflow: 'hidden' }}>
                        <div style={{ height: '100%', width: `${device.value}%`, backgroundColor: device.color, borderRadius: '2px' }} />
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
          <div style={{
            ...cardStyle,
            opacity: isLoaded ? 1 : 0,
            transform: isLoaded ? 'translateY(0)' : 'translateY(20px)',
            transitionDelay: '700ms',
          }}>
            <div style={{ color: colors.text, fontSize: '16px', fontWeight: 600, marginBottom: '20px' }}>Traffic Sources</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {trafficSources.map((source, i) => (
                <div key={source.source}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                      <span style={{ color: colors.text, fontSize: '14px', fontWeight: 500 }}>{source.source}</span>
                      <span style={{ 
                        display: 'flex', 
                        alignItems: 'center', 
                        gap: '4px',
                        color: source.change >= 0 ? '#10b981' : '#ef4444', 
                        fontSize: '12px', 
                        fontWeight: 500 
                      }}>
                        {source.change >= 0 ? <FiTrendingUp size={12} /> : <FiTrendingDown size={12} />}
                        {Math.abs(source.change)}%
                      </span>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <span style={{ color: colors.text, fontSize: '14px', fontWeight: 600 }}>{source.visitors.toLocaleString()}</span>
                      <span style={{ color: colors.dim, fontSize: '12px', marginLeft: '8px' }}>({source.percentage}%)</span>
                    </div>
                  </div>
                  <div style={{ height: '6px', backgroundColor: isLight ? '#e5e7eb' : '#27272a', borderRadius: '3px', overflow: 'hidden' }}>
                    <div 
                      style={{ 
                        height: '100%', 
                        width: `${source.percentage}%`, 
                        background: `linear-gradient(90deg, ${['#3b82f6', '#10b981', '#8b5cf6', '#f59e0b', '#ef4444'][i]}, ${['#60a5fa', '#34d399', '#a78bfa', '#fbbf24', '#f87171'][i]})`,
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
            transitionDelay: '800ms',
          }}>
            <div style={{ color: colors.text, fontSize: '16px', fontWeight: 600, marginBottom: '20px' }}>User Activity by Hour</div>
            <div style={{ height: '220px' }}>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={userActivityData} barSize={24}>
                  <XAxis dataKey="hour" axisLine={false} tickLine={false} tick={{ fill: colors.dim, fontSize: 10 }} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fill: colors.dim, fontSize: 11 }} />
                  <Tooltip contentStyle={tooltipStyle} labelStyle={{ color: colors.text }} />
                  <Bar dataKey="users" radius={[6, 6, 0, 0]} fill="#3b82f6" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        <div style={{
          ...cardStyle,
          opacity: isLoaded ? 1 : 0,
          transform: isLoaded ? 'translateY(0)' : 'translateY(20px)',
          transitionDelay: '900ms',
        }}>
          <div style={{ color: colors.text, fontSize: '16px', fontWeight: 600, marginBottom: '20px' }}>Conversion Funnel</div>
          <div style={{ display: 'flex', gap: '16px', alignItems: 'flex-end' }}>
            {conversionFunnel.map((step, i) => (
              <div key={step.stage} style={{ flex: 1, textAlign: 'center' }}>
                <div style={{ 
                  height: `${step.percentage * 2}px`, 
                  minHeight: '40px',
                  background: `linear-gradient(180deg, ${['#3b82f6', '#8b5cf6', '#10b981', '#f59e0b', '#ef4444'][i]} 0%, ${['#60a5fa', '#a78bfa', '#34d399', '#fbbf24', '#f87171'][i]} 100%)`,
                  borderRadius: '8px 8px 0 0',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  transition: 'height 1s ease-out',
                }}>
                  <span style={{ color: '#fff', fontSize: '14px', fontWeight: 700 }}>{step.value.toLocaleString()}</span>
                </div>
                <div style={{ marginTop: '12px' }}>
                  <div style={{ color: colors.text, fontSize: '13px', fontWeight: 500 }}>{step.stage}</div>
                  <div style={{ color: colors.dim, fontSize: '12px', marginTop: '2px' }}>{step.percentage}%</div>
                </div>
                {i < conversionFunnel.length - 1 && (
                  <div style={{ 
                    position: 'absolute', 
                    color: colors.dim, 
                    fontSize: '11px',
                    marginTop: '4px',
                  }}>
                    →
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: '24px' }}>
          <div style={{
            ...cardStyle,
            padding: 0,
            opacity: isLoaded ? 1 : 0,
            transform: isLoaded ? 'translateY(0)' : 'translateY(20px)',
            transitionDelay: '1000ms',
          }}>
            <div style={{ padding: '20px', borderBottom: `1px solid ${colors.cardBorder}` }}>
              <div style={{ color: colors.text, fontSize: '16px', fontWeight: 600 }}>Top Countries</div>
            </div>
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                  <tr style={{ borderBottom: `1px solid ${colors.cardBorder}` }}>
                    {['Country', 'Users', 'Revenue', 'Conv. Rate', 'Trend'].map((h) => (
                      <th key={h} style={{ textAlign: 'left', padding: '12px 16px', color: colors.muted, fontSize: '12px', fontWeight: 600 }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {countries.map((country) => (
                    <tr 
                      key={country.code} 
                      style={{ borderBottom: `1px solid ${colors.cardBorder}`, transition: 'background-color 0.2s' }}
                      onMouseEnter={(e) => e.currentTarget.style.backgroundColor = colors.hover}
                      onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
                    >
                      <td style={{ padding: '14px 16px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                          <span style={{ fontSize: '20px' }}>{country.flag}</span>
                          <span style={{ color: colors.text, fontSize: '14px', fontWeight: 500 }}>{country.name}</span>
                        </div>
                      </td>
                      <td style={{ padding: '14px 16px', color: colors.text, fontSize: '14px', fontWeight: 500 }}>{country.users.toLocaleString()}</td>
                      <td style={{ padding: '14px 16px', color: '#10b981', fontSize: '14px', fontWeight: 600 }}>${country.revenue.toLocaleString()}</td>
                      <td style={{ padding: '14px 16px', color: colors.text, fontSize: '14px' }}>{country.conversion}%</td>
                      <td style={{ padding: '14px 16px' }}>
                        <span style={{ 
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '4px',
                          padding: '4px 8px',
                          borderRadius: '6px',
                          backgroundColor: country.trend >= 0 ? 'rgba(16,185,129,0.15)' : 'rgba(239,68,68,0.15)',
                          color: country.trend >= 0 ? '#10b981' : '#ef4444', 
                          fontSize: '12px', 
                          fontWeight: 600,
                        }}>
                          {country.trend >= 0 ? <FiTrendingUp size={12} /> : <FiTrendingDown size={12} />}
                          {country.trend >= 0 ? '+' : ''}{country.trend}%
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div style={{
            ...cardStyle,
            opacity: isLoaded ? 1 : 0,
            transform: isLoaded ? 'translateY(0)' : 'translateY(20px)',
            transitionDelay: '1100ms',
          }}>
            <div style={{ color: colors.text, fontSize: '16px', fontWeight: 600, marginBottom: '20px' }}>Performance Metrics</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              {performanceMetrics.map((metric) => (
                <div key={metric.name}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                    <span style={{ color: colors.text, fontSize: '14px', fontWeight: 500 }}>{metric.name}</span>
                    <span style={{ color: '#10b981', fontSize: '14px', fontWeight: 600 }}>{metric.value}{metric.unit}</span>
                  </div>
                  <div style={{ height: '8px', backgroundColor: isLight ? '#e5e7eb' : '#27272a', borderRadius: '4px', overflow: 'hidden' }}>
                    <div 
                      style={{ 
                        height: '100%', 
                        width: `${Math.min((metric.value / metric.target) * 100, 100)}%`,
                        backgroundColor: metric.status === 'good' ? '#10b981' : '#f59e0b',
                        borderRadius: '4px',
                        transition: 'width 1s ease-out',
                      }} 
                    />
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '4px' }}>
                    <span style={{ color: colors.dim, fontSize: '11px' }}>Current</span>
                    <span style={{ color: colors.dim, fontSize: '11px' }}>Target: {metric.target}{metric.unit}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div style={{
          ...cardStyle,
          padding: 0,
          opacity: isLoaded ? 1 : 0,
          transform: isLoaded ? 'translateY(0)' : 'translateY(20px)',
          transitionDelay: '1200ms',
        }}>
          <div style={{ padding: '20px', borderBottom: `1px solid ${colors.cardBorder}` }}>
            <div style={{ color: colors.text, fontSize: '16px', fontWeight: 600 }}>Top Pages</div>
          </div>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ borderBottom: `1px solid ${colors.cardBorder}` }}>
                  {['Page', 'Views', 'Unique Visitors', 'Avg. Time', 'Bounce Rate'].map((h) => (
                    <th key={h} style={{ textAlign: 'left', padding: '12px 16px', color: colors.muted, fontSize: '12px', fontWeight: 600 }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {topPages.map((page) => (
                  <tr 
                    key={page.page} 
                    style={{ borderBottom: `1px solid ${colors.cardBorder}`, transition: 'background-color 0.2s' }}
                    onMouseEnter={(e) => e.currentTarget.style.backgroundColor = colors.hover}
                    onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
                  >
                    <td style={{ padding: '14px 16px' }}>
                      <span style={{ color: '#3b82f6', fontSize: '14px', fontWeight: 500 }}>{page.page}</span>
                    </td>
                    <td style={{ padding: '14px 16px', color: colors.text, fontSize: '14px', fontWeight: 500 }}>{page.views.toLocaleString()}</td>
                    <td style={{ padding: '14px 16px', color: colors.muted, fontSize: '14px' }}>{page.unique.toLocaleString()}</td>
                    <td style={{ padding: '14px 16px' }}>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', color: colors.text, fontSize: '14px' }}>
                        <FiClock size={14} color={colors.dim} />
                        {page.avgTime}
                      </span>
                    </td>
                    <td style={{ padding: '14px 16px' }}>
                      <span style={{ 
                        padding: '4px 10px',
                        borderRadius: '6px',
                        backgroundColor: page.bounce < 35 ? 'rgba(16,185,129,0.15)' : page.bounce < 45 ? 'rgba(245,158,11,0.15)' : 'rgba(239,68,68,0.15)',
                        color: page.bounce < 35 ? '#10b981' : page.bounce < 45 ? '#f59e0b' : '#ef4444',
                        fontSize: '12px',
                        fontWeight: 600,
                      }}>
                        {page.bounce}%
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.7; transform: scale(1.1); }
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes slideUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  )
}

export default Analytics
