import React, { useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { FiBell, FiCheck, FiTrash2, FiSettings, FiPackage, FiUsers, FiDollarSign, FiAlertCircle } from 'react-icons/fi'
import { markAsRead, markAllAsRead, removeNotification } from '../../store/notificationsSlice.jsx'

const Notifications = () => {
  const dispatch = useDispatch()
  const theme = useSelector(state => state.theme.mode)
  const notifications = useSelector(state => state.notifications)
  const [filter, setFilter] = useState('all')

  const isLight = theme === 'light'
  
  const colors = {
    cardBg: isLight ? '#ffffff' : '#18181b',
    cardBorder: isLight ? '#e5e7eb' : '#27272a',
    text: isLight ? '#111827' : '#ffffff',
    muted: isLight ? '#6b7280' : '#a1a1aa',
    dim: isLight ? '#9ca3af' : '#71717a',
    inputBg: isLight ? '#f3f4f6' : '#27272a',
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

  const getIcon = (type) => {
    const icons = {
      order: FiPackage,
      user: FiUsers,
      payment: FiDollarSign,
      alert: FiAlertCircle,
    }
    return icons[type] || FiBell
  }

  const getIconColor = (type) => {
    const iconColors = {
      order: '#3b82f6',
      user: '#8b5cf6',
      payment: '#10b981',
      alert: '#f59e0b',
    }
    return iconColors[type] || '#6b7280'
  }

  const filteredNotifications = notifications.items.filter(n => {
    if (filter === 'unread') return !n.read
    if (filter === 'read') return n.read
    return true
  })

  return (
    <div style={containerStyle}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
        <div>
          <h2 style={{ color: colors.text, fontSize: '20px', fontWeight: 600, margin: 0 }}>Notifications</h2>
          <p style={{ color: colors.muted, fontSize: '14px', marginTop: '4px' }}>
            You have {notifications.unread} unread notifications
          </p>
        </div>
        <div style={{ display: 'flex', gap: '12px' }}>
          <button
            onClick={() => dispatch(markAllAsRead())}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              padding: '10px 16px',
              backgroundColor: colors.inputBg,
              border: `1px solid ${colors.cardBorder}`,
              borderRadius: '8px',
              color: colors.text,
              fontSize: '14px',
              cursor: 'pointer',
            }}
          >
            <FiCheck size={16} /> Mark all as read
          </button>
          <button style={{
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            padding: '10px 16px',
            backgroundColor: colors.inputBg,
            border: `1px solid ${colors.cardBorder}`,
            borderRadius: '8px',
            color: colors.text,
            fontSize: '14px',
            cursor: 'pointer',
          }}>
            <FiSettings size={16} /> Settings
          </button>
        </div>
      </div>

      <div style={{ display: 'flex', gap: '8px', marginBottom: '20px' }}>
        {['all', 'unread', 'read'].map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            style={{
              padding: '8px 16px',
              borderRadius: '8px',
              border: 'none',
              backgroundColor: filter === f ? '#3b82f6' : colors.inputBg,
              color: filter === f ? '#ffffff' : colors.muted,
              fontSize: '14px',
              fontWeight: 500,
              cursor: 'pointer',
              textTransform: 'capitalize',
            }}
          >
            {f}
          </button>
        ))}
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {filteredNotifications.map((notification) => {
          const Icon = getIcon(notification.type)
          const iconColor = getIconColor(notification.type)
          return (
            <div
              key={notification.id}
              style={{
                ...cardStyle,
                display: 'flex',
                alignItems: 'flex-start',
                gap: '16px',
                backgroundColor: !notification.read ? (isLight ? '#eff6ff' : 'rgba(59, 130, 246, 0.05)') : colors.cardBg,
                cursor: 'pointer',
              }}
              onClick={() => dispatch(markAsRead(notification.id))}
            >
              <div style={{
                width: '44px',
                height: '44px',
                borderRadius: '10px',
                backgroundColor: `${iconColor}20`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}>
                <Icon size={20} color={iconColor} />
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <div>
                    <div style={{ color: colors.text, fontSize: '14px', fontWeight: 500 }}>{notification.title}</div>
                    <div style={{ color: colors.muted, fontSize: '13px', marginTop: '4px' }}>{notification.message || 'No additional details'}</div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span style={{ color: colors.dim, fontSize: '12px' }}>{notification.time}</span>
                    {!notification.read && (
                      <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#3b82f6' }} />
                    )}
                  </div>
                </div>
              </div>
              <button
                onClick={(e) => {
                  e.stopPropagation()
                  dispatch(removeNotification(notification.id))
                }}
                style={{
                  background: 'none',
                  border: 'none',
                  color: colors.dim,
                  cursor: 'pointer',
                  padding: '4px',
                  flexShrink: 0,
                }}
              >
                <FiTrash2 size={16} />
              </button>
            </div>
          )
        })}
      </div>

      {filteredNotifications.length === 0 && (
        <div style={{ textAlign: 'center', padding: '60px 20px' }}>
          <FiBell size={48} color={colors.dim} style={{ marginBottom: '16px' }} />
          <div style={{ color: colors.text, fontSize: '16px', fontWeight: 500 }}>No notifications</div>
          <div style={{ color: colors.muted, fontSize: '14px', marginTop: '4px' }}>You're all caught up!</div>
        </div>
      )}
    </div>
  )
}

export default Notifications
