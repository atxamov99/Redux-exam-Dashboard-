import React, { useState } from 'react'
import { useSelector } from 'react-redux'
import { FiSearch, FiBook, FiMessageCircle, FiMail, FiPhone, FiChevronRight, FiChevronDown, FiHelpCircle } from 'react-icons/fi'

const HelpCenter = () => {
  const theme = useSelector(state => state.theme.mode)
  const [searchQuery, setSearchQuery] = useState('')
  const [expandedFaq, setExpandedFaq] = useState(null)

  const isLight = theme === 'light'
  
  const colors = {
    cardBg: isLight ? '#ffffff' : '#18181b',
    cardBorder: isLight ? '#e5e7eb' : '#27272a',
    text: isLight ? '#111827' : '#ffffff',
    muted: isLight ? '#6b7280' : '#a1a1aa',
    dim: isLight ? '#9ca3af' : '#71717a',
    inputBg: isLight ? '#f3f4f6' : '#27272a',
    inputBorder: isLight ? '#d1d5db' : '#3f3f46',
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
    padding: '24px',
  }

  const categories = [
    { icon: FiBook, title: 'Getting Started', desc: 'Learn the basics', articles: 12 },
    { icon: FiMessageCircle, title: 'Account & Billing', desc: 'Manage your account', articles: 8 },
    { icon: FiHelpCircle, title: 'Troubleshooting', desc: 'Common issues', articles: 15 },
  ]

  const faqs = [
    { q: 'How do I reset my password?', a: 'Go to Settings > Security > Change Password. Enter your current password and then your new password twice to confirm.' },
    { q: 'How do I export my data?', a: 'Navigate to any data table and click the Export button in the top right corner. You can export as CSV or Excel.' },
    { q: 'Can I change my subscription plan?', a: 'Yes, go to Settings > Billing > Change Plan. You can upgrade or downgrade at any time.' },
    { q: 'How do I add team members?', a: 'Go to Settings > Team > Invite Members. Enter their email address and select their role.' },
    { q: 'Is my data secure?', a: 'Yes, we use industry-standard encryption and security practices. All data is encrypted at rest and in transit.' },
  ]

  return (
    <div style={containerStyle}>
      <div style={{ textAlign: 'center', marginBottom: '32px' }}>
        <h1 style={{ color: colors.text, fontSize: '28px', fontWeight: 700, margin: '0 0 8px 0' }}>How can we help?</h1>
        <p style={{ color: colors.muted, fontSize: '16px', margin: 0 }}>Search our knowledge base or browse categories below</p>
        <div style={{ position: 'relative', maxWidth: '500px', margin: '24px auto 0' }}>
          <FiSearch style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: colors.dim }} size={20} />
          <input
            type="text"
            placeholder="Search for help..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            style={{
              width: '100%',
              padding: '14px 16px 14px 48px',
              backgroundColor: colors.inputBg,
              border: `1px solid ${colors.inputBorder}`,
              borderRadius: '12px',
              color: colors.text,
              fontSize: '15px',
              outline: 'none',
            }}
          />
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px', marginBottom: '32px' }}>
        {categories.map((cat, i) => {
          const Icon = cat.icon
          return (
            <div key={i} style={{ ...cardStyle, cursor: 'pointer', transition: 'transform 0.2s' }}>
              <div style={{
                width: '48px',
                height: '48px',
                borderRadius: '12px',
                backgroundColor: '#3b82f620',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: '16px',
              }}>
                <Icon size={24} color="#3b82f6" />
              </div>
              <div style={{ color: colors.text, fontSize: '16px', fontWeight: 600, marginBottom: '4px' }}>{cat.title}</div>
              <div style={{ color: colors.muted, fontSize: '14px', marginBottom: '12px' }}>{cat.desc}</div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <span style={{ color: colors.dim, fontSize: '13px' }}>{cat.articles} articles</span>
                <FiChevronRight size={16} color={colors.dim} />
              </div>
            </div>
          )
        })}
      </div>

      <div style={cardStyle}>
        <h2 style={{ color: colors.text, fontSize: '18px', fontWeight: 600, margin: '0 0 20px 0' }}>Frequently Asked Questions</h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {faqs.map((faq, i) => (
            <div
              key={i}
              style={{
                backgroundColor: colors.inputBg,
                borderRadius: '10px',
                overflow: 'hidden',
              }}
            >
              <button
                onClick={() => setExpandedFaq(expandedFaq === i ? null : i)}
                style={{
                  width: '100%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '16px',
                  backgroundColor: 'transparent',
                  border: 'none',
                  color: colors.text,
                  fontSize: '15px',
                  fontWeight: 500,
                  cursor: 'pointer',
                  textAlign: 'left',
                }}
              >
                {faq.q}
                {expandedFaq === i ? <FiChevronDown size={18} /> : <FiChevronRight size={18} />}
              </button>
              {expandedFaq === i && (
                <div style={{ padding: '0 16px 16px', color: colors.muted, fontSize: '14px', lineHeight: 1.6 }}>
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginTop: '24px' }}>
        <div style={cardStyle}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
            <div style={{
              width: '40px',
              height: '40px',
              borderRadius: '10px',
              backgroundColor: '#10b98120',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}>
              <FiMail size={20} color="#10b981" />
            </div>
            <div>
              <div style={{ color: colors.text, fontSize: '15px', fontWeight: 600 }}>Email Support</div>
              <div style={{ color: colors.muted, fontSize: '13px' }}>support@bizboard.com</div>
            </div>
          </div>
          <p style={{ color: colors.muted, fontSize: '14px', margin: 0 }}>Get help via email within 24 hours</p>
        </div>
        <div style={cardStyle}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
            <div style={{
              width: '40px',
              height: '40px',
              borderRadius: '10px',
              backgroundColor: '#8b5cf620',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}>
              <FiPhone size={20} color="#8b5cf6" />
            </div>
            <div>
              <div style={{ color: colors.text, fontSize: '15px', fontWeight: 600 }}>Phone Support</div>
              <div style={{ color: colors.muted, fontSize: '13px' }}>+1 (555) 123-4567</div>
            </div>
          </div>
          <p style={{ color: colors.muted, fontSize: '14px', margin: 0 }}>Available Mon-Fri, 9am-5pm EST</p>
        </div>
      </div>
    </div>
  )
}

export default HelpCenter
