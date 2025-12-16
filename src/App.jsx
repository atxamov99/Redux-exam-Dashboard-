import React, { useContext } from 'react'
import { useSelector } from 'react-redux'
import Header from './components/Header.jsx'
import Sidebar from './components/Sidebar.jsx'
import Overview from './components/Overview.jsx'
import Analytics from './components/pages/Analytics.jsx'
import Finance from './components/pages/Finance.jsx'
import Workouts from './components/pages/Workouts.jsx'
import Orders from './components/pages/Orders.jsx'
import Customers from './components/pages/Customers.jsx'
import Products from './components/pages/Products.jsx'
import Settings from './components/pages/Settings.jsx'
import Notifications from './components/pages/Notifications.jsx'
import HelpCenter from './components/pages/HelpCenter.jsx'
import Login from './components/pages/Login.jsx'
import Register from './components/pages/Register.jsx'
import { NavigationContext } from './context/NavigationContext.jsx'

const App = () => {
  const { currentTab, authPage, setAuthPage } = useContext(NavigationContext)
  const { isAuthenticated } = useSelector(state => state.auth)
  const theme = useSelector(state => state.theme.mode)

  if (!isAuthenticated) {
    if (authPage === 'register') {
      return <Register onSwitchToLogin={() => setAuthPage('login')} />
    }
    return <Login onSwitchToRegister={() => setAuthPage('register')} />
  }

  const renderContent = () => {
    switch (currentTab) {
      case 'Analytics':
        return <Analytics />
      case 'Finance':
        return <Finance />
      case 'Workouts':
        return <Workouts />
      case 'Orders':
        return <Orders />
      case 'Customers':
        return <Customers />
      case 'Products':
        return <Products />
      case 'Settings':
        return <Settings />
      case 'Notifications':
        return <Notifications />
      case 'HelpCenter':
        return <HelpCenter />
      default:
        return <Overview />
    }
  }

  const isLight = theme === 'light'

  return (
    <div 
      style={{ 
        display: 'flex',
        height: '100vh',
        width: '100vw',
        overflow: 'hidden',
        backgroundColor: isLight ? '#f8fafc' : '#09090b',
      }}
    >
      <Sidebar />
      <div style={{ 
        flex: 1, 
        display: 'flex', 
        flexDirection: 'column',
        minWidth: 0,
        height: '100vh',
        overflow: 'hidden',
      }}>
        <Header />
        <main style={{ 
          flex: 1,
          padding: '24px',
          overflowY: 'auto',
          overflowX: 'hidden',
          backgroundColor: isLight ? '#f1f5f9' : '#09090b',
        }}>
          {renderContent()}
        </main>
      </div>
    </div>
  )
}

export default App
