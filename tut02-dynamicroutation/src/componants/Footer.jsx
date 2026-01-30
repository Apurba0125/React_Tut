import React from 'react'

const Footer = () => {
  return (
    <footer style={{ backgroundColor: '#2c3e50', color: '#ecf0f1', padding: '60px 20px 20px 20px', marginTop: '60px', fontFamily: 'Arial, sans-serif' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        {/* Main Footer Content */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '40px', marginBottom: '40px' }}>
          {/* About Section */}
          <div>
            <h3 style={{ fontSize: '20px', fontWeight: 'bold', marginBottom: '20px', color: '#3498db' }}>React Learning Hub</h3>
            <p style={{ lineHeight: '1.8', color: '#bdc3c7', fontSize: '14px' }}>
              A comprehensive guide to learning React fundamentals. Master components, state, props, routing, and more with practical examples and best practices.
            </p>
          </div>

          {/* Quick Links Section */}
          <div>
            <h3 style={{ fontSize: '20px', fontWeight: 'bold', marginBottom: '20px', color: '#3498db' }}>Quick Links</h3>
            <ul style={{ listStyle: 'none', padding: '0' }}>
              <li style={{ marginBottom: '12px' }}>
                <a href="#" style={{ color: '#bdc3c7', textDecoration: 'none', transition: 'color 0.3s ease' }} onMouseEnter={(e) => e.target.style.color = '#3498db'} onMouseLeave={(e) => e.target.style.color = '#bdc3c7'}>
                  Home
                </a>
              </li>
              <li style={{ marginBottom: '12px' }}>
                <a href="#" style={{ color: '#bdc3c7', textDecoration: 'none', transition: 'color 0.3s ease' }} onMouseEnter={(e) => e.target.style.color = '#3498db'} onMouseLeave={(e) => e.target.style.color = '#bdc3c7'}>
                  Components
                </a>
              </li>
              <li style={{ marginBottom: '12px' }}>
                <a href="#" style={{ color: '#bdc3c7', textDecoration: 'none', transition: 'color 0.3s ease' }} onMouseEnter={(e) => e.target.style.color = '#3498db'} onMouseLeave={(e) => e.target.style.color = '#bdc3c7'}>
                  State and Props
                </a>
              </li>
              <li style={{ marginBottom: '12px' }}>
                <a href="#" style={{ color: '#bdc3c7', textDecoration: 'none', transition: 'color 0.3s ease' }} onMouseEnter={(e) => e.target.style.color = '#3498db'} onMouseLeave={(e) => e.target.style.color = '#bdc3c7'}>
                  Routing
                </a>
              </li>
            </ul>
          </div>

          {/* Learning Topics Section */}
          <div>
            <h3 style={{ fontSize: '20px', fontWeight: 'bold', marginBottom: '20px', color: '#3498db' }}>Topics</h3>
            <ul style={{ listStyle: 'none', padding: '0' }}>
              <li style={{ marginBottom: '12px' }}>
                <a href="#" style={{ color: '#bdc3c7', textDecoration: 'none', transition: 'color 0.3s ease' }} onMouseEnter={(e) => e.target.style.color = '#3498db'} onMouseLeave={(e) => e.target.style.color = '#bdc3c7'}>
                  Hooks
                </a>
              </li>
              <li style={{ marginBottom: '12px' }}>
                <a href="#" style={{ color: '#bdc3c7', textDecoration: 'none', transition: 'color 0.3s ease' }} onMouseEnter={(e) => e.target.style.color = '#3498db'} onMouseLeave={(e) => e.target.style.color = '#bdc3c7'}>
                  Map and List Rendering
                </a>
              </li>
              <li style={{ marginBottom: '12px' }}>
                <a href="#" style={{ color: '#bdc3c7', textDecoration: 'none', transition: 'color 0.3s ease' }} onMouseEnter={(e) => e.target.style.color = '#3498db'} onMouseLeave={(e) => e.target.style.color = '#bdc3c7'}>
                  Styling
                </a>
              </li>
              <li style={{ marginBottom: '12px' }}>
                <a href="#" style={{ color: '#bdc3c7', textDecoration: 'none', transition: 'color 0.3s ease' }} onMouseEnter={(e) => e.target.style.color = '#3498db'} onMouseLeave={(e) => e.target.style.color = '#bdc3c7'}>
                  API Calls
                </a>
              </li>
            </ul>
          </div>

          {/* Resources Section */}
          <div>
            <h3 style={{ fontSize: '20px', fontWeight: 'bold', marginBottom: '20px', color: '#3498db' }}>Resources</h3>
            <ul style={{ listStyle: 'none', padding: '0' }}>
              <li style={{ marginBottom: '12px' }}>
                <a href="#" style={{ color: '#bdc3c7', textDecoration: 'none', transition: 'color 0.3s ease' }} onMouseEnter={(e) => e.target.style.color = '#3498db'} onMouseLeave={(e) => e.target.style.color = '#bdc3c7'}>
                  Documentation
                </a>
              </li>
              <li style={{ marginBottom: '12px' }}>
                <a href="#" style={{ color: '#bdc3c7', textDecoration: 'none', transition: 'color 0.3s ease' }} onMouseEnter={(e) => e.target.style.color = '#3498db'} onMouseLeave={(e) => e.target.style.color = '#bdc3c7'}>
                  Tutorials
                </a>
              </li>
              <li style={{ marginBottom: '12px' }}>
                <a href="#" style={{ color: '#bdc3c7', textDecoration: 'none', transition: 'color 0.3s ease' }} onMouseEnter={(e) => e.target.style.color = '#3498db'} onMouseLeave={(e) => e.target.style.color = '#bdc3c7'}>
                  Best Practices
                </a>
              </li>
              <li style={{ marginBottom: '12px' }}>
                <a href="#" style={{ color: '#bdc3c7', textDecoration: 'none', transition: 'color 0.3s ease' }} onMouseEnter={(e) => e.target.style.color = '#3498db'} onMouseLeave={(e) => e.target.style.color = '#bdc3c7'}>
                  FAQ
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider Line */}
        <div style={{ borderTop: '1px solid #34495e', paddingTop: '30px', marginTop: '30px' }}>
          {/* Social Links */}
          <div style={{ display: 'flex', justifyContent: 'center', gap: '30px', marginBottom: '30px' }}>
            <a href="#" style={{ color: '#3498db', fontSize: '20px', transition: 'transform 0.3s ease' }} onMouseEnter={(e) => e.target.style.transform = 'scale(1.2)'} onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}>
              Facebook
            </a>
            <a href="#" style={{ color: '#3498db', fontSize: '20px', transition: 'transform 0.3s ease' }} onMouseEnter={(e) => e.target.style.transform = 'scale(1.2)'} onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}>
              Twitter
            </a>
            <a href="#" style={{ color: '#3498db', fontSize: '20px', transition: 'transform 0.3s ease' }} onMouseEnter={(e) => e.target.style.transform = 'scale(1.2)'} onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}>
              LinkedIn
            </a>
            <a href="#" style={{ color: '#3498db', fontSize: '20px', transition: 'transform 0.3s ease' }} onMouseEnter={(e) => e.target.style.transform = 'scale(1.2)'} onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}>
              GitHub
            </a>
          </div>

          {/* Bottom Footer */}
          <div style={{ textAlign: 'center', borderTop: '1px solid #34495e', paddingTop: '20px' }}>
            <p style={{ color: '#95a5a6', fontSize: '14px', margin: '10px 0' }}>
              Copyright 2026 React Learning Hub. All rights reserved.
            </p>
            <div style={{ display: 'flex', justifyContent: 'center', gap: '30px', marginTop: '15px', fontSize: '14px' }}>
              <a href="#" style={{ color: '#bdc3c7', textDecoration: 'none', transition: 'color 0.3s ease' }} onMouseEnter={(e) => e.target.style.color = '#3498db'} onMouseLeave={(e) => e.target.style.color = '#bdc3c7'}>
                Privacy Policy
              </a>
              <span style={{ color: '#34495e' }}>|</span>
              <a href="#" style={{ color: '#bdc3c7', textDecoration: 'none', transition: 'color 0.3s ease' }} onMouseEnter={(e) => e.target.style.color = '#3498db'} onMouseLeave={(e) => e.target.style.color = '#bdc3c7'}>
                Terms of Service
              </a>
              <span style={{ color: '#34495e' }}>|</span>
              <a href="#" style={{ color: '#bdc3c7', textDecoration: 'none', transition: 'color 0.3s ease' }} onMouseEnter={(e) => e.target.style.color = '#3498db'} onMouseLeave={(e) => e.target.style.color = '#bdc3c7'}>
                Contact Us
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer