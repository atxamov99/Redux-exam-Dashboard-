import React, { useState, useCallback } from 'react'
import { NavigationContext } from './NavigationContext.jsx'

const tabs = ['Overview', 'Analytics', 'Orders', 'Customers', 'Products', 'Finance', 'Workouts', 'Notifications', 'HelpCenter', 'Settings']

export const NavigationProvider = ({ children }) => {
  const [currentTab, setCurrentTab] = useState('Overview')
  const [searchQuery, setSearchQuery] = useState('')
  const [isSearchOpen, setIsSearchOpen] = useState(false)
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false)
  const [authPage, setAuthPage] = useState('login')

  const navigateTo = useCallback((tab) => {
    if (tabs.includes(tab)) {
      setCurrentTab(tab)
    }
  }, [])

  const toggleSearch = useCallback(() => {
    setIsSearchOpen(prev => !prev)
  }, [])

  const clearSearch = useCallback(() => {
    setSearchQuery('')
    setIsSearchOpen(false)
  }, [])

  const toggleSidebar = useCallback(() => {
    setIsSidebarCollapsed(prev => !prev)
  }, [])

  const value = {
    currentTab,
    setCurrentTab: navigateTo,
    tabs,
    searchQuery,
    setSearchQuery,
    isSearchOpen,
    toggleSearch,
    clearSearch,
    isSidebarCollapsed,
    toggleSidebar,
    authPage,
    setAuthPage,
  }

  return (
    <NavigationContext.Provider value={value}>
      {children}
    </NavigationContext.Provider>
  )
}
