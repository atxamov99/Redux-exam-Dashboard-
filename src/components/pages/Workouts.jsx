import React, { useState, useEffect } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { BarChart, Bar, LineChart, Line, AreaChart, Area, PieChart, Pie, Cell, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts'
import { 
  FiActivity, FiTrendingUp, FiTrendingDown, FiClock, FiTarget, FiPlus, FiX,
  FiZap, FiCalendar, FiAward, FiEdit2, FiTrash2, FiMoreVertical, FiFilter,
  FiChevronLeft, FiChevronRight
} from 'react-icons/fi'
import { addActivity, deleteActivity, updateActivity } from '../../store/workoutsSlice.jsx'

const Workouts = () => {
  const dispatch = useDispatch()
  const theme = useSelector(state => state.theme.mode)
  const workouts = useSelector(state => state.workouts)
  
  const [showAddModal, setShowAddModal] = useState(false)
  const [showEditModal, setShowEditModal] = useState(null)
  const [selectedType, setSelectedType] = useState('all')
  const [activeMenu, setActiveMenu] = useState(null)
  const [currentPage, setCurrentPage] = useState(1)
  const [animatedStats, setAnimatedStats] = useState({ total: 0, calories: 0, distance: 0, streak: 0 })
  const [isLoaded, setIsLoaded] = useState(false)
  const itemsPerPage = 6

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
        total: Math.floor(workouts.stats.totalWorkouts * easeOut),
        calories: Math.floor(workouts.stats.totalCalories * easeOut),
        distance: (workouts.stats.totalDistance * easeOut).toFixed(1),
        streak: Math.floor(workouts.stats.streak * easeOut),
      })
      
      if (step >= steps) clearInterval(timer)
    }, interval)
    
    return () => clearInterval(timer)
  }, [workouts.stats])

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
      title: 'Total Activities', 
      value: animatedStats.total, 
      change: 12.5, 
      icon: FiActivity, 
      color: '#3b82f6',
      gradient: 'linear-gradient(135deg, #3b82f6 0%, #60a5fa 100%)',
      sub: `${workouts.stats.thisWeek} this week`,
    },
    { 
      title: 'Calories Burned', 
      value: `${animatedStats.calories.toLocaleString()}`, 
      suffix: 'kcal',
      change: 8.3, 
      icon: FiZap, 
      color: '#ef4444',
      gradient: 'linear-gradient(135deg, #ef4444 0%, #f87171 100%)',
      sub: 'Total burned',
    },
    { 
      title: 'Distance', 
      value: animatedStats.distance, 
      suffix: 'km',
      change: 15.2, 
      icon: FiTrendingUp, 
      color: '#10b981',
      gradient: 'linear-gradient(135deg, #10b981 0%, #34d399 100%)',
      sub: 'Total distance',
    },
    { 
      title: 'Current Streak', 
      value: animatedStats.streak, 
      suffix: 'days',
      change: 0, 
      icon: FiAward, 
      color: '#f59e0b',
      gradient: 'linear-gradient(135deg, #f59e0b 0%, #fbbf24 100%)',
      sub: `Best: ${workouts.stats.longestStreak} days`,
      noChange: true,
    },
  ]

  const filteredActivities = workouts.activities.filter(a => 
    selectedType === 'all' || a.type.toLowerCase() === selectedType.toLowerCase()
  )

  const totalPages = Math.ceil(filteredActivities.length / itemsPerPage)
  const paginatedActivities = filteredActivities.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage)

  const handleAddActivity = (e) => {
    e.preventDefault()
    const form = e.target
    const activityType = workouts.activityTypes.find(t => t.name === form.type.value)
    dispatch(addActivity({
      type: form.type.value,
      duration: parseInt(form.duration.value),
      calories: parseInt(form.calories.value),
      distance: parseFloat(form.distance.value) || 0,
      icon: activityType?.icon || '🏃',
      color: activityType?.color || '#3b82f6',
    }))
    setShowAddModal(false)
  }

  const handleEditActivity = (e) => {
    e.preventDefault()
    const form = e.target
    const activityType = workouts.activityTypes.find(t => t.name === form.type.value)
    dispatch(updateActivity({
      id: showEditModal.id,
      updates: {
        type: form.type.value,
        duration: parseInt(form.duration.value),
        calories: parseInt(form.calories.value),
        distance: parseFloat(form.distance.value) || 0,
        icon: activityType?.icon || showEditModal.icon,
        color: activityType?.color || showEditModal.color,
      }
    }))
    setShowEditModal(null)
  }

  const handleDeleteActivity = (id) => {
    if (confirm('Are you sure you want to delete this activity?')) {
      dispatch(deleteActivity(id))
    }
    setActiveMenu(null)
  }

  const inputStyle = {
    width: '100%',
    padding: '12px 14px',
    backgroundColor: colors.inputBg,
    border: `1px solid ${colors.inputBorder}`,
    borderRadius: '10px',
    color: colors.text,
    fontSize: '14px',
    outline: 'none',
    boxSizing: 'border-box',
  }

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
          maxWidth: '480px',
          border: `1px solid ${colors.cardBorder}`,
          boxShadow: '0 20px 60px rgba(0, 0, 0, 0.3)',
          animation: 'slideUp 0.3s ease-out',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
          <h3 style={{ color: colors.text, fontSize: '20px', fontWeight: 600, margin: 0 }}>{title}</h3>
          <button onClick={onClose} style={{ background: 'none', border: 'none', color: colors.muted, cursor: 'pointer', padding: '4px' }}>
            <FiX size={20} />
          </button>
        </div>
        {children}
      </div>
    </div>
  )

  return (
    <div style={containerStyle}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <h1 style={{ color: colors.text, fontSize: '24px', fontWeight: 700, margin: 0 }}>Activities</h1>
            <p style={{ color: colors.muted, fontSize: '14px', margin: '4px 0 0' }}>Track your fitness activities and progress</p>
          </div>
          <button 
            onClick={() => setShowAddModal(true)}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              padding: '12px 20px',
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
            <FiPlus size={18} /> Log Activity
          </button>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px' }}>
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
                  {!stat.noChange && (
                    <div style={{ 
                      display: 'flex', 
                      alignItems: 'center', 
                      gap: '4px', 
                      padding: '4px 10px', 
                      borderRadius: '20px', 
                      backgroundColor: 'rgba(16,185,129,0.15)', 
                      color: '#10b981', 
                      fontSize: '12px', 
                      fontWeight: 600,
                    }}>
                      <FiTrendingUp size={12} />
                      {stat.change}%
                    </div>
                  )}
                </div>
                <div style={{ color: colors.muted, fontSize: '13px', marginBottom: '4px' }}>{stat.title}</div>
                <div style={{ color: colors.text, fontSize: '28px', fontWeight: 700, letterSpacing: '-0.5px' }}>
                  {stat.value}
                  {stat.suffix && <span style={{ fontSize: '16px', fontWeight: 500, marginLeft: '4px', color: colors.muted }}>{stat.suffix}</span>}
                </div>
                <div style={{ color: colors.dim, fontSize: '12px', marginTop: '4px' }}>{stat.sub}</div>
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
                <div style={{ color: colors.text, fontSize: '16px', fontWeight: 600 }}>Weekly Overview</div>
                <div style={{ color: colors.muted, fontSize: '13px', marginTop: '4px' }}>Calories and duration by day</div>
              </div>
              <div style={{ display: 'flex', gap: '16px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <div style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: '#3b82f6' }} />
                  <span style={{ color: colors.muted, fontSize: '12px' }}>Calories</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <div style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: '#10b981' }} />
                  <span style={{ color: colors.muted, fontSize: '12px' }}>Duration (min)</span>
                </div>
              </div>
            </div>
            <div style={{ height: '260px' }}>
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={workouts.analytics.weeklyData}>
                  <defs>
                    <linearGradient id="colorCaloriesW" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                    </linearGradient>
                    <linearGradient id="colorDurationW" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fill: colors.dim, fontSize: 11 }} />
                  <YAxis yAxisId="left" axisLine={false} tickLine={false} tick={{ fill: colors.dim, fontSize: 11 }} />
                  <YAxis yAxisId="right" orientation="right" axisLine={false} tickLine={false} tick={{ fill: colors.dim, fontSize: 11 }} />
                  <Tooltip contentStyle={tooltipStyle} labelStyle={{ color: colors.text }} />
                  <Area yAxisId="left" type="monotone" dataKey="calories" stroke="#3b82f6" strokeWidth={2} fill="url(#colorCaloriesW)" />
                  <Area yAxisId="right" type="monotone" dataKey="duration" stroke="#10b981" strokeWidth={2} fill="url(#colorDurationW)" />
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
            <div style={{ color: colors.text, fontSize: '16px', fontWeight: 600, marginBottom: '16px' }}>Activity Breakdown</div>
            <div style={{ height: '180px' }}>
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie 
                    data={workouts.analytics.activityBreakdown} 
                    cx="50%" 
                    cy="50%" 
                    innerRadius={50} 
                    outerRadius={75} 
                    paddingAngle={3} 
                    dataKey="value"
                  >
                    {workouts.analytics.activityBreakdown.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={tooltipStyle} formatter={(value) => [`${value}%`, 'Share']} />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px', marginTop: '8px' }}>
              {workouts.analytics.activityBreakdown.map((item) => (
                <div key={item.name} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: item.color }} />
                  <span style={{ color: colors.muted, fontSize: '12px' }}>{item.name}</span>
                  <span style={{ color: colors.text, fontSize: '12px', fontWeight: 600, marginLeft: 'auto' }}>{item.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div style={{
          ...cardStyle,
          opacity: isLoaded ? 1 : 0,
          transform: isLoaded ? 'translateY(0)' : 'translateY(20px)',
          transitionDelay: '600ms',
        }}>
          <div style={{ color: colors.text, fontSize: '16px', fontWeight: 600, marginBottom: '20px' }}>Goals Progress</div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px' }}>
            {workouts.goals.map((goal) => {
              const percentage = Math.min((goal.current / goal.target) * 100, 100)
              const isComplete = goal.current >= goal.target
              return (
                <div key={goal.id} style={{ 
                  padding: '16px', 
                  backgroundColor: isLight ? '#f9fafb' : '#1f1f23', 
                  borderRadius: '12px',
                  border: isComplete ? `2px solid ${goal.color}` : 'none',
                }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                    <span style={{ color: colors.text, fontSize: '14px', fontWeight: 500 }}>{goal.name}</span>
                    {isComplete && <FiAward size={16} color={goal.color} />}
                  </div>
                  <div style={{ display: 'flex', alignItems: 'baseline', gap: '4px', marginBottom: '12px' }}>
                    <span style={{ color: goal.color, fontSize: '24px', fontWeight: 700 }}>{goal.current}</span>
                    <span style={{ color: colors.dim, fontSize: '14px' }}>/ {goal.target} {goal.unit}</span>
                  </div>
                  <div style={{ height: '6px', backgroundColor: isLight ? '#e5e7eb' : '#27272a', borderRadius: '3px', overflow: 'hidden' }}>
                    <div style={{ 
                      height: '100%', 
                      width: `${percentage}%`, 
                      backgroundColor: goal.color,
                      borderRadius: '3px',
                      transition: 'width 1s ease-out',
                    }} />
                  </div>
                  <div style={{ color: colors.dim, fontSize: '11px', marginTop: '6px', textAlign: 'right' }}>{percentage.toFixed(0)}%</div>
                </div>
              )
            })}
          </div>
        </div>

        <div style={{
          ...cardStyle,
          padding: 0,
          opacity: isLoaded ? 1 : 0,
          transform: isLoaded ? 'translateY(0)' : 'translateY(20px)',
          transitionDelay: '700ms',
        }}>
          <div style={{ padding: '20px', borderBottom: `1px solid ${colors.cardBorder}` }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h2 style={{ color: colors.text, fontSize: '18px', fontWeight: 600, margin: 0 }}>Recent Activities</h2>
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                <button
                  onClick={() => { setSelectedType('all'); setCurrentPage(1) }}
                  style={{
                    padding: '8px 14px',
                    backgroundColor: selectedType === 'all' ? '#3b82f6' : colors.inputBg,
                    color: selectedType === 'all' ? '#fff' : colors.muted,
                    border: 'none',
                    borderRadius: '8px',
                    fontSize: '13px',
                    fontWeight: 500,
                    cursor: 'pointer',
                  }}
                >
                  All
                </button>
                {['Running', 'Cycling', 'Swimming', 'Yoga', 'Weight Training'].map((type) => (
                  <button
                    key={type}
                    onClick={() => { setSelectedType(type); setCurrentPage(1) }}
                    style={{
                      padding: '8px 14px',
                      backgroundColor: selectedType === type ? '#3b82f6' : colors.inputBg,
                      color: selectedType === type ? '#fff' : colors.muted,
                      border: 'none',
                      borderRadius: '8px',
                      fontSize: '13px',
                      fontWeight: 500,
                      cursor: 'pointer',
                    }}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px', padding: '20px' }}>
            {paginatedActivities.map((activity, index) => (
              <div 
                key={activity.id}
                style={{
                  backgroundColor: isLight ? '#f9fafb' : '#1f1f23',
                  borderRadius: '12px',
                  padding: '16px',
                  transition: 'all 0.3s ease',
                  position: 'relative',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-4px)'
                  e.currentTarget.style.boxShadow = isLight ? '0 10px 40px rgba(0,0,0,0.1)' : '0 10px 40px rgba(0,0,0,0.4)'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)'
                  e.currentTarget.style.boxShadow = 'none'
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <div style={{
                      width: '44px',
                      height: '44px',
                      borderRadius: '12px',
                      backgroundColor: `${activity.color}20`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '22px',
                    }}>
                      {activity.icon}
                    </div>
                    <div>
                      <div style={{ color: colors.text, fontSize: '15px', fontWeight: 600 }}>{activity.type}</div>
                      <div style={{ color: colors.dim, fontSize: '12px' }}>{activity.date} • {activity.time}</div>
                    </div>
                  </div>
                  <button
                    onClick={(e) => {
                      e.stopPropagation()
                      setActiveMenu(activeMenu === activity.id ? null : activity.id)
                    }}
                    style={{
                      background: 'none',
                      border: 'none',
                      color: colors.muted,
                      cursor: 'pointer',
                      padding: '4px',
                    }}
                  >
                    <FiMoreVertical size={16} />
                  </button>
                  {activeMenu === activity.id && (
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
                        overflow: 'hidden',
                        minWidth: '140px',
                      }}
                      onClick={(e) => e.stopPropagation()}
                    >
                      <button 
                        onClick={() => { setShowEditModal(activity); setActiveMenu(null) }}
                        style={{ width: '100%', display: 'flex', alignItems: 'center', gap: '10px', padding: '12px 14px', border: 'none', backgroundColor: 'transparent', color: colors.text, fontSize: '13px', cursor: 'pointer', textAlign: 'left' }}
                      >
                        <FiEdit2 size={14} /> Edit
                      </button>
                      <button 
                        onClick={() => handleDeleteActivity(activity.id)}
                        style={{ width: '100%', display: 'flex', alignItems: 'center', gap: '10px', padding: '12px 14px', border: 'none', backgroundColor: 'transparent', color: '#ef4444', fontSize: '13px', cursor: 'pointer', textAlign: 'left' }}
                      >
                        <FiTrash2 size={14} /> Delete
                      </button>
                    </div>
                  )}
                </div>
                
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '12px' }}>
                  <div style={{ textAlign: 'center', padding: '8px', backgroundColor: isLight ? '#fff' : '#27272a', borderRadius: '8px' }}>
                    <div style={{ color: colors.dim, fontSize: '11px', marginBottom: '2px' }}>Duration</div>
                    <div style={{ color: colors.text, fontSize: '14px', fontWeight: 600 }}>{activity.duration} min</div>
                  </div>
                  <div style={{ textAlign: 'center', padding: '8px', backgroundColor: isLight ? '#fff' : '#27272a', borderRadius: '8px' }}>
                    <div style={{ color: colors.dim, fontSize: '11px', marginBottom: '2px' }}>Calories</div>
                    <div style={{ color: '#ef4444', fontSize: '14px', fontWeight: 600 }}>{activity.calories}</div>
                  </div>
                  <div style={{ textAlign: 'center', padding: '8px', backgroundColor: isLight ? '#fff' : '#27272a', borderRadius: '8px' }}>
                    <div style={{ color: colors.dim, fontSize: '11px', marginBottom: '2px' }}>Distance</div>
                    <div style={{ color: '#10b981', fontSize: '14px', fontWeight: 600 }}>{activity.distance || '—'} km</div>
                  </div>
                </div>
              </div>
            ))}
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
                Showing {((currentPage - 1) * itemsPerPage) + 1} to {Math.min(currentPage * itemsPerPage, filteredActivities.length)} of {filteredActivities.length}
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
                  <FiChevronLeft size={16} /> Prev
                </button>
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
        <Modal title="Log New Activity" onClose={() => setShowAddModal(false)}>
          <form onSubmit={handleAddActivity} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div>
              <label style={{ display: 'block', color: colors.muted, fontSize: '13px', marginBottom: '6px', fontWeight: 500 }}>Activity Type</label>
              <select name="type" style={{ ...inputStyle, cursor: 'pointer' }}>
                {workouts.activityTypes.map((type) => (
                  <option key={type.id} value={type.name}>{type.icon} {type.name}</option>
                ))}
              </select>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
              <div>
                <label style={{ display: 'block', color: colors.muted, fontSize: '13px', marginBottom: '6px', fontWeight: 500 }}>Duration (min)</label>
                <input name="duration" type="number" required placeholder="45" min="1" style={inputStyle} />
              </div>
              <div>
                <label style={{ display: 'block', color: colors.muted, fontSize: '13px', marginBottom: '6px', fontWeight: 500 }}>Calories</label>
                <input name="calories" type="number" required placeholder="350" min="0" style={inputStyle} />
              </div>
            </div>
            <div>
              <label style={{ display: 'block', color: colors.muted, fontSize: '13px', marginBottom: '6px', fontWeight: 500 }}>Distance (km) - optional</label>
              <input name="distance" type="number" placeholder="5.5" min="0" step="0.1" style={inputStyle} />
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
              }}>Log Activity</button>
            </div>
          </form>
        </Modal>
      )}

      {showEditModal && (
        <Modal title="Edit Activity" onClose={() => setShowEditModal(null)}>
          <form onSubmit={handleEditActivity} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div>
              <label style={{ display: 'block', color: colors.muted, fontSize: '13px', marginBottom: '6px', fontWeight: 500 }}>Activity Type</label>
              <select name="type" defaultValue={showEditModal.type} style={{ ...inputStyle, cursor: 'pointer' }}>
                {workouts.activityTypes.map((type) => (
                  <option key={type.id} value={type.name}>{type.icon} {type.name}</option>
                ))}
              </select>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
              <div>
                <label style={{ display: 'block', color: colors.muted, fontSize: '13px', marginBottom: '6px', fontWeight: 500 }}>Duration (min)</label>
                <input name="duration" type="number" required defaultValue={showEditModal.duration} min="1" style={inputStyle} />
              </div>
              <div>
                <label style={{ display: 'block', color: colors.muted, fontSize: '13px', marginBottom: '6px', fontWeight: 500 }}>Calories</label>
                <input name="calories" type="number" required defaultValue={showEditModal.calories} min="0" style={inputStyle} />
              </div>
            </div>
            <div>
              <label style={{ display: 'block', color: colors.muted, fontSize: '13px', marginBottom: '6px', fontWeight: 500 }}>Distance (km)</label>
              <input name="distance" type="number" defaultValue={showEditModal.distance} min="0" step="0.1" style={inputStyle} />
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

export default Workouts
