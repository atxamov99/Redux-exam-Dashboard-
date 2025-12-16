import React, { useContext } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { 
  FiHome, FiBarChart2, FiShoppingCart, FiUsers, FiPackage, 
  FiDollarSign, FiActivity, FiSettings, FiChevronLeft, FiChevronRight,
  FiBell, FiHelpCircle, FiLogOut
} from 'react-icons/fi'
import { NavigationContext } from '../context/NavigationContext.jsx'
import { logout } from '../store/authSlice.jsx'

const menuItems = [
  { id: 'Overview', icon: FiHome, label: 'Dashboard' },
  { id: 'Analytics', icon: FiBarChart2, label: 'Analytics' },
  { id: 'Orders', icon: FiShoppingCart, label: 'Orders' },
  { id: 'Customers', icon: FiUsers, label: 'Customers' },
  { id: 'Products', icon: FiPackage, label: 'Products' },
  { id: 'Finance', icon: FiDollarSign, label: 'Finance' },
]  

const supportItems = [
  { id: 'Notifications', icon: FiBell, label: 'Notifications' },
  { id: 'HelpCenter', icon: FiHelpCircle, label: 'Help Center' },
  { id: 'Settings', icon: FiSettings, label: 'Settings' },
]

const Sidebar = () => {
  const dispatch = useDispatch()
  const theme = useSelector(state => state.theme.mode)
  const { currentTab, setCurrentTab, isSidebarCollapsed, toggleSidebar } = useContext(NavigationContext)
  const notifications = useSelector(state => state.notifications?.unread || 0)

  const handleLogout = () => {
    if (confirm('Are you sure you want to logout?')) {
      dispatch(logout())
    }
  }

  const isLight = theme === 'light'
  
  const styles = {
    sidebar: {
      width: isSidebarCollapsed ? '72px' : '260px',
      height: '100vh',
      backgroundColor: isLight ? '#ffffff' : '#0f0f11',
      borderRight: `1px solid ${isLight ? '#e5e7eb' : '#1f1f23'}`,
      display: 'flex',
      flexDirection: 'column',
      transition: 'width 0.2s ease',
      flexShrink: 0,
    },
    header: {
      padding: '20px 16px',
      borderBottom: `1px solid ${isLight ? '#e5e7eb' : '#1f1f23'}`,
      display: 'flex',
      alignItems: 'center',
      justifyContent: isSidebarCollapsed ? 'center' : 'space-between',
    },
    logo: {
      fontSize: '20px',
      fontWeight: 700,
      color: isLight ? '#111827' : '#ffffff',
    },
    logoAccent: {
      color: '#3b82f6',
    },
    toggleBtn: {
      padding: '8px',
      borderRadius: '8px',
      backgroundColor: isLight ? '#f3f4f6' : '#1f1f23',
      color: isLight ? '#6b7280' : '#9ca3af',
      border: 'none',
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
    },
    nav: {
      flex: 1,
      padding: '16px 12px',
      overflowY: 'auto',
    },
    sectionLabel: {
      fontSize: '11px',
      fontWeight: 600,
      textTransform: 'uppercase',
      letterSpacing: '0.05em',
      color: isLight ? '#9ca3af' : '#52525b',
      padding: '0 12px',
      marginBottom: '8px',
    },
    menuList: {
      listStyle: 'none',
      margin: 0,
      padding: 0,
      display: 'flex',
      flexDirection: 'column',
      gap: '4px',
    },
    menuBtn: (isActive) => ({
      width: '100%',
      display: 'flex',
      alignItems: 'center',
      gap: '12px',
      padding: isSidebarCollapsed ? '12px' : '10px 12px',
      borderRadius: '10px',
      border: 'none',
      cursor: 'pointer',
      backgroundColor: isActive ? '#3b82f6' : 'transparent',
      color: isActive ? '#ffffff' : (isLight ? '#4b5563' : '#a1a1aa'),
      fontSize: '14px',
      fontWeight: 500,
      textAlign: 'left',
      transition: 'all 0.15s ease',
      justifyContent: isSidebarCollapsed ? 'center' : 'flex-start',
    }),
    divider: {
      height: '1px',
      backgroundColor: isLight ? '#e5e7eb' : '#1f1f23',
      margin: '16px 0',
    },
    badge: {
      marginLeft: 'auto',
      minWidth: '20px',
      height: '20px',
      borderRadius: '10px',
      backgroundColor: '#ef4444',
      color: '#ffffff',
      fontSize: '11px',
      fontWeight: 600,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '0 6px',
    },
    upgradeBox: {
      margin: '12px',
      padding: '16px',
      borderRadius: '12px',
      background: 'linear-gradient(135deg, #3b82f6 0%, #6366f1 100%)',
    },
    upgradeTitle: {
      color: '#ffffff',
      fontSize: '14px',
      fontWeight: 600,
      marginBottom: '4px',
    },
    upgradeText: {
      color: 'rgba(255,255,255,0.8)',
      fontSize: '12px',
      marginBottom: '12px',
    },
    upgradeBtn: {
      width: '100%',
      padding: '10px',
      borderRadius: '8px',
      border: 'none',
      backgroundColor: '#ffffff',
      color: '#3b82f6',
      fontSize: '13px',
      fontWeight: 600,
      cursor: 'pointer',
    },
    footer: {
      padding: '12px',
      borderTop: `1px solid ${isLight ? '#e5e7eb' : '#1f1f23'}`,
    },
    logoutBtn: {
      width: '100%',
      display: 'flex',
      alignItems: 'center',
      gap: '12px',
      padding: isSidebarCollapsed ? '12px' : '10px 12px',
      borderRadius: '10px',
      border: 'none',
      cursor: 'pointer',
      backgroundColor: 'transparent',
      color: '#ef4444',
      fontSize: '14px',
      fontWeight: 500,
      justifyContent: isSidebarCollapsed ? 'center' : 'flex-start',
    },
  }

  return (
    <aside style={styles.sidebar}>
      <div style={styles.header}>
        {!isSidebarCollapsed && (
          <div style={styles.logo}>
            <span style={styles.logoAccent}>Biz</span>Board
          </div>
        )}
        <button onClick={toggleSidebar} style={styles.toggleBtn}>
          {isSidebarCollapsed ? <FiChevronRight size={18} /> : <FiChevronLeft size={18} />}
        </button>
      </div>

      <nav style={styles.nav}>
        {!isSidebarCollapsed && <div style={styles.sectionLabel}>Menu</div>}
        <ul style={styles.menuList}>
          {menuItems.map((item) => {
            const Icon = item.icon
            const isActive = currentTab === item.id
            return (
              <li key={item.id}>
                <button
                  onClick={() => setCurrentTab(item.id)}
                  style={styles.menuBtn(isActive)}
                  onMouseEnter={(e) => {
                    if (!isActive) e.currentTarget.style.backgroundColor = isLight ? '#f3f4f6' : '#1f1f23'
                  }}
                  onMouseLeave={(e) => {
                    if (!isActive) e.currentTarget.style.backgroundColor = 'transparent'
                  }}
                >
                  <Icon size={20} />
                  {!isSidebarCollapsed && <span>{item.label}</span>}
                </button>
              </li>
            )
          })}
        </ul>

        <div style={styles.divider} />

        {!isSidebarCollapsed && <div style={styles.sectionLabel}>Support</div>}
        <ul style={styles.menuList}>
          {supportItems.map((item) => {
            const Icon = item.icon
            const isActive = currentTab === item.id
            return (
              <li key={item.id}>
                <button
                  onClick={() => setCurrentTab(item.id)}
                  style={styles.menuBtn(isActive)}
                  onMouseEnter={(e) => {
                    if (!isActive) e.currentTarget.style.backgroundColor = isLight ? '#f3f4f6' : '#1f1f23'
                  }}
                  onMouseLeave={(e) => {
                    if (!isActive) e.currentTarget.style.backgroundColor = 'transparent'
                  }}
                >
                  <Icon size={20} />
                  {!isSidebarCollapsed && <span>{item.label}</span>}
                  {item.id === 'Notifications' && notifications > 0 && !isSidebarCollapsed && (
                    <span style={styles.badge}>{notifications > 99 ? '99+' : notifications}</span>
                  )}
                </button>
              </li>
            )
          })}
        </ul>
      </nav>

      {!isSidebarCollapsed && (
        <div style={styles.upgradeBox}>
          <div style={styles.upgradeTitle}>Upgrade to Pro</div>
          <div style={styles.upgradeText}>Get advanced analytics and more features</div>
          <button style={styles.upgradeBtn}>Upgrade Now</button>
        </div>
      )}

      <div style={styles.footer}>
        <button
          onClick={handleLogout}
          style={styles.logoutBtn}
          onMouseEnter={(e) => e.currentTarget.style.backgroundColor = isLight ? '#fef2f2' : '#1c1917'}
          onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
        >
          <FiLogOut size={20} />
          {!isSidebarCollapsed && <span>Logout</span>}
        </button>
      </div>
    </aside>
  )
}

export default Sidebar
