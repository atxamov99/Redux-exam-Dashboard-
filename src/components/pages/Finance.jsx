import React from 'react'
import { useSelector } from 'react-redux'
import { AreaChart, Area, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts'
import { FiTrendingUp, FiTrendingDown, FiDollarSign, FiCreditCard, FiArrowUpRight, FiArrowDownLeft } from 'react-icons/fi'

const Finance = () => {
  const theme = useSelector(state => state.theme.mode)
  const revenue = useSelector(state => state.revenue)

  const isLight = theme === 'light'
  
  const colors = {
    cardBg: isLight ? '#ffffff' : '#18181b',
    cardBorder: isLight ? '#e5e7eb' : '#27272a',
    text: isLight ? '#111827' : '#ffffff',
    muted: isLight ? '#6b7280' : '#a1a1aa',
    dim: isLight ? '#9ca3af' : '#71717a',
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
  }

  const stats = [
    { title: 'Total Revenue', value: `$${revenue.monthly.toLocaleString()}`, change: 12.5, icon: FiDollarSign, color: '#10b981' },
    { title: 'Total Expenses', value: '$28,450', change: -5.2, icon: FiCreditCard, color: '#ef4444' },
    { title: 'Net Income', value: '$51,225', change: 18.7, icon: FiTrendingUp, color: '#3b82f6' },
    { title: 'Pending', value: '$8,320', change: 3.1, icon: FiArrowUpRight, color: '#f59e0b' },
  ]

  const monthlyData = [
    { month: 'Jan', income: 45000, expenses: 32000 },
    { month: 'Feb', income: 52000, expenses: 28000 },
    { month: 'Mar', income: 48000, expenses: 35000 },
    { month: 'Apr', income: 61000, expenses: 30000 },
    { month: 'May', income: 55000, expenses: 33000 },
    { month: 'Jun', income: 67000, expenses: 29000 },
  ]

  const transactions = [
    { id: 'TXN-001', type: 'income', description: 'Payment from Client A', amount: 2500, date: '2024-07-15', status: 'completed' },
    { id: 'TXN-002', type: 'expense', description: 'Software Subscription', amount: -299, date: '2024-07-14', status: 'completed' },
    { id: 'TXN-003', type: 'income', description: 'Product Sales', amount: 1850, date: '2024-07-14', status: 'completed' },
    { id: 'TXN-004', type: 'expense', description: 'Marketing Campaign', amount: -500, date: '2024-07-13', status: 'pending' },
    { id: 'TXN-005', type: 'income', description: 'Consulting Fee', amount: 3200, date: '2024-07-13', status: 'completed' },
  ]

  const tooltipStyle = {
    backgroundColor: colors.cardBg,
    border: `1px solid ${colors.cardBorder}`,
    borderRadius: '8px',
  }

  return (
    <div style={containerStyle}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px', marginBottom: '24px' }}>
        {stats.map((stat, i) => {
          const Icon = stat.icon
          const positive = stat.change >= 0
          return (
            <div key={i} style={cardStyle}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
                <div style={{ width: '44px', height: '44px', borderRadius: '10px', backgroundColor: stat.color, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Icon size={22} color="#fff" />
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '4px', color: positive ? '#10b981' : '#ef4444', fontSize: '13px', fontWeight: 500 }}>
                  {positive ? <FiTrendingUp size={14} /> : <FiTrendingDown size={14} />}
                  {Math.abs(stat.change)}%
                </div>
              </div>
              <div style={{ color: colors.muted, fontSize: '13px' }}>{stat.title}</div>
              <div style={{ color: colors.text, fontSize: '26px', fontWeight: 700, marginTop: '4px' }}>{stat.value}</div>
            </div>
          )
        })}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '24px', marginBottom: '24px' }}>
        <div style={cardStyle}>
          <div style={{ color: colors.text, fontSize: '16px', fontWeight: 600, marginBottom: '16px' }}>Income vs Expenses</div>
          <div style={{ height: '280px' }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={monthlyData}>
                <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: colors.dim, fontSize: 11 }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: colors.dim, fontSize: 11 }} tickFormatter={(v) => `$${v/1000}k`} />
                <Tooltip contentStyle={tooltipStyle} labelStyle={{ color: colors.text }} />
                <Bar dataKey="income" fill="#10b981" radius={[4, 4, 0, 0]} />
                <Bar dataKey="expenses" fill="#ef4444" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '24px', marginTop: '12px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <div style={{ width: '10px', height: '10px', borderRadius: '2px', backgroundColor: '#10b981' }} />
              <span style={{ color: colors.muted, fontSize: '13px' }}>Income</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <div style={{ width: '10px', height: '10px', borderRadius: '2px', backgroundColor: '#ef4444' }} />
              <span style={{ color: colors.muted, fontSize: '13px' }}>Expenses</span>
            </div>
          </div>
        </div>

        <div style={cardStyle}>
          <div style={{ color: colors.text, fontSize: '16px', fontWeight: 600, marginBottom: '16px' }}>Cash Flow</div>
          <div style={{ height: '280px' }}>
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={revenue.graphData}>
                <defs>
                  <linearGradient id="colorCashFlow" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fill: colors.dim, fontSize: 11 }} />
                <YAxis hide />
                <Tooltip contentStyle={tooltipStyle} labelStyle={{ color: colors.text }} />
                <Area type="monotone" dataKey="yellow" stroke="#3b82f6" strokeWidth={2} fill="url(#colorCashFlow)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div style={cardStyle}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
          <div style={{ color: colors.text, fontSize: '16px', fontWeight: 600 }}>Recent Transactions</div>
          <button style={{ background: 'none', border: 'none', color: '#3b82f6', fontSize: '14px', cursor: 'pointer' }}>View All</button>
        </div>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ borderBottom: `1px solid ${colors.cardBorder}` }}>
              {['Transaction', 'Description', 'Amount', 'Date', 'Status'].map((h) => (
                <th key={h} style={{ textAlign: 'left', padding: '12px 8px', color: colors.muted, fontSize: '13px', fontWeight: 500 }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {transactions.map((tx) => (
              <tr key={tx.id} style={{ borderBottom: `1px solid ${colors.cardBorder}` }}>
                <td style={{ padding: '14px 8px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <div style={{
                      width: '36px',
                      height: '36px',
                      borderRadius: '8px',
                      backgroundColor: tx.type === 'income' ? 'rgba(16, 185, 129, 0.15)' : 'rgba(239, 68, 68, 0.15)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}>
                      {tx.type === 'income' ? <FiArrowDownLeft size={16} color="#10b981" /> : <FiArrowUpRight size={16} color="#ef4444" />}
                    </div>
                    <span style={{ color: colors.text, fontSize: '14px', fontWeight: 500 }}>{tx.id}</span>
                  </div>
                </td>
                <td style={{ padding: '14px 8px', color: colors.muted, fontSize: '14px' }}>{tx.description}</td>
                <td style={{ padding: '14px 8px', color: tx.amount >= 0 ? '#10b981' : '#ef4444', fontSize: '14px', fontWeight: 600 }}>
                  {tx.amount >= 0 ? '+' : ''}${Math.abs(tx.amount).toLocaleString()}
                </td>
                <td style={{ padding: '14px 8px', color: colors.muted, fontSize: '14px' }}>{tx.date}</td>
                <td style={{ padding: '14px 8px' }}>
                  <span style={{
                    padding: '4px 10px',
                    borderRadius: '20px',
                    backgroundColor: tx.status === 'completed' ? 'rgba(16, 185, 129, 0.15)' : 'rgba(245, 158, 11, 0.15)',
                    color: tx.status === 'completed' ? '#10b981' : '#f59e0b',
                    fontSize: '12px',
                    fontWeight: 500,
                    textTransform: 'capitalize',
                  }}>{tx.status}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default Finance
