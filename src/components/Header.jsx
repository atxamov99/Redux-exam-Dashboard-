import React, { useContext, useState, useEffect, useRef, useCallback } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { FiSearch, FiChevronDown, FiBell, FiMoon, FiSun, FiX, FiUser, FiSettings, FiLogOut } from 'react-icons/fi'
import { NavigationContext } from '../context/NavigationContext.jsx'
import { toggleTheme } from '../store/themeSlice.jsx'
import { markAllAsRead } from '../store/notificationsSlice.jsx'
import { logout } from '../store/authSlice.jsx'

const Header = () => {
  const dispatch = useDispatch()
  const user = useSelector(state => state.user)
  const theme = useSelector(state => state.theme.mode)
  const notifications = useSelector(state => state.notifications)
  const { currentTab, setCurrentTab, searchQuery, setSearchQuery } = useContext(NavigationContext)
  const [showNotifications, setShowNotifications] = useState(false)
  const [showUserMenu, setShowUserMenu] = useState(false)
  const [isThemeAnimating, setIsThemeAnimating] = useState(false)
  
  const notifRef = useRef(null)
  const userMenuRef = useRef(null)

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (notifRef.current && !notifRef.current.contains(event.target)) {
        setShowNotifications(false)
      }
      if (userMenuRef.current && !userMenuRef.current.contains(event.target)) {
        setShowUserMenu(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const handleThemeToggle = useCallback(() => {
    setIsThemeAnimating(true)
    dispatch(toggleTheme())
    setTimeout(() => setIsThemeAnimating(false), 500)
  }, [dispatch])

  const getPageTitle = () => {
    const titles = {
      'Overview': 'Dashboard Overview',
      'Analytics': 'Analytics & Reports',
      'Orders': 'Order Management',
      'Customers': 'Customer Management',
      'Products': 'Product Catalog',
      'Finance': 'Financial Overview',
      'Workouts': 'Activities',
      'Settings': 'Settings',
      'Notifications': 'Notifications',
      'HelpCenter': 'Help Center',
    }
    return titles[currentTab] || 'Dashboard'
  }

  const isLight = theme === 'light'

  const styles = {
    header: {
      padding: '16px 24px',
      backgroundColor: isLight ? '#ffffff' : '#0f0f11',
      borderBottom: `1px solid ${isLight ? '#e5e7eb' : '#1f1f23'}`,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      flexShrink: 0,
    },
    titleSection: {},
    title: {
      fontSize: '20px',
      fontWeight: 600,
      color: isLight ? '#111827' : '#ffffff',
      margin: 0,
    },
    subtitle: {
      fontSize: '14px',
      color: isLight ? '#6b7280' : '#71717a',
      margin: '4px 0 0 0',
    },
    actions: {
      display: 'flex',
      alignItems: 'center',
      gap: '12px',
    },
    searchBox: {
      position: 'relative',
    },
    searchIcon: {
      position: 'absolute',
      left: '14px',
      top: '50%',
      transform: 'translateY(-50%)',
      color: isLight ? '#9ca3af' : '#6b7280',
    },
    searchInput: {
      width: '280px',
      padding: '10px 40px 10px 44px',
      borderRadius: '10px',
      border: `1px solid ${isLight ? '#e5e7eb' : '#27272a'}`,
      backgroundColor: isLight ? '#f9fafb' : '#18181b',
      color: isLight ? '#111827' : '#ffffff',
      fontSize: '14px',
      outline: 'none',
    },
    iconBtn: {
      width: '40px',
      height: '40px',
      borderRadius: '10px',
      border: `1px solid ${isLight ? '#e5e7eb' : '#27272a'}`,
      backgroundColor: isLight ? '#f9fafb' : '#18181b',
      color: isLight ? '#6b7280' : '#9ca3af',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      cursor: 'pointer',
      position: 'relative',
    },
    badge: {
      position: 'absolute',
      top: '-4px',
      right: '-4px',
      minWidth: '18px',
      height: '18px',
      borderRadius: '9px',
      backgroundColor: '#ef4444',
      color: '#ffffff',
      fontSize: '10px',
      fontWeight: 600,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '0 4px',
    },
    userBtn: {
      display: 'flex',
      alignItems: 'center',
      gap: '12px',
      padding: '6px 12px 6px 6px',
      borderRadius: '10px',
      border: `1px solid ${isLight ? '#e5e7eb' : '#27272a'}`,
      backgroundColor: isLight ? '#f9fafb' : '#18181b',
      cursor: 'pointer',
    },
    avatar: {
      width: '32px',
      height: '32px',
      borderRadius: '8px',
      objectFit: 'cover',
    },
    userName: {
      fontSize: '14px',
      fontWeight: 500,
      color: isLight ? '#111827' : '#ffffff',
    },
    userRole: {
      fontSize: '12px',
      color: isLight ? '#6b7280' : '#71717a',
    },
    dropdown: {
      position: 'absolute',
      top: '48px',
      right: 0,
      minWidth: '200px',
      backgroundColor: isLight ? '#ffffff' : '#18181b',
      border: `1px solid ${isLight ? '#e5e7eb' : '#27272a'}`,
      borderRadius: '12px',
      boxShadow: '0 10px 40px rgba(0,0,0,0.2)',
      zIndex: 100,
      overflow: 'hidden',
    },
    dropdownHeader: {
      padding: '12px 16px',
      borderBottom: `1px solid ${isLight ? '#e5e7eb' : '#27272a'}`,
    },
    dropdownItem: {
      width: '100%',
      display: 'flex',
      alignItems: 'center',
      gap: '10px',
      padding: '10px 16px',
      border: 'none',
      backgroundColor: 'transparent',
      color: isLight ? '#374151' : '#d4d4d8',
      fontSize: '14px',
      cursor: 'pointer',
      textAlign: 'left',
    },
    dropdownItemDanger: {
      color: '#ef4444',
    },
  }

  return (
    <header style={styles.header}>
      <div style={styles.titleSection}>
        <h1 style={styles.title}>{getPageTitle()}</h1>
        <p style={styles.subtitle}>Welcome back, {user.name.split(' ')[0]}! Here's what's happening.</p>
      </div>

      <div style={styles.actions}>
        <div style={styles.searchBox}>
          <FiSearch style={styles.searchIcon} size={18} />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search anything..."
            style={styles.searchInput}
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              style={{
                position: 'absolute',
                right: '12px',
                top: '50%',
                transform: 'translateY(-50%)',
                background: 'none',
                border: 'none',
                color: isLight ? '#9ca3af' : '#6b7280',
                cursor: 'pointer',
                padding: '4px',
              }}
            >
              <FiX size={16} />
            </button>
          )}
        </div>

        <button
          onClick={handleThemeToggle}
          style={styles.iconBtn}
          className="theme-toggle-btn"
          title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
        >
          <span 
            style={{ 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center',
              transform: isThemeAnimating ? 'rotate(360deg) scale(1.1)' : 'rotate(0deg) scale(1)',
              transition: 'transform 0.5s cubic-bezier(0.4, 0, 0.2, 1)',
            }}
          >
            {theme === 'dark' ? <FiSun size={18} color="#fbbf24" /> : <FiMoon size={18} />}
          </span>
        </button>

        <div ref={notifRef} style={{ position: 'relative' }}>
          <button
            onClick={() => {
              setShowNotifications(!showNotifications)
              setShowUserMenu(false)
            }}
            style={styles.iconBtn}
          >
            <FiBell size={18} />
            {notifications.unread > 0 && (
              <span style={styles.badge}>
                {notifications.unread > 9 ? '9+' : notifications.unread}
              </span>
            )}
          </button>

          {showNotifications && (
            <div style={{ ...styles.dropdown, width: '320px' }}>
              <div style={{
                ...styles.dropdownHeader,
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}>
                <span style={{ fontWeight: 600, color: isLight ? '#111827' : '#ffffff' }}>Notifications</span>
                <button
                  onClick={() => dispatch(markAllAsRead())}
                  style={{
                    background: 'none',
                    border: 'none',
                    color: '#3b82f6',
                    fontSize: '13px',
                    cursor: 'pointer',
                  }}
                >
                  Mark all read
                </button>
              </div>
              <div style={{ maxHeight: '300px', overflowY: 'auto' }}>
                {notifications.items.slice(0, 5).map((item) => (
                  <div
                    key={item.id}
                    style={{
                      padding: '12px 16px',
                      borderBottom: `1px solid ${isLight ? '#f3f4f6' : '#27272a'}`,
                      backgroundColor: !item.read ? (isLight ? '#eff6ff' : 'rgba(59, 130, 246, 0.1)') : 'transparent',
                      cursor: 'pointer',
                    }}
                  >
                    <p style={{ fontSize: '14px', color: isLight ? '#111827' : '#ffffff', margin: 0 }}>{item.title}</p>
                    <p style={{ fontSize: '12px', color: isLight ? '#6b7280' : '#71717a', margin: '4px 0 0 0' }}>{item.time}</p>
                  </div>
                ))}
              </div>
              <div style={{ padding: '12px', borderTop: `1px solid ${isLight ? '#e5e7eb' : '#27272a'}` }}>
                <button
                  onClick={() => {
                    setCurrentTab('Notifications')
                    setShowNotifications(false)
                  }}
                  style={{
                    width: '100%',
                    background: 'none',
                    border: 'none',
                    color: '#3b82f6',
                    fontSize: '14px',
                    cursor: 'pointer',
                    fontWeight: 500,
                  }}
                >
                  View all notifications
                </button>
              </div>
            </div>
          )}
        </div>

        <div ref={userMenuRef} style={{ position: 'relative' }}>
          <button
            onClick={() => {
              setShowUserMenu(!showUserMenu)
              setShowNotifications(false)
            }}
            style={styles.userBtn}
          >
            <img src={user.avatar} alt={user.name} style={styles.avatar} />
            <div style={{ textAlign: 'left' }}>
              <div style={styles.userName}>{user.name}</div>
              <div style={styles.userRole}>{user.role}</div>
            </div>
            <FiChevronDown size={16} color={isLight ? '#6b7280' : '#71717a'} />
          </button>

          {showUserMenu && (
            <div style={styles.dropdown}>
              <div style={styles.dropdownHeader}>
                <div style={{ fontSize: '14px', fontWeight: 500, color: isLight ? '#111827' : '#ffffff' }}>{user.name}</div>
                <div style={{ fontSize: '12px', color: isLight ? '#6b7280' : '#71717a' }}>{user.email}</div>
              </div>
              <div style={{ padding: '4px 0' }}>
                <button
                  onClick={() => {
                    setCurrentTab('Settings')
                    setShowUserMenu(false)
                  }}
                  style={styles.dropdownItem}
                  onMouseEnter={(e) => e.currentTarget.style.backgroundColor = isLight ? '#f3f4f6' : '#27272a'}
                  onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
                >
                  <FiUser size={16} /> My Profile
                </button>
                <button
                  onClick={() => {
                    setCurrentTab('Settings')
                    setShowUserMenu(false)
                  }}
                  style={styles.dropdownItem}
                  onMouseEnter={(e) => e.currentTarget.style.backgroundColor = isLight ? '#f3f4f6' : '#27272a'}
                  onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
                >
                  <FiSettings size={16} /> Account Settings
                </button>
              </div>
              <div style={{ borderTop: `1px solid ${isLight ? '#e5e7eb' : '#27272a'}`, padding: '4px 0' }}>
                <button
                  onClick={() => {
                    if (confirm('Are you sure you want to sign out?')) {
                      dispatch(logout())
                    }
                    setShowUserMenu(false)
                  }}
                  style={{ ...styles.dropdownItem, ...styles.dropdownItemDanger }}
                  onMouseEnter={(e) => e.currentTarget.style.backgroundColor = isLight ? '#fef2f2' : '#1c1917'}
                  onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
                >
                  <FiLogOut size={16} /> Sign Out
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  )
}

export default Header
