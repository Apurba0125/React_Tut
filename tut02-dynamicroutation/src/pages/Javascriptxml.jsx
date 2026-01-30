import React from 'react'

const Javascriptxml = () => {
  return (
    <div style={{ padding: '40px 20px', maxWidth: '1200px', margin: '0 auto', fontFamily: 'Arial, sans-serif', backgroundColor: '#f8f9fa', minHeight: '100vh' }}>
      <h1 style={{ fontSize: '48px', fontWeight: 'bold', color: '#2c3e50', textAlign: 'center', marginBottom: '40px', textShadow: '2px 2px 4px rgba(0,0,0,0.1)' }}>JSX (JavaScript XML)</h1>

      <div style={{ backgroundColor: '#ffffff', padding: '30px', borderRadius: '8px', marginBottom: '30px', boxShadow: '0 2px 10px rgba(0,0,0,0.05)' }}>
        <h2 style={{ fontSize: '32px', color: '#34495e', marginBottom: '20px', borderLeft: '4px solid #3498db', paddingLeft: '15px' }}>What is JSX?</h2>
        <p style={{ lineHeight: '1.8', color: '#555', marginBottom: '15px', fontSize: '16px' }}>
          JSX is a syntax extension for JavaScript that allows you to write HTML-like code within your JavaScript files. It's not valid JavaScript on its own—it needs to be compiled (usually by Babel) into regular JavaScript function calls before it can run in a browser.
        </p>
      </div>

      <div style={{ backgroundColor: '#ffffff', padding: '30px', borderRadius: '8px', marginBottom: '30px', boxShadow: '0 2px 10px rgba(0,0,0,0.05)' }}>
        <h2 style={{ fontSize: '32px', color: '#34495e', marginBottom: '20px', borderLeft: '4px solid #3498db', paddingLeft: '15px' }}>JSX Basics</h2>
        
        <h3 style={{ fontSize: '24px', color: '#2980b9', marginTop: '25px', marginBottom: '15px' }}>Simple JSX Expression</h3>
        <p style={{ lineHeight: '1.8', color: '#555', marginBottom: '15px', fontSize: '16px' }}>
          You can write HTML-like tags directly in your JavaScript. JSX tags look like HTML but are actually JavaScript expressions:
        </p>
        <div style={{ backgroundColor: '#2c3e50', color: '#ecf0f1', padding: '15px', borderRadius: '8px', overflow: 'auto', marginBottom: '20px', fontFamily: "'Courier New', monospace", fontSize: '14px', lineHeight: '1.6' }}>
{`const element = <h1>Hello, World!</h1>;`}
        </div>

        <h3 style={{ fontSize: '24px', color: '#2980b9', marginTop: '25px', marginBottom: '15px' }}>JSX with JavaScript Expressions</h3>
        <p style={{ lineHeight: '1.8', color: '#555', marginBottom: '15px', fontSize: '16px' }}>
          You can embed JavaScript expressions inside JSX by wrapping them in curly braces {}:
        </p>
        <div style={{ backgroundColor: '#2c3e50', color: '#ecf0f1', padding: '15px', borderRadius: '8px', overflow: 'auto', marginBottom: '20px', fontFamily: "'Courier New', monospace", fontSize: '14px', lineHeight: '1.6' }}>
{`const name = 'Alice';
const element = <h1>Hello, {name}!</h1>;`}
        </div>

        <h3 style={{ fontSize: '24px', color: '#2980b9', marginTop: '25px', marginBottom: '15px' }}>JSX with Attributes</h3>
        <p style={{ lineHeight: '1.8', color: '#555', marginBottom: '15px', fontSize: '16px' }}>
          You can add attributes to JSX elements. Use camelCase for attributes (className instead of class, onClick instead of onclick):
        </p>
        <div style={{ backgroundColor: '#2c3e50', color: '#ecf0f1', padding: '15px', borderRadius: '8px', overflow: 'auto', marginBottom: '20px', fontFamily: "'Courier New', monospace", fontSize: '14px', lineHeight: '1.6' }}>
{`const element = <img src="avatar.jpg" className="profile" />;
const button = <button onClick={handleClick}>Click me</button>;`}
        </div>

        <h3 style={{ fontSize: '24px', color: '#2980b9', marginTop: '25px', marginBottom: '15px' }}>Nested JSX</h3>
        <p style={{ lineHeight: '1.8', color: '#555', marginBottom: '15px', fontSize: '16px' }}>
          You can nest JSX elements inside other JSX elements to create more complex structures:
        </p>
        <div style={{ backgroundColor: '#2c3e50', color: '#ecf0f1', padding: '15px', borderRadius: '8px', overflow: 'auto', marginBottom: '20px', fontFamily: "'Courier New', monospace", fontSize: '14px', lineHeight: '1.6' }}>
{`const element = (
  <div>
    <h1>Welcome</h1>
    <p>This is a paragraph</p>
  </div>
);`}
        </div>
      </div>

      <div style={{ backgroundColor: '#ffffff', padding: '30px', borderRadius: '8px', marginBottom: '30px', boxShadow: '0 2px 10px rgba(0,0,0,0.05)' }}>
        <h2 style={{ fontSize: '32px', color: '#34495e', marginBottom: '20px', borderLeft: '4px solid #3498db', paddingLeft: '15px' }}>Key Differences from HTML</h2>
        <ul style={{ marginLeft: '30px', marginBottom: '15px' }}>
          <li style={{ marginBottom: '15px', lineHeight: '1.8', color: '#555', fontSize: '16px' }}>
            <span style={{ fontWeight: 'bold', color: '#2980b9' }}>className:</span> Use className instead of class (class is a reserved word in JavaScript)
          </li>
          <li style={{ marginBottom: '15px', lineHeight: '1.8', color: '#555', fontSize: '16px' }}>
            <span style={{ fontWeight: 'bold', color: '#2980b9' }}>camelCase attributes:</span> Event handlers and other attributes use camelCase (onClick, onChange, onSubmit, etc.)
          </li>
          <li style={{ marginBottom: '15px', lineHeight: '1.8', color: '#555', fontSize: '16px' }}>
            <span style={{ fontWeight: 'bold', color: '#2980b9' }}>Self-closing tags:</span> Tags with no children must be self-closed with a slash (e.g., &lt;img /&gt;, &lt;br /&gt;)
          </li>
          <li style={{ marginBottom: '15px', lineHeight: '1.8', color: '#555', fontSize: '16px' }}>
            <span style={{ fontWeight: 'bold', color: '#2980b9' }}>JavaScript expressions:</span> Use curly braces {} to embed JavaScript inside JSX
          </li>
          <li style={{ marginBottom: '15px', lineHeight: '1.8', color: '#555', fontSize: '16px' }}>
            <span style={{ fontWeight: 'bold', color: '#2980b9' }}>Single root element:</span> JSX must have a single root element wrapping all content
          </li>
        </ul>
      </div>

      <div style={{ backgroundColor: '#ffffff', padding: '30px', borderRadius: '8px', marginBottom: '30px', boxShadow: '0 2px 10px rgba(0,0,0,0.05)' }}>
        <h2 style={{ fontSize: '32px', color: '#34495e', marginBottom: '20px', borderLeft: '4px solid #3498db', paddingLeft: '15px' }}>JSX Compilation</h2>
        <p style={{ lineHeight: '1.8', color: '#555', marginBottom: '15px', fontSize: '16px' }}>
          JSX is compiled into React.createElement() calls. For example:
        </p>
        <div style={{ backgroundColor: '#2c3e50', color: '#ecf0f1', padding: '15px', borderRadius: '8px', overflow: 'auto', marginBottom: '20px', fontFamily: "'Courier New', monospace", fontSize: '14px', lineHeight: '1.6' }}>
{`// JSX:
<h1 className="greeting">Hello!</h1>

// Compiles to:
React.createElement('h1', { className: 'greeting' }, 'Hello!')`}
        </div>
      </div>

      <div style={{ backgroundColor: '#ffffff', padding: '30px', borderRadius: '8px', marginBottom: '30px', boxShadow: '0 2px 10px rgba(0,0,0,0.05)' }}>
        <h2 style={{ fontSize: '32px', color: '#34495e', marginBottom: '20px', borderLeft: '4px solid #3498db', paddingLeft: '15px' }}>JSX Rules and Best Practices</h2>
        <ul style={{ marginLeft: '30px', marginBottom: '15px' }}>
          <li style={{ marginBottom: '15px', lineHeight: '1.8', color: '#555', fontSize: '16px' }}>Always have a single root element in your JSX</li>
          <li style={{ marginBottom: '15px', lineHeight: '1.8', color: '#555', fontSize: '16px' }}>Use curly braces for dynamic values and expressions</li>
          <li style={{ marginBottom: '15px', lineHeight: '1.8', color: '#555', fontSize: '16px' }}>Remember to use className instead of class</li>
          <li style={{ marginBottom: '15px', lineHeight: '1.8', color: '#555', fontSize: '16px' }}>Keep JSX readable by breaking complex structures across multiple lines</li>
          <li style={{ marginBottom: '15px', lineHeight: '1.8', color: '#555', fontSize: '16px' }}>Use proper indentation for nested elements</li>
          <li style={{ marginBottom: '15px', lineHeight: '1.8', color: '#555', fontSize: '16px' }}>Close all tags properly, including self-closing ones</li>
          <li style={{ marginBottom: '15px', lineHeight: '1.8', color: '#555', fontSize: '16px' }}>Use htmlFor instead of for in label elements</li>
        </ul>
      </div>

      <div style={{ backgroundColor: '#ffffff', padding: '30px', borderRadius: '8px', marginBottom: '30px', boxShadow: '0 2px 10px rgba(0,0,0,0.05)' }}>
        <h2 style={{ fontSize: '32px', color: '#34495e', marginBottom: '20px', borderLeft: '4px solid #3498db', paddingLeft: '15px' }}>Common JSX Patterns</h2>
        
        <h3 style={{ fontSize: '24px', color: '#2980b9', marginTop: '25px', marginBottom: '15px' }}>Conditional Rendering</h3>
        <div style={{ backgroundColor: '#2c3e50', color: '#ecf0f1', padding: '15px', borderRadius: '8px', overflow: 'auto', marginBottom: '20px', fontFamily: "'Courier New', monospace", fontSize: '14px', lineHeight: '1.6' }}>
{`const element = isLoggedIn ? <Dashboard /> : <LoginPage />;

// Or with if statement
if (isAdmin) {
  return <AdminPanel />;
}
return <UserDashboard />;`}
        </div>

        <h3 style={{ fontSize: '24px', color: '#2980b9', marginTop: '25px', marginBottom: '15px' }}>Rendering Lists</h3>
        <div style={{ backgroundColor: '#2c3e50', color: '#ecf0f1', padding: '15px', borderRadius: '8px', overflow: 'auto', marginBottom: '20px', fontFamily: "'Courier New', monospace", fontSize: '14px', lineHeight: '1.6' }}>
{`const items = ['Apple', 'Banana', 'Orange'];

const element = (
  <ul>
    {items.map((item, index) => (
      <li key={index}>{item}</li>
    ))}
  </ul>
);`}
        </div>

        <h3 style={{ fontSize: '24px', color: '#2980b9', marginTop: '25px', marginBottom: '15px' }}>Inline Styles</h3>
        <div style={{ backgroundColor: '#2c3e50', color: '#ecf0f1', padding: '15px', borderRadius: '8px', overflow: 'auto', marginBottom: '20px', fontFamily: "'Courier New', monospace", fontSize: '14px', lineHeight: '1.6' }}>
{`const styles = {
  container: { color: 'blue', fontSize: '18px' },
  button: { padding: '10px', backgroundColor: '#3498db' }
};

const element = (
  <div style={styles.container}>
    <button style={styles.button}>Click Me</button>
  </div>
);`}
        </div>
      </div>
    </div>
  )
}

export default Javascriptxml