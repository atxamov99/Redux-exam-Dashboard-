import React, { useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { FiSearch, FiPlus, FiMoreVertical, FiEdit2, FiTrash2, FiEye } from 'react-icons/fi'

const Products = () => {
  const theme = useSelector(state => state.theme.mode)
  const products = useSelector(state => state.products)
  const [searchQuery, setSearchQuery] = useState('')
  const [categoryFilter, setCategoryFilter] = useState('all')
  const [activeMenu, setActiveMenu] = useState(null)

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
    padding: '20px',
  }

  const categories = [...new Set(products.items.map(p => p.category))]
  
  const filteredProducts = products.items.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory = categoryFilter === 'all' || p.category === categoryFilter
    return matchesSearch && matchesCategory
  })

  return (
    <div style={containerStyle}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px', marginBottom: '24px' }}>
        <div style={cardStyle}>
          <div style={{ color: colors.muted, fontSize: '13px', marginBottom: '4px' }}>Total Products</div>
          <div style={{ color: colors.text, fontSize: '28px', fontWeight: 700 }}>{products.stats.totalProducts}</div>
          <div style={{ color: '#10b981', fontSize: '12px', marginTop: '4px' }}>+5 this month</div>
        </div>
        <div style={cardStyle}>
          <div style={{ color: colors.muted, fontSize: '13px', marginBottom: '4px' }}>Active</div>
          <div style={{ color: '#10b981', fontSize: '28px', fontWeight: 700 }}>{products.stats.activeProducts}</div>
          <div style={{ height: '4px', backgroundColor: '#10b981', borderRadius: '2px', marginTop: '8px' }} />
        </div>
        <div style={cardStyle}>
          <div style={{ color: colors.muted, fontSize: '13px', marginBottom: '4px' }}>Low Stock</div>
          <div style={{ color: '#f59e0b', fontSize: '28px', fontWeight: 700 }}>{products.stats.lowStock}</div>
          <div style={{ height: '4px', backgroundColor: '#f59e0b', borderRadius: '2px', marginTop: '8px', width: '30%' }} />
        </div>
        <div style={cardStyle}>
          <div style={{ color: colors.muted, fontSize: '13px', marginBottom: '4px' }}>Total Sales</div>
          <div style={{ color: colors.text, fontSize: '28px', fontWeight: 700 }}>{products.stats.totalSales.toLocaleString()}</div>
          <div style={{ color: '#10b981', fontSize: '12px', marginTop: '4px' }}>+12% vs last month</div>
        </div>
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <h2 style={{ color: colors.text, fontSize: '18px', fontWeight: 600, margin: 0 }}>Products</h2>
        <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
          <div style={{ position: 'relative' }}>
            <FiSearch style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: colors.dim }} size={16} />
            <input
              type="text"
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{
                padding: '10px 12px 10px 36px',
                backgroundColor: colors.inputBg,
                border: `1px solid ${colors.inputBorder}`,
                borderRadius: '8px',
                color: colors.text,
                fontSize: '14px',
                width: '200px',
                outline: 'none',
              }}
            />
          </div>
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            style={{
              padding: '10px 12px',
              backgroundColor: colors.inputBg,
              border: `1px solid ${colors.inputBorder}`,
              borderRadius: '8px',
              color: colors.text,
              fontSize: '14px',
              cursor: 'pointer',
              outline: 'none',
            }}
          >
            <option value="all">All Categories</option>
            {categories.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
          <button style={{
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            padding: '10px 16px',
            backgroundColor: '#3b82f6',
            border: 'none',
            borderRadius: '8px',
            color: '#ffffff',
            fontSize: '14px',
            fontWeight: 500,
            cursor: 'pointer',
          }}>
            <FiPlus size={16} /> Add Product
          </button>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px' }}>
        {filteredProducts.map((product) => (
          <div key={product.id} style={{ ...cardStyle, position: 'relative' }}>
            <button
              onClick={() => setActiveMenu(activeMenu === product.id ? null : product.id)}
              style={{
                position: 'absolute',
                top: '12px',
                right: '12px',
                background: 'none',
                border: 'none',
                color: colors.muted,
                cursor: 'pointer',
                padding: '4px',
              }}
            >
              <FiMoreVertical size={16} />
            </button>
            {activeMenu === product.id && (
              <div style={{
                position: 'absolute',
                right: '12px',
                top: '36px',
                backgroundColor: colors.cardBg,
                border: `1px solid ${colors.cardBorder}`,
                borderRadius: '8px',
                boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
                zIndex: 10,
                overflow: 'hidden',
              }}>
                <button style={{ width: '100%', display: 'flex', alignItems: 'center', gap: '8px', padding: '10px 12px', border: 'none', backgroundColor: 'transparent', color: colors.text, fontSize: '13px', cursor: 'pointer' }}>
                  <FiEye size={14} /> View
                </button>
                <button style={{ width: '100%', display: 'flex', alignItems: 'center', gap: '8px', padding: '10px 12px', border: 'none', backgroundColor: 'transparent', color: colors.text, fontSize: '13px', cursor: 'pointer' }}>
                  <FiEdit2 size={14} /> Edit
                </button>
                <button style={{ width: '100%', display: 'flex', alignItems: 'center', gap: '8px', padding: '10px 12px', border: 'none', backgroundColor: 'transparent', color: '#ef4444', fontSize: '13px', cursor: 'pointer' }}>
                  <FiTrash2 size={14} /> Delete
                </button>
              </div>
            )}
            <img
              src={product.image}
              alt={product.name}
              style={{ width: '100%', height: '140px', objectFit: 'cover', borderRadius: '8px', marginBottom: '12px' }}
            />
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '8px' }}>
              <div>
                <div style={{ color: colors.text, fontSize: '15px', fontWeight: 600 }}>{product.name}</div>
                <div style={{ color: colors.dim, fontSize: '12px' }}>{product.category}</div>
              </div>
              <span style={{
                padding: '2px 8px',
                borderRadius: '12px',
                backgroundColor: product.status === 'active' ? 'rgba(16, 185, 129, 0.15)' : 'rgba(113, 113, 122, 0.15)',
                color: product.status === 'active' ? '#10b981' : colors.dim,
                fontSize: '11px',
                fontWeight: 500,
              }}>{product.status}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '12px', paddingTop: '12px', borderTop: `1px solid ${colors.cardBorder}` }}>
              <div style={{ color: colors.text, fontSize: '18px', fontWeight: 700 }}>${product.price}</div>
              <div style={{ color: colors.muted, fontSize: '13px' }}>{product.sales} sold</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Products
