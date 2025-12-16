import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { FiMail, FiLock, FiEye, FiEyeOff, FiArrowRight } from 'react-icons/fi'
import { loginStart, loginSuccess, loginFailure, clearError } from '../../store/authSlice.jsx'
import { setUser } from '../../store/userSlice.jsx'

const Login = ({ onSwitchToRegister }) => {
  const dispatch = useDispatch()
  const { error, loading } = useSelector(state => state.auth)
  const [formData, setFormData] = useState({ email: '', password: '' })
  const [showPassword, setShowPassword] = useState(false)
  const [rememberMe, setRememberMe] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    dispatch(loginStart())

    setTimeout(() => {
      if (formData.email === 'admin@bizboard.com' && formData.password === 'admin123') {
        const userData = {
          id: 1,
          name: 'Olivia Brooks',
          email: formData.email,
          role: 'Admin',
          avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=face',
        }
        dispatch(loginSuccess(userData))
        dispatch(setUser(userData))
      } else if (formData.email && formData.password.length >= 6) {
        const userName = formData.email.split('@')[0]
        const userData = {
          id: 2,
          name: userName.charAt(0).toUpperCase() + userName.slice(1),
          email: formData.email,
          role: 'User',
          avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(userName)}&background=3b82f6&color=fff&size=100`,
        }
        dispatch(loginSuccess(userData))
        dispatch(setUser(userData))
      } else {
        dispatch(loginFailure('Invalid email or password. Try admin@bizboard.com / admin123'))
      }
    }, 1000)
  }

  const handleGoogleLogin = () => {
    dispatch(loginFailure('Google authentication is not available. Please use email and password.'))
  }

  const handleGithubLogin = () => {
    dispatch(loginFailure('GitHub authentication is not available. Please use email and password.'))
  }

  const styles = {
    container: {
      minHeight: '100vh',
      width: '100%',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '24px',
      backgroundColor: '#09090b',
    },
    card: {
      width: '100%',
      maxWidth: '400px',
      backgroundColor: '#111113',
      borderRadius: '16px',
      padding: '32px',
      border: '1px solid #1f1f23',
    },
    header: {
      textAlign: 'center',
      marginBottom: '32px',
    },
    logo: {
      fontSize: '28px',
      fontWeight: 700,
      color: '#ffffff',
      margin: 0,
    },
    logoAccent: {
      color: '#3b82f6',
    },
    subtitle: {
      color: '#71717a',
      fontSize: '14px',
      marginTop: '8px',
    },
    error: {
      backgroundColor: 'rgba(239, 68, 68, 0.1)',
      border: '1px solid rgba(239, 68, 68, 0.3)',
      borderRadius: '10px',
      padding: '12px 16px',
      marginBottom: '24px',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
    },
    errorText: {
      color: '#f87171',
      fontSize: '14px',
    },
    errorClose: {
      background: 'none',
      border: 'none',
      color: '#fca5a5',
      cursor: 'pointer',
      fontSize: '18px',
    },
    fieldGroup: {
      marginBottom: '20px',
    },
    label: {
      display: 'block',
      color: '#a1a1aa',
      fontSize: '14px',
      fontWeight: 500,
      marginBottom: '8px',
    },
    inputWrapper: {
      position: 'relative',
    },
    inputIcon: {
      position: 'absolute',
      left: '14px',
      top: '50%',
      transform: 'translateY(-50%)',
      color: '#52525b',
    },
    input: {
      width: '100%',
      padding: '14px 14px 14px 44px',
      backgroundColor: '#18181b',
      border: '1px solid #27272a',
      borderRadius: '10px',
      color: '#ffffff',
      fontSize: '14px',
      outline: 'none',
    },
    inputWithBtn: {
      paddingRight: '44px',
    },
    eyeBtn: {
      position: 'absolute',
      right: '14px',
      top: '50%',
      transform: 'translateY(-50%)',
      background: 'none',
      border: 'none',
      color: '#52525b',
      cursor: 'pointer',
      padding: '4px',
    },
    row: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: '24px',
    },
    checkboxLabel: {
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
      cursor: 'pointer',
    },
    checkbox: {
      width: '18px',
      height: '18px',
      borderRadius: '4px',
      border: '2px solid #3f3f46',
      backgroundColor: 'transparent',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      cursor: 'pointer',
    },
    checkboxChecked: {
      backgroundColor: '#3b82f6',
      borderColor: '#3b82f6',
    },
    checkboxText: {
      color: '#a1a1aa',
      fontSize: '14px',
    },
    forgotLink: {
      background: 'none',
      border: 'none',
      color: '#3b82f6',
      fontSize: '14px',
      cursor: 'pointer',
    },
    submitBtn: {
      width: '100%',
      padding: '14px',
      backgroundColor: '#3b82f6',
      border: 'none',
      borderRadius: '10px',
      color: '#ffffff',
      fontSize: '15px',
      fontWeight: 600,
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '8px',
    },
    submitBtnDisabled: {
      opacity: 0.6,
      cursor: 'not-allowed',
    },
    spinner: {
      width: '20px',
      height: '20px',
      border: '2px solid rgba(255,255,255,0.3)',
      borderTopColor: '#ffffff',
      borderRadius: '50%',
      animation: 'spin 1s linear infinite',
    },
    switchText: {
      textAlign: 'center',
      marginTop: '24px',
      color: '#71717a',
      fontSize: '14px',
    },
    switchLink: {
      background: 'none',
      border: 'none',
      color: '#3b82f6',
      fontWeight: 500,
      cursor: 'pointer',
    },
    divider: {
      display: 'flex',
      alignItems: 'center',
      gap: '16px',
      margin: '24px 0',
    },
    dividerLine: {
      flex: 1,
      height: '1px',
      backgroundColor: '#27272a',
    },
    dividerText: {
      color: '#52525b',
      fontSize: '12px',
    },
    socialBtns: {
      display: 'flex',
      gap: '12px',
    },
    socialBtn: {
      flex: 1,
      padding: '12px',
      backgroundColor: '#18181b',
      border: '1px solid #27272a',
      borderRadius: '10px',
      color: '#ffffff',
      fontSize: '14px',
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '8px',
    },
    demo: {
      textAlign: 'center',
      marginTop: '24px',
      color: '#52525b',
      fontSize: '12px',
    },
  }

  return (
    <div style={styles.container}>
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
      <div style={styles.card}>
        <div style={styles.header}>
          <h1 style={styles.logo}>
            <span style={styles.logoAccent}>Biz</span>Board
          </h1>
          <p style={styles.subtitle}>Welcome back! Sign in to continue.</p>
        </div>

        {error && (
          <div style={styles.error}>
            <span style={styles.errorText}>{error}</span>
            <button onClick={() => dispatch(clearError())} style={styles.errorClose}>×</button>
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div style={styles.fieldGroup}>
            <label style={styles.label}>Email Address</label>
            <div style={styles.inputWrapper}>
              <FiMail style={styles.inputIcon} size={18} />
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="Enter your email"
                required
                style={styles.input}
              />
            </div>
          </div>

          <div style={styles.fieldGroup}>
            <label style={styles.label}>Password</label>
            <div style={styles.inputWrapper}>
              <FiLock style={styles.inputIcon} size={18} />
              <input
                type={showPassword ? 'text' : 'password'}
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                placeholder="Enter your password"
                required
                style={{ ...styles.input, ...styles.inputWithBtn }}
              />
              <button type="button" onClick={() => setShowPassword(!showPassword)} style={styles.eyeBtn}>
                {showPassword ? <FiEyeOff size={18} /> : <FiEye size={18} />}
              </button>
            </div>
          </div>

          <div style={styles.row}>
            <label style={styles.checkboxLabel} onClick={() => setRememberMe(!rememberMe)}>
              <div style={{ ...styles.checkbox, ...(rememberMe ? styles.checkboxChecked : {}) }}>
                {rememberMe && (
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                )}
              </div>
              <span style={styles.checkboxText}>Remember me</span>
            </label>
            <button type="button" style={styles.forgotLink}>Forgot password?</button>
          </div>

          <button
            type="submit"
            disabled={loading}
            style={{ ...styles.submitBtn, ...(loading ? styles.submitBtnDisabled : {}) }}
          >
            {loading ? <div style={styles.spinner} /> : (<>Sign In <FiArrowRight size={18} /></>)}
          </button>
        </form>

        <p style={styles.switchText}>
          Don't have an account?{' '}
          <button onClick={onSwitchToRegister} style={styles.switchLink}>Sign up</button>
        </p>

        <div style={styles.divider}>
          <div style={styles.dividerLine} />
          <span style={styles.dividerText}>Or continue with</span>
          <div style={styles.dividerLine} />
        </div>

        <div style={styles.socialBtns}>
          <button onClick={handleGoogleLogin} disabled={loading} style={styles.socialBtn}>
            <svg width="18" height="18" viewBox="0 0 24 24">
              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
            </svg>
            Google
          </button>
          <button onClick={handleGithubLogin} disabled={loading} style={styles.socialBtn}>
            <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
            </svg>
            GitHub
          </button>
        </div>

        <p style={styles.demo}>Demo: admin@bizboard.com / admin123</p>
      </div>
    </div>
  )
}

export default Login
