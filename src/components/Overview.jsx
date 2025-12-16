import React, { useState, useEffect } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, Tooltip, ResponsiveContainer, Area, AreaChart } from 'recharts'
import { FiTrendingUp, FiTrendingDown, FiDollarSign, FiUsers, FiShoppingCart, FiActivity, FiArrowUpRight, FiRefreshCw } from 'react-icons/fi'
import { FaApple, FaGooglePlay } from 'react-icons/fa'
import { refreshGraphData } from '../store/revenueSlice.jsx'

const Overview = () => {
  const dispatch = useDispatch()
  const theme = useSelector(state => state.theme.mode)
  const revenue = useSelector(state => state.revenue)
  const installs = useSelector(state => state.installs)
  const orders = useSelector(state => state.orders)
  const customers = useSelector(state => state.customers)
  const products = useSelector(state => state.products)
  const ageRange = useSelector(state => state.ageRange)

  const [realtimeUsers, setRealtimeUsers] = useState(127)

  useEffect(() => {
    const interval = setInterval(() => {
      setRealtimeUsers(prev => Math.max(50, prev + Math.floor(Math.random() * 11) - 5))
    }, 3000)
    return () => clearInterval(interval)
  }, [])

  const isLight = theme === 'light'
  
  const colors = {
    cardBg: isLight ? '#ffffff' : '#18181b',
    cardBorder: isLight ? '#e5e7eb' : '#27272a',
    text: isLight ? '#111827' : '#ffffff',
    muted: isLight ? '#6b7280' : '#a1a1aa',
    dim: isLight ? '#9ca3af' : '#71717a',
    inputBg: isLight ? '#f3f4f6' : '#27272a',
  }

  const recentOrders = orders.items.slice(0, 5)
  const weeklyData = [
    { day: 'Mon', revenue: 4200 },
    { day: 'Tue', revenue: 5100 },
    { day: 'Wed', revenue: 4800 },
    { day: 'Thu', revenue: 6200 },
    { day: 'Fri', revenue: 7500 },
    { day: 'Sat', revenue: 5800 },
    { day: 'Sun', revenue: 4100 },
  ]
  const topProducts = products.items.filter(p => p.status === 'active').sort((a, b) => b.sales - a.sales).slice(0, 4)

  const cardStyle = {
    backgroundColor: colors.cardBg,
    border: `1px solid ${colors.cardBorder}`,
    borderRadius: '12px',
    padding: '20px',
  }

  const statCards = [
    { title: 'Total Revenue', value: `$${revenue.monthly.toLocaleString()}`, change: revenue.monthlyChange, icon: FiDollarSign, color: '#10b981', sub: 'This month' },
    { title: 'Total Orders', value: orders.stats.total.toLocaleString(), change: 12.5, icon: FiShoppingCart, color: '#8b5cf6', sub: `${orders.stats.pending} pending` },
    { title: 'Total Customers', value: customers.stats.total.toLocaleString(), change: 8.2, icon: FiUsers, color: '#3b82f6', sub: `${customers.stats.active} active` },
    { title: 'Active Products', value: products.stats.activeProducts, change: 3.1, icon: FiActivity, color: '#f59e0b', sub: `${products.stats.totalSales} total sales` },
  ]

  const tooltipStyle = {
    backgroundColor: colors.cardBg,
    border: `1px solid ${colors.cardBorder}`,
    borderRadius: '8px',
  }

  const containerStyle = {
    padding: '24px',
    backgroundColor: isLight ? '#ffffff' : '#111113',
    borderRadius: '16px',
    minHeight: '100%',
    border: isLight ? '1px solid #e5e7eb' : '1px solid #1f1f23',
  }

  return (
    <div style={containerStyle}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '16px' }}>
        {statCards.map((stat, i) => {
          const Icon = stat.icon
          return (
            <div key={i} style={cardStyle}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
                <div style={{ width: '44px', height: '44px', borderRadius: '10px', backgroundColor: stat.color, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Icon size={22} color="#fff" />
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '4px', padding: '4px 8px', borderRadius: '20px', backgroundColor: stat.change >= 0 ? 'rgba(16,185,129,0.15)' : 'rgba(239,68,68,0.15)', color: stat.change >= 0 ? '#10b981' : '#ef4444', fontSize: '12px', fontWeight: 500 }}>
                  {stat.change >= 0 ? <FiTrendingUp size={12} /> : <FiTrendingDown size={12} />}
                  {Math.abs(stat.change)}%
                </div>
              </div>
              <div style={{ color: colors.muted, fontSize: '14px', marginBottom: '4px' }}>{stat.title}</div>
              <div style={{ color: colors.text, fontSize: '24px', fontWeight: 700 }}>{stat.value}</div>
              <div style={{ color: colors.dim, fontSize: '12px', marginTop: '4px' }}>{stat.sub}</div>
            </div>
          )
        })}
        
        <div style={{ ...cardStyle, background: 'linear-gradient(135deg, #3b82f6 0%, #6366f1 100%)', border: 'none', position: 'relative', overflow: 'hidden' }}>
          <div style={{ position: 'absolute', top: '-20px', right: '-20px', width: '100px', height: '100px', borderRadius: '50%', background: 'rgba(255,255,255,0.1)' }} />
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
            <span style={{ color: 'rgba(255,255,255,0.8)', fontSize: '14px' }}>Realtime Users</span>
            <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#34d399', animation: 'pulse 2s infinite' }} />
          </div>
          <div style={{ color: '#fff', fontSize: '36px', fontWeight: 700 }}>{realtimeUsers}</div>
          <div style={{ color: 'rgba(255,255,255,0.7)', fontSize: '13px', marginTop: '4px' }}>Active right now</div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '24px' }}>
        <div style={cardStyle}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
            <div>
              <div style={{ color: colors.text, fontSize: '16px', fontWeight: 600 }}>Revenue Overview</div>
              <div style={{ color: colors.muted, fontSize: '13px', marginTop: '4px' }}>Monthly revenue trend</div>
            </div>
            <button onClick={() => dispatch(refreshGraphData())} style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '8px 16px', backgroundColor: colors.inputBg, border: 'none', borderRadius: '8px', color: colors.muted, cursor: 'pointer', fontSize: '13px' }}>
              <FiRefreshCw size={14} /> Refresh
            </button>
          </div>
          <div style={{ height: '240px' }}>
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={revenue.graphData}>
                <defs>
                  <linearGradient id="colorYellow" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#fde047" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#fde047" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorBlue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fill: colors.dim, fontSize: 11 }} tickFormatter={(v) => v % 5 === 0 ? v : ''} />
                <YAxis hide domain={['dataMin - 500', 'dataMax + 500']} />
                <Tooltip contentStyle={tooltipStyle} labelStyle={{ color: colors.text }} formatter={(value) => [`$${value.toLocaleString()}`, '']} />
                <Area type="monotone" dataKey="white" stroke="#3b82f6" strokeWidth={2} fill="url(#colorBlue)" />
                <Area type="monotone" dataKey="yellow" stroke="#fde047" strokeWidth={2} fill="url(#colorYellow)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '24px', marginTop: '16px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <div style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: '#fde047' }} />
              <span style={{ color: colors.muted, fontSize: '13px' }}>Revenue</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <div style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: '#3b82f6' }} />
              <span style={{ color: colors.muted, fontSize: '13px' }}>Projections</span>
            </div>
          </div>
        </div>

        <div style={cardStyle}>
          <div style={{ color: colors.text, fontSize: '16px', fontWeight: 600, marginBottom: '16px' }}>Weekly Performance</div>
          <div style={{ height: '240px' }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={weeklyData}>
                <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fill: colors.dim, fontSize: 11 }} />
                <YAxis hide />
                <Tooltip contentStyle={tooltipStyle} labelStyle={{ color: colors.text }} />
                <Bar dataKey="revenue" fill="#3b82f6" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '24px' }}>
        <div style={cardStyle}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
            <span style={{ color: colors.text, fontSize: '16px', fontWeight: 600 }}>App Installs</span>
            <span style={{ color: '#10b981', fontSize: '13px', fontWeight: 500 }}>+{installs.weekly} this week</span>
          </div>
          <div style={{ display: 'flex', gap: '12px', marginBottom: '16px' }}>
            <div style={{ flex: 1, display: 'flex', alignItems: 'center', gap: '10px', padding: '12px', backgroundColor: colors.inputBg, borderRadius: '10px' }}>
              <FaApple size={22} color={colors.muted} />
              <div>
                <div style={{ color: colors.text, fontWeight: 600 }}>{installs.apple.toLocaleString()}</div>
                <div style={{ color: colors.dim, fontSize: '12px' }}>iOS</div>
              </div>
            </div>
            <div style={{ flex: 1, display: 'flex', alignItems: 'center', gap: '10px', padding: '12px', backgroundColor: colors.inputBg, borderRadius: '10px' }}>
              <FaGooglePlay size={20} color="#f59e0b" />
              <div>
                <div style={{ color: colors.text, fontWeight: 600 }}>{installs.android.toLocaleString()}</div>
                <div style={{ color: colors.dim, fontSize: '12px' }}>Android</div>
              </div>
            </div>
          </div>
          <div style={{ height: '120px' }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={installs.barData} barSize={20}>
                <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fill: colors.dim, fontSize: 10 }} />
                <Tooltip contentStyle={tooltipStyle} />
                <Bar dataKey="value" radius={[6, 6, 0, 0]}>
                  {installs.barData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.highlight ? '#f59e0b' : (isLight ? '#d1d5db' : '#3f3f46')} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div style={cardStyle}>
          <div style={{ color: colors.text, fontSize: '16px', fontWeight: 600, marginBottom: '16px' }}>User Demographics</div>
          <div style={{ height: '180px' }}>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={ageRange.data} cx="50%" cy="50%" innerRadius={50} outerRadius={75} paddingAngle={3} dataKey="value">
                  {ageRange.data.map((entry, index) => <Cell key={`cell-${index}`} fill={entry.color} />)}
                </Pie>
                <Tooltip contentStyle={tooltipStyle} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px', marginTop: '12px' }}>
            {ageRange.data.map((item) => (
              <div key={item.name} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: item.color }} />
                <span style={{ color: colors.muted, fontSize: '12px' }}>{item.name}</span>
                <span style={{ color: colors.text, fontSize: '12px', fontWeight: 500, marginLeft: 'auto' }}>{item.value}%</span>
              </div>
            ))}
          </div>
        </div>

        <div style={cardStyle}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
            <span style={{ color: colors.text, fontSize: '16px', fontWeight: 600 }}>Top Products</span>
            <button style={{ background: 'none', border: 'none', color: '#3b82f6', fontSize: '13px', cursor: 'pointer' }}>View all</button>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {topProducts.map((product, index) => (
              <div key={product.id} style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <span style={{ color: colors.dim, fontSize: '13px', width: '16px' }}>{index + 1}</span>
                <img src={product.image} alt={product.name} style={{ width: '40px', height: '40px', borderRadius: '8px', objectFit: 'cover' }} />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ color: colors.text, fontSize: '14px', fontWeight: 500, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{product.name}</div>
                  <div style={{ color: colors.dim, fontSize: '12px' }}>${product.price}</div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ color: '#10b981', fontSize: '14px', fontWeight: 600 }}>{product.sales}</div>
                  <div style={{ color: colors.dim, fontSize: '11px' }}>sales</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div style={cardStyle}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <span style={{ color: colors.text, fontSize: '16px', fontWeight: 600 }}>Recent Orders</span>
          <button style={{ display: 'flex', alignItems: 'center', gap: '4px', background: 'none', border: 'none', color: '#3b82f6', fontSize: '13px', cursor: 'pointer' }}>
            View all <FiArrowUpRight size={14} />
          </button>
        </div>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ borderBottom: `1px solid ${colors.cardBorder}` }}>
                {['Order ID', 'Customer', 'Product', 'Amount', 'Status', 'Date'].map((h) => (
                  <th key={h} style={{ textAlign: 'left', padding: '12px 8px', color: colors.muted, fontSize: '13px', fontWeight: 500 }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {recentOrders.map((order) => {
                const statusColors = {
                  completed: { bg: 'rgba(16,185,129,0.15)', text: '#10b981' },
                  pending: { bg: 'rgba(245,158,11,0.15)', text: '#f59e0b' },
                  processing: { bg: 'rgba(59,130,246,0.15)', text: '#3b82f6' },
                  cancelled: { bg: 'rgba(239,68,68,0.15)', text: '#ef4444' },
                }
                const sc = statusColors[order.status] || statusColors.pending
                return (
                  <tr key={order.id} style={{ borderBottom: `1px solid ${colors.cardBorder}` }}>
                    <td style={{ padding: '14px 8px', color: colors.text, fontWeight: 500, fontSize: '14px' }}>{order.id}</td>
                    <td style={{ padding: '14px 8px', color: colors.muted, fontSize: '14px' }}>{order.customer}</td>
                    <td style={{ padding: '14px 8px', color: colors.muted, fontSize: '14px' }}>{order.product}</td>
                    <td style={{ padding: '14px 8px', color: colors.text, fontWeight: 500, fontSize: '14px' }}>${order.amount}</td>
                    <td style={{ padding: '14px 8px' }}>
                      <span style={{ padding: '4px 10px', borderRadius: '20px', backgroundColor: sc.bg, color: sc.text, fontSize: '12px', fontWeight: 500, textTransform: 'capitalize' }}>{order.status}</span>
                    </td>
                    <td style={{ padding: '14px 8px', color: colors.dim, fontSize: '14px' }}>{order.date}</td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>
      
      <style>{`@keyframes pulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.5; } }`}</style>
      </div>
    </div>
  )
}

export default Overview
