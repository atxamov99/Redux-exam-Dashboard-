import React, { useState, useRef } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { FiUser, FiBell, FiLock, FiGlobe, FiMoon, FiSun, FiSave, FiCamera, FiCheck, FiUpload, FiX, FiImage } from 'react-icons/fi'
import { setUser } from '../../store/userSlice.jsx'
import { toggleTheme, setAccentColor } from '../../store/themeSlice.jsx'

const Settings = () => {
  const dispatch = useDispatch()
  const user = useSelector(state => state.user)
  const theme = useSelector(state => state.theme)
  const [activeTab, setActiveTab] = useState('profile')
  const [profileData, setProfileData] = useState({
    name: user.name,
    email: user.email,
    phone: '+1 234 567 890',
    bio: 'Business analytics professional with 5+ years of experience.',
  })
  const [notifications, setNotifications] = useState({
    email: true, push: true, orders: true, marketing: false, updates: true,
  })
  const [saved, setSaved] = useState(false)
  const [showAvatarModal, setShowAvatarModal] = useState(false)
  const [avatarPreview, setAvatarPreview] = useState(null)
  const fileInputRef = useRef(null)

  const isLight = theme.mode === 'light'
  
  const colors = {
    cardBg: isLight ? '#ffffff' : '#18181b',
    cardBorder: isLight ? '#e5e7eb' : '#27272a',
    text: isLight ? '#111827' : '#ffffff',
    muted: isLight ? '#6b7280' : '#9ca3af',
    inputBg: isLight ? '#f3f4f6' : '#27272a',
    inputBorder: isLight ? '#d1d5db' : '#3f3f46',
  }

  const accentColors = [
    { name: 'purple', color: '#8b5cf6' },
    { name: 'blue', color: '#3b82f6' },
    { name: 'emerald', color: '#10b981' },
    { name: 'rose', color: '#f43f5e' },
    { name: 'amber', color: '#f59e0b' },
  ]

  const tabs = [
    { id: 'profile', label: 'Profile', icon: FiUser },
    { id: 'notifications', label: 'Notifications', icon: FiBell },
    { id: 'security', label: 'Security', icon: FiLock },
    { id: 'appearance', label: 'Appearance', icon: FiMoon },
    { id: 'preferences', label: 'Preferences', icon: FiGlobe },
  ]

  const handleSaveProfile = () => {
    dispatch(setUser({ name: profileData.name, email: profileData.email }))
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  const handleFileSelect = (e) => {
    const file = e.target.files[0]
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        alert('File size must be less than 5MB')
        return
      }
      const reader = new FileReader()
      reader.onloadend = () => {
        setAvatarPreview(reader.result)
      }
      reader.readAsDataURL(file)
    }
  }

  const handleSaveAvatar = () => {
    if (avatarPreview) {
      dispatch(setUser({ avatar: avatarPreview }))
      setShowAvatarModal(false)
      setAvatarPreview(null)
    }
  }

  const handleAvatarFromUrl = (url) => {
    dispatch(setUser({ avatar: url }))
    setShowAvatarModal(false)
    setAvatarPreview(null)
  }

  const presetAvatars = [
    'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face',
    'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=face',
    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face',
    'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop&crop=face',
    'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=100&h=100&fit=crop&crop=face',
    'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&h=100&fit=crop&crop=face',
    'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face',
    'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&crop=face',
  ]

  const cardStyle = {
    backgroundColor: colors.cardBg,
    border: `1px solid ${colors.cardBorder}`,
    borderRadius: '12px',
    padding: '24px',
  }

  const inputStyle = {
    width: '100%',
    padding: '12px 16px',
    backgroundColor: colors.inputBg,
    border: `1px solid ${colors.inputBorder}`,
    borderRadius: '10px',
    color: colors.text,
    fontSize: '14px',
    outline: 'none',
  }

  const Toggle = ({ enabled, onToggle }) => (
    <button
      onClick={onToggle}
      style={{
        width: '44px',
        height: '24px',
        borderRadius: '12px',
        border: 'none',
        backgroundColor: enabled ? '#3b82f6' : (isLight ? '#d1d5db' : '#3f3f46'),
        cursor: 'pointer',
        position: 'relative',
        transition: 'background-color 0.2s',
      }}
    >
      <div style={{
        width: '20px',
        height: '20px',
        borderRadius: '50%',
        backgroundColor: '#fff',
        position: 'absolute',
        top: '2px',
        left: enabled ? '22px' : '2px',
        transition: 'left 0.2s',
        boxShadow: '0 1px 3px rgba(0,0,0,0.2)',
      }} />
    </button>
  )

  const containerStyle = {
    padding: '24px',
    backgroundColor: isLight ? '#ffffff' : '#111113',
    borderRadius: '16px',
    minHeight: '100%',
    border: isLight ? '1px solid #e5e7eb' : '1px solid #1f1f23',
  }

  return (
    <div style={containerStyle}>
      <div style={{ display: 'grid', gridTemplateColumns: '240px 1fr', gap: '24px' }}>
      <div style={cardStyle}>
        <nav style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
          {tabs.map((tab) => {
            const Icon = tab.icon
            const isActive = activeTab === tab.id
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  padding: '12px 16px',
                  borderRadius: '10px',
                  border: 'none',
                  backgroundColor: isActive ? '#3b82f6' : 'transparent',
                  color: isActive ? '#fff' : colors.muted,
                  fontSize: '14px',
                  fontWeight: 500,
                  cursor: 'pointer',
                  textAlign: 'left',
                }}
              >
                <Icon size={18} />
                {tab.label}
              </button>
            )
          })}
        </nav>
      </div>

      <div>
        {activeTab === 'profile' && (
          <div style={cardStyle}>
            <h2 style={{ color: colors.text, fontSize: '18px', fontWeight: 600, marginBottom: '24px' }}>Profile Settings</h2>
            
            <div style={{ display: 'flex', alignItems: 'center', gap: '20px', marginBottom: '32px' }}>
              <div style={{ position: 'relative' }}>
                <img src={user.avatar} alt={user.name} style={{ width: '80px', height: '80px', borderRadius: '16px', objectFit: 'cover' }} />
                <button 
                  onClick={() => setShowAvatarModal(true)}
                  style={{ 
                    position: 'absolute', 
                    bottom: '-8px', 
                    right: '-8px', 
                    width: '32px', 
                    height: '32px', 
                    borderRadius: '8px', 
                    backgroundColor: '#3b82f6', 
                    border: 'none', 
                    display: 'flex', 
                    alignItems: 'center', 
                    justifyContent: 'center', 
                    cursor: 'pointer',
                    transition: 'transform 0.2s, box-shadow 0.2s',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'scale(1.1)'
                    e.currentTarget.style.boxShadow = '0 4px 12px rgba(59, 130, 246, 0.4)'
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'scale(1)'
                    e.currentTarget.style.boxShadow = 'none'
                  }}
                >
                  <FiCamera size={14} color="#fff" />
                </button>
              </div>
              <div>
                <div style={{ color: colors.text, fontSize: '18px', fontWeight: 600 }}>{user.name}</div>
                <div style={{ color: colors.muted, fontSize: '14px' }}>{user.role}</div>
                <div style={{ color: colors.muted, fontSize: '13px', marginTop: '4px' }}>Member since January 2024</div>
                <button 
                  onClick={() => setShowAvatarModal(true)}
                  style={{ 
                    marginTop: '8px',
                    padding: '6px 12px',
                    backgroundColor: 'transparent',
                    border: `1px solid ${colors.inputBorder}`,
                    borderRadius: '6px',
                    color: colors.muted,
                    fontSize: '12px',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                  }}
                >
                  <FiUpload size={12} /> Change Avatar
                </button>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
              <div>
                <label style={{ display: 'block', color: colors.muted, fontSize: '14px', marginBottom: '8px' }}>Full Name</label>
                <input type="text" value={profileData.name} onChange={(e) => setProfileData({ ...profileData, name: e.target.value })} style={inputStyle} />
              </div>
              <div>
                <label style={{ display: 'block', color: colors.muted, fontSize: '14px', marginBottom: '8px' }}>Email</label>
                <input type="email" value={profileData.email} onChange={(e) => setProfileData({ ...profileData, email: e.target.value })} style={inputStyle} />
              </div>
              <div>
                <label style={{ display: 'block', color: colors.muted, fontSize: '14px', marginBottom: '8px' }}>Phone</label>
                <input type="tel" value={profileData.phone} onChange={(e) => setProfileData({ ...profileData, phone: e.target.value })} style={inputStyle} />
              </div>
              <div>
                <label style={{ display: 'block', color: colors.muted, fontSize: '14px', marginBottom: '8px' }}>Role</label>
                <input type="text" value={user.role} disabled style={{ ...inputStyle, opacity: 0.6, cursor: 'not-allowed' }} />
              </div>
              <div style={{ gridColumn: 'span 2' }}>
                <label style={{ display: 'block', color: colors.muted, fontSize: '14px', marginBottom: '8px' }}>Bio</label>
                <textarea value={profileData.bio} onChange={(e) => setProfileData({ ...profileData, bio: e.target.value })} rows={3} style={{ ...inputStyle, resize: 'none' }} />
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '24px' }}>
              <button onClick={handleSaveProfile} style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '12px 24px', backgroundColor: '#3b82f6', border: 'none', borderRadius: '10px', color: '#fff', fontSize: '14px', fontWeight: 600, cursor: 'pointer' }}>
                {saved ? <FiCheck size={16} /> : <FiSave size={16} />}
                {saved ? 'Saved!' : 'Save Changes'}
              </button>
            </div>
          </div>
        )}

        {activeTab === 'notifications' && (
          <div style={cardStyle}>
            <h2 style={{ color: colors.text, fontSize: '18px', fontWeight: 600, marginBottom: '24px' }}>Notification Settings</h2>
            {[
              { key: 'email', title: 'Email Notifications', desc: 'Receive notifications via email' },
              { key: 'push', title: 'Push Notifications', desc: 'Receive push notifications on your device' },
              { key: 'orders', title: 'Order Updates', desc: 'Get notified about new orders and status changes' },
              { key: 'marketing', title: 'Marketing Emails', desc: 'Receive promotional emails and offers' },
              { key: 'updates', title: 'Product Updates', desc: 'Get notified about new features and updates' },
            ].map((item, i, arr) => (
              <div key={item.key} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px 0', borderBottom: i < arr.length - 1 ? `1px solid ${colors.cardBorder}` : 'none' }}>
                <div>
                  <div style={{ color: colors.text, fontSize: '14px', fontWeight: 500 }}>{item.title}</div>
                  <div style={{ color: colors.muted, fontSize: '13px', marginTop: '2px' }}>{item.desc}</div>
                </div>
                <Toggle enabled={notifications[item.key]} onToggle={() => setNotifications({ ...notifications, [item.key]: !notifications[item.key] })} />
              </div>
            ))}
          </div>
        )}

        {activeTab === 'security' && (
          <div style={cardStyle}>
            <h2 style={{ color: colors.text, fontSize: '18px', fontWeight: 600, marginBottom: '24px' }}>Security Settings</h2>
            
            <div style={{ marginBottom: '32px' }}>
              <h3 style={{ color: colors.text, fontSize: '15px', fontWeight: 500, marginBottom: '16px' }}>Change Password</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', maxWidth: '400px' }}>
                {['Current Password', 'New Password', 'Confirm New Password'].map((label) => (
                  <div key={label}>
                    <label style={{ display: 'block', color: colors.muted, fontSize: '14px', marginBottom: '8px' }}>{label}</label>
                    <input type="password" placeholder="••••••••" style={inputStyle} />
                  </div>
                ))}
                <button style={{ alignSelf: 'flex-start', padding: '12px 24px', backgroundColor: '#3b82f6', border: 'none', borderRadius: '10px', color: '#fff', fontSize: '14px', fontWeight: 600, cursor: 'pointer' }}>
                  Update Password
                </button>
              </div>
            </div>

            <div style={{ paddingTop: '24px', borderTop: `1px solid ${colors.cardBorder}` }}>
              <h3 style={{ color: colors.text, fontSize: '15px', fontWeight: 500, marginBottom: '12px' }}>Two-Factor Authentication</h3>
              <p style={{ color: colors.muted, fontSize: '14px', marginBottom: '16px' }}>Add an extra layer of security to your account</p>
              <button style={{ padding: '12px 24px', backgroundColor: colors.inputBg, border: `1px solid ${colors.inputBorder}`, borderRadius: '10px', color: colors.text, fontSize: '14px', fontWeight: 500, cursor: 'pointer' }}>
                Enable 2FA
              </button>
            </div>
          </div>
        )}

        {activeTab === 'appearance' && (
          <div style={cardStyle}>
            <h2 style={{ color: colors.text, fontSize: '18px', fontWeight: 600, marginBottom: '24px' }}>Appearance Settings</h2>
            
            <div style={{ marginBottom: '32px' }}>
              <h3 style={{ color: colors.text, fontSize: '15px', fontWeight: 500, marginBottom: '16px' }}>Theme</h3>
              <div style={{ display: 'flex', gap: '16px' }}>
                {[
                  { mode: 'light', icon: FiSun, label: 'Light', iconColor: '#f59e0b' },
                  { mode: 'dark', icon: FiMoon, label: 'Dark', iconColor: '#6366f1' },
                ].map((item) => {
                  const Icon = item.icon
                  const isActive = theme.mode === item.mode
                  return (
                    <button
                      key={item.mode}
                      onClick={() => theme.mode !== item.mode && dispatch(toggleTheme())}
                      style={{
                        flex: 1,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '12px',
                        padding: '24px',
                        borderRadius: '12px',
                        border: `2px solid ${isActive ? '#3b82f6' : colors.inputBorder}`,
                        backgroundColor: isActive ? 'rgba(59,130,246,0.1)' : 'transparent',
                        color: colors.text,
                        fontSize: '15px',
                        fontWeight: 500,
                        cursor: 'pointer',
                      }}
                    >
                      <Icon size={22} color={item.iconColor} />
                      {item.label}
                    </button>
                  )
                })}
              </div>
            </div>

            <div>
              <h3 style={{ color: colors.text, fontSize: '15px', fontWeight: 500, marginBottom: '16px' }}>Accent Color</h3>
              <div style={{ display: 'flex', gap: '12px' }}>
                {accentColors.map((c) => (
                  <button
                    key={c.name}
                    onClick={() => dispatch(setAccentColor(c.name))}
                    style={{
                      width: '48px',
                      height: '48px',
                      borderRadius: '12px',
                      border: 'none',
                      backgroundColor: c.color,
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      boxShadow: theme.accentColor === c.name ? `0 0 0 3px ${colors.cardBg}, 0 0 0 5px ${c.color}` : 'none',
                    }}
                  >
                    {theme.accentColor === c.name && <FiCheck size={20} color="#fff" />}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'preferences' && (
          <div style={cardStyle}>
            <h2 style={{ color: colors.text, fontSize: '18px', fontWeight: 600, marginBottom: '24px' }}>Preferences</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', maxWidth: '400px' }}>
              {[
                { label: 'Language', options: ['English (US)', 'Spanish', 'French', 'German', 'Russian'] },
                { label: 'Timezone', options: ['UTC-8 (Pacific Time)', 'UTC-5 (Eastern Time)', 'UTC+0 (GMT)', 'UTC+3 (Moscow Time)'] },
                { label: 'Currency', options: ['USD ($)', 'EUR (€)', 'GBP (£)', 'RUB (₽)'] },
                { label: 'Date Format', options: ['MM/DD/YYYY', 'DD/MM/YYYY', 'YYYY-MM-DD'] },
              ].map((field) => (
                <div key={field.label}>
                  <label style={{ display: 'block', color: colors.muted, fontSize: '14px', marginBottom: '8px' }}>{field.label}</label>
                  <select style={{ ...inputStyle, cursor: 'pointer' }}>
                    {field.options.map((opt) => <option key={opt}>{opt}</option>)}
                  </select>
                </div>
              ))}
            </div>
          </div>
        )}
        </div>
      </div>

      {showAvatarModal && (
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
          }}
          onClick={() => { setShowAvatarModal(false); setAvatarPreview(null) }}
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
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
              <h3 style={{ color: colors.text, fontSize: '20px', fontWeight: 600, margin: 0 }}>Change Avatar</h3>
              <button 
                onClick={() => { setShowAvatarModal(false); setAvatarPreview(null) }}
                style={{ background: 'none', border: 'none', color: colors.muted, cursor: 'pointer', padding: '4px' }}
              >
                <FiX size={20} />
              </button>
            </div>

            <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '24px' }}>
              <div style={{ position: 'relative' }}>
                <img 
                  src={avatarPreview || user.avatar} 
                  alt="Avatar preview" 
                  style={{ 
                    width: '120px', 
                    height: '120px', 
                    borderRadius: '20px', 
                    objectFit: 'cover',
                    border: `3px solid ${colors.cardBorder}`,
                  }} 
                />
                {avatarPreview && (
                  <div style={{
                    position: 'absolute',
                    top: '-8px',
                    right: '-8px',
                    width: '24px',
                    height: '24px',
                    borderRadius: '50%',
                    backgroundColor: '#10b981',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}>
                    <FiCheck size={14} color="#fff" />
                  </div>
                )}
              </div>
            </div>

            <div 
              style={{
                border: `2px dashed ${colors.inputBorder}`,
                borderRadius: '12px',
                padding: '24px',
                textAlign: 'center',
                marginBottom: '24px',
                cursor: 'pointer',
                transition: 'border-color 0.2s, background-color 0.2s',
              }}
              onClick={() => fileInputRef.current?.click()}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = '#3b82f6'
                e.currentTarget.style.backgroundColor = isLight ? '#eff6ff' : 'rgba(59, 130, 246, 0.1)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = colors.inputBorder
                e.currentTarget.style.backgroundColor = 'transparent'
              }}
            >
              <input 
                type="file" 
                ref={fileInputRef}
                onChange={handleFileSelect}
                accept="image/*"
                style={{ display: 'none' }}
              />
              <FiUpload size={32} color={colors.muted} style={{ marginBottom: '12px' }} />
              <div style={{ color: colors.text, fontSize: '14px', fontWeight: 500, marginBottom: '4px' }}>
                Click to upload image
              </div>
              <div style={{ color: colors.muted, fontSize: '12px' }}>
                PNG, JPG, GIF up to 5MB
              </div>
            </div>

            <div style={{ marginBottom: '24px' }}>
              <div style={{ color: colors.muted, fontSize: '13px', marginBottom: '12px', fontWeight: 500 }}>
                Or choose from presets:
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(8, 1fr)', gap: '8px' }}>
                {presetAvatars.map((url, i) => (
                  <button
                    key={i}
                    onClick={() => handleAvatarFromUrl(url)}
                    style={{
                      width: '100%',
                      aspectRatio: '1',
                      padding: 0,
                      border: user.avatar === url ? '2px solid #3b82f6' : `1px solid ${colors.cardBorder}`,
                      borderRadius: '10px',
                      overflow: 'hidden',
                      cursor: 'pointer',
                      transition: 'transform 0.2s, border-color 0.2s',
                    }}
                    onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
                    onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
                  >
                    <img src={url} alt={`Avatar ${i + 1}`} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  </button>
                ))}
              </div>
            </div>

            <div style={{ display: 'flex', gap: '12px' }}>
              <button 
                onClick={() => { setShowAvatarModal(false); setAvatarPreview(null) }}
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
                }}
              >
                Cancel
              </button>
              <button 
                onClick={handleSaveAvatar}
                disabled={!avatarPreview}
                style={{
                  flex: 1,
                  padding: '12px',
                  background: avatarPreview ? 'linear-gradient(135deg, #3b82f6 0%, #6366f1 100%)' : colors.inputBg,
                  border: 'none',
                  borderRadius: '10px',
                  color: avatarPreview ? '#ffffff' : colors.muted,
                  fontSize: '14px',
                  fontWeight: 600,
                  cursor: avatarPreview ? 'pointer' : 'not-allowed',
                  opacity: avatarPreview ? 1 : 0.5,
                }}
              >
                Save Avatar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Settings
