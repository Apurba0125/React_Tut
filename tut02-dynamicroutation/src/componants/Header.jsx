import React from 'react'
import { Link } from 'react-router-dom'

const Header = () => {
  return (
    <header style={{ backgroundColor: '#2c3e50', padding: '15px 20px', boxShadow: '0 4px 12px rgba(0,0,0,0.15)', position: 'sticky', top: '0', zIndex: '1000', fontFamily: 'Arial, sans-serif' }}>
      <nav style={{ maxWidth: '1200px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        {/* Logo Section */}
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '10px', textDecoration: 'none', transition: 'transform 0.3s ease' }} onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.05)'} onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}>
          <div style={{ width: '50px', height: '50px', backgroundColor: '#3498db', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '28px', fontWeight: 'bold', color: '#ffffff' }}>
            ⚛️
          </div>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <span style={{ fontSize: '22px', fontWeight: 'bold', color: '#ffffff' }}>React Hub</span>
            <span style={{ fontSize: '11px', color: '#3498db', fontWeight: '500' }}>Learning Platform</span>
          </div>
        </Link>

        {/* Navigation Links */}
        <ul style={{ display: 'flex', listStyle: 'none', gap: '30px', padding: '0', margin: '0', alignItems: 'center' }}>
          <li>
            <Link to="/" style={{ color: '#ecf0f1', textDecoration: 'none', fontSize: '16px', fontWeight: '500', padding: '8px 16px', borderRadius: '5px', transition: 'all 0.3s ease', display: 'block' }} onMouseEnter={(e) => { e.target.style.backgroundColor = '#3498db'; e.target.style.color = '#ffffff'; }} onMouseLeave={(e) => { e.target.style.backgroundColor = 'transparent'; e.target.style.color = '#ecf0f1'; }}>
              Home
            </Link>
          </li>
          <li>
            <Link to="/Componants" style={{ color: '#ecf0f1', textDecoration: 'none', fontSize: '16px', fontWeight: '500', padding: '8px 16px', borderRadius: '5px', transition: 'all 0.3s ease', display: 'block' }} onMouseEnter={(e) => { e.target.style.backgroundColor = '#3498db'; e.target.style.color = '#ffffff'; }} onMouseLeave={(e) => { e.target.style.backgroundColor = 'transparent'; e.target.style.color = '#ecf0f1'; }}>
              Components
            </Link>
          </li>
          <li>
            <Link to="/Routing" style={{ color: '#ecf0f1', textDecoration: 'none', fontSize: '16px', fontWeight: '500', padding: '8px 16px', borderRadius: '5px', transition: 'all 0.3s ease', display: 'block' }} onMouseEnter={(e) => { e.target.style.backgroundColor = '#3498db'; e.target.style.color = '#ffffff'; }} onMouseLeave={(e) => { e.target.style.backgroundColor = 'transparent'; e.target.style.color = '#ecf0f1'; }}>
              Routing
            </Link>
          </li>
          <li>
            <Link to="/IE" style={{ color: '#ecf0f1', textDecoration: 'none', fontSize: '16px', fontWeight: '500', padding: '8px 16px', borderRadius: '5px', transition: 'all 0.3s ease', display: 'block' }} onMouseEnter={(e) => { e.target.style.backgroundColor = '#3498db'; e.target.style.color = '#ffffff'; }} onMouseLeave={(e) => { e.target.style.backgroundColor = 'transparent'; e.target.style.color = '#ecf0f1'; }}>
              Import/Export
            </Link>
          </li>
          <li>
            <Link to="/Javascriptxml" style={{ color: '#ecf0f1', textDecoration: 'none', fontSize: '16px', fontWeight: '500', padding: '8px 16px', borderRadius: '5px', transition: 'all 0.3s ease', display: 'block' }} onMouseEnter={(e) => { e.target.style.backgroundColor = '#3498db'; e.target.style.color = '#ffffff'; }} onMouseLeave={(e) => { e.target.style.backgroundColor = 'transparent'; e.target.style.color = '#ecf0f1'; }}>
              JSX
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  )
}

export default Header