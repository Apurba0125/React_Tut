import React from 'react'

const Routing = () => {
  return (
    <div style={{ padding: '40px 20px', maxWidth: '1200px', margin: '0 auto', fontFamily: 'Arial, sans-serif', backgroundColor: '#f8f9fa', minHeight: '100vh' }}>
      <h1 style={{ fontSize: '48px', fontWeight: 'bold', color: '#2c3e50', textAlign: 'center', marginBottom: '40px', textShadow: '2px 2px 4px rgba(0,0,0,0.1)' }}>Routing in React</h1>

      <div style={{ backgroundColor: '#ffffff', padding: '30px', borderRadius: '8px', marginBottom: '30px', boxShadow: '0 2px 10px rgba(0,0,0,0.05)' }}>
        <h2 style={{ fontSize: '32px', color: '#34495e', marginBottom: '20px', borderLeft: '4px solid #3498db', paddingLeft: '15px' }}>What is Routing?</h2>
        <p style={{ lineHeight: '1.8', color: '#555', marginBottom: '15px', fontSize: '16px' }}>In React, routing determines which component displays based on the current URL. It enables navigation between different views or pages in your single-page application without requiring a full page reload.</p>
      </div>

      <div style={{ backgroundColor: '#ffffff', padding: '30px', borderRadius: '8px', marginBottom: '30px', boxShadow: '0 2px 10px rgba(0,0,0,0.05)' }}>
        <h2 style={{ fontSize: '32px', color: '#34495e', marginBottom: '20px', borderLeft: '4px solid #3498db', paddingLeft: '15px' }}>Types of Routing</h2>
        
        <h3 style={{ fontSize: '24px', color: '#2980b9', marginTop: '25px', marginBottom: '15px' }}>1. Static Routing</h3>
        <p style={{ lineHeight: '1.8', color: '#555', marginBottom: '15px', fontSize: '16px' }}>Static routing uses predefined, fixed routes that you set up in advance. Each route path is hardcoded and doesn't change based on dynamic data.</p>
        
        <div style={{ backgroundColor: '#2c3e50', color: '#ecf0f1', padding: '15px', borderRadius: '8px', overflow: 'auto', marginBottom: '20px', fontFamily: "'Courier New', monospace", fontSize: '14px', lineHeight: '1.6' }}>
{`import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import About from './pages/About';
import Contact from './pages/Contact';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;`}
        </div>
        <p style={{ lineHeight: '1.8', color: '#555', marginBottom: '15px', fontSize: '16px' }}>In this example, /, /about, and /contact are static routes. They're defined once and remain the same regardless of what data your app has.</p>

        <h3 style={{ fontSize: '24px', color: '#2980b9', marginTop: '25px', marginBottom: '15px' }}>2. Dynamic Routing</h3>
        <p style={{ lineHeight: '1.8', color: '#555', marginBottom: '15px', fontSize: '16px' }}>Dynamic routing creates routes that are generated based on data or parameters. The route path contains variables that can change based on user input or data from an API.</p>
        
        <div style={{ backgroundColor: '#2c3e50', color: '#ecf0f1', padding: '15px', borderRadius: '8px', overflow: 'auto', marginBottom: '20px', fontFamily: "'Courier New', monospace", fontSize: '14px', lineHeight: '1.6' }}>
{`import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import UserProfile from './pages/UserProfile';
import ProductDetail from './pages/ProductDetail';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/user/:id" element={<UserProfile />} />
        <Route path="/product/:productId" element={<ProductDetail />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;`}
        </div>
        <p style={{ lineHeight: '1.8', color: '#555', marginBottom: '15px', fontSize: '16px' }}>Here, /user/:id and /product/:productId are dynamic routes. The :id and :productId are URL parameters that can vary. When a user visits /user/123, the UserProfile component receives id=123 as a parameter.</p>
      </div>

      <div style={{ backgroundColor: '#ffffff', padding: '30px', borderRadius: '8px', marginBottom: '30px', boxShadow: '0 2px 10px rgba(0,0,0,0.05)' }}>
        <h2 style={{ fontSize: '32px', color: '#34495e', marginBottom: '20px', borderLeft: '4px solid #3498db', paddingLeft: '15px' }}>Accessing URL Parameters</h2>
        <p style={{ lineHeight: '1.8', color: '#555', marginBottom: '15px', fontSize: '16px' }}>To access these parameters inside a component, use the useParams hook:</p>
        
        <div style={{ backgroundColor: '#2c3e50', color: '#ecf0f1', padding: '15px', borderRadius: '8px', overflow: 'auto', marginBottom: '20px', fontFamily: "'Courier New', monospace", fontSize: '14px', lineHeight: '1.6' }}>
{`import { useParams } from 'react-router-dom';

function UserProfile() {
  const { id } = useParams();
  
  return <div>User ID: {id}</div>;
}

export default UserProfile;`}
        </div>
      </div>

      <div style={{ backgroundColor: '#ffffff', padding: '30px', borderRadius: '8px', marginBottom: '30px', boxShadow: '0 2px 10px rgba(0,0,0,0.05)' }}>
        <h2 style={{ fontSize: '32px', color: '#34495e', marginBottom: '20px', borderLeft: '4px solid #3498db', paddingLeft: '15px' }}>Key Differences</h2>
        <ul style={{ marginLeft: '30px', marginBottom: '15px' }}>
          <li style={{ marginBottom: '15px', lineHeight: '1.8', color: '#555', fontSize: '16px' }}>
            <span style={{ fontWeight: 'bold', color: '#2980b9' }}>Static routes</span> are fixed paths you define upfront
          </li>
          <li style={{ marginBottom: '15px', lineHeight: '1.8', color: '#555', fontSize: '16px' }}>
            <span style={{ fontWeight: 'bold', color: '#2980b9' }}>Dynamic routes</span> use URL parameters (like :id) to create flexible routes that adapt to different data or user selections
          </li>
          <li style={{ marginBottom: '15px', lineHeight: '1.8', color: '#555', fontSize: '16px' }}>
            Static routes are best for fixed pages like Home, About, Contact
          </li>
          <li style={{ marginBottom: '15px', lineHeight: '1.8', color: '#555', fontSize: '16px' }}>
            Dynamic routes are best for data-driven pages like User Profiles, Product Details, Blog Posts
          </li>
        </ul>
      </div>

      <div style={{ backgroundColor: '#ffffff', padding: '30px', borderRadius: '8px', marginBottom: '30px', boxShadow: '0 2px 10px rgba(0,0,0,0.05)' }}>
        <h2 style={{ fontSize: '32px', color: '#34495e', marginBottom: '20px', borderLeft: '4px solid #3498db', paddingLeft: '15px' }}>Installation</h2>
        <p style={{ lineHeight: '1.8', color: '#555', marginBottom: '15px', fontSize: '16px' }}>Install React Router DOM using npm or yarn:</p>
        
        <div style={{ backgroundColor: '#2c3e50', color: '#ecf0f1', padding: '15px', borderRadius: '8px', overflow: 'auto', marginBottom: '20px', fontFamily: "'Courier New', monospace", fontSize: '14px', lineHeight: '1.6' }}>
{`npm install react-router-dom

# or

yarn add react-router-dom`}
        </div>
      </div>
    </div>
  )
}

export default Routing