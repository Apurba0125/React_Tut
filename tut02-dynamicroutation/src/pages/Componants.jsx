import React from 'react'

const Components = () => {
  return (
    <div style={{ padding: '40px 20px', maxWidth: '1200px', margin: '0 auto', fontFamily: 'Arial, sans-serif', backgroundColor: '#f8f9fa', minHeight: '100vh' }}>
      <h1 style={{ fontSize: '48px', fontWeight: 'bold', color: '#2c3e50', textAlign: 'center', marginBottom: '40px', textShadow: '2px 2px 4px rgba(0,0,0,0.1)' }}>React Components & JSX</h1>

      <div style={{ backgroundColor: '#ffffff', padding: '30px', borderRadius: '8px', marginBottom: '30px', boxShadow: '0 2px 10px rgba(0,0,0,0.05)' }}>
        <h2 style={{ fontSize: '32px', color: '#34495e', marginBottom: '20px', borderLeft: '4px solid #3498db', paddingLeft: '15px' }}>What is a Component?</h2>
        <p style={{ lineHeight: '1.8', color: '#555', marginBottom: '15px', fontSize: '16px' }}>
          A component is a reusable piece of UI logic. It's essentially a JavaScript function or class that returns what should appear on the screen. Components let you break your interface into smaller, manageable pieces.
        </p>
      </div>

      <div style={{ backgroundColor: '#ffffff', padding: '30px', borderRadius: '8px', marginBottom: '30px', boxShadow: '0 2px 10px rgba(0,0,0,0.05)' }}>
        <h2 style={{ fontSize: '32px', color: '#34495e', marginBottom: '20px', borderLeft: '4px solid #3498db', paddingLeft: '15px' }}>What is JSX?</h2>
        <p style={{ lineHeight: '1.8', color: '#555', marginBottom: '15px', fontSize: '16px' }}>
          JSX is a syntax extension for JavaScript that allows you to write HTML-like code within your JavaScript files. It's not valid JavaScript on its own—it needs to be compiled (usually by Babel) into regular JavaScript function calls before it can run in a browser.
        </p>
      </div>

      <div style={{ backgroundColor: '#ffffff', padding: '30px', borderRadius: '8px', marginBottom: '30px', boxShadow: '0 2px 10px rgba(0,0,0,0.05)' }}>
        <h2 style={{ fontSize: '32px', color: '#34495e', marginBottom: '20px', borderLeft: '4px solid #3498db', paddingLeft: '15px' }}>Two Main Types of Components</h2>
        
        <h3 style={{ fontSize: '24px', color: '#2980b9', marginTop: '25px', marginBottom: '15px' }}>1. Functional Components</h3>
        <p style={{ lineHeight: '1.8', color: '#555', marginBottom: '15px', fontSize: '16px' }}>
          Functional components are just JavaScript functions that return JSX. They're the modern, preferred approach to building React components.
        </p>
        <div style={{ backgroundColor: '#2c3e50', color: '#ecf0f1', padding: '15px', borderRadius: '8px', overflow: 'auto', marginBottom: '20px', fontFamily: "'Courier New', monospace", fontSize: '14px', lineHeight: '1.6' }}>
{`function Greeting() {
  return <h1>Hello, World!</h1>;
}

// Or as an arrow function
const Greeting = () => {
  return <h1>Hello, World!</h1>;
}`}
        </div>

        <h3 style={{ fontSize: '24px', color: '#2980b9', marginTop: '25px', marginBottom: '15px' }}>2. Class Components</h3>
        <p style={{ lineHeight: '1.8', color: '#555', marginBottom: '15px', fontSize: '16px' }}>
          Class components are ES6 classes that extend React.Component. They were more common in the past but are less frequently used in modern React development.
        </p>
        <div style={{ backgroundColor: '#2c3e50', color: '#ecf0f1', padding: '15px', borderRadius: '8px', overflow: 'auto', marginBottom: '20px', fontFamily: "'Courier New', monospace", fontSize: '14px', lineHeight: '1.6' }}>
{`class Greeting extends React.Component {
  render() {
    return <h1>Hello, World!</h1>;
  }
}`}
        </div>
      </div>

      <div style={{ backgroundColor: '#ffffff', padding: '30px', borderRadius: '8px', marginBottom: '30px', boxShadow: '0 2px 10px rgba(0,0,0,0.05)' }}>
        <h2 style={{ fontSize: '32px', color: '#34495e', marginBottom: '20px', borderLeft: '4px solid #3498db', paddingLeft: '15px' }}>How to Define Components and Import/Export</h2>
        
        <h3 style={{ fontSize: '24px', color: '#2980b9', marginTop: '25px', marginBottom: '15px' }}>Defining a Component</h3>
        <div style={{ backgroundColor: '#2c3e50', color: '#ecf0f1', padding: '15px', borderRadius: '8px', overflow: 'auto', marginBottom: '20px', fontFamily: "'Courier New', monospace", fontSize: '14px', lineHeight: '1.6' }}>
{`// Button.jsx
const Button = () => {
  return <button>Click Me</button>;
};

export default Button;`}
        </div>

        <h3 style={{ fontSize: '24px', color: '#2980b9', marginTop: '25px', marginBottom: '15px' }}>Named Export</h3>
        <p style={{ lineHeight: '1.8', color: '#555', marginBottom: '15px', fontSize: '16px' }}>
          Export one or more items with specific names:
        </p>
        <div style={{ backgroundColor: '#2c3e50', color: '#ecf0f1', padding: '15px', borderRadius: '8px', overflow: 'auto', marginBottom: '20px', fontFamily: "'Courier New', monospace", fontSize: '14px', lineHeight: '1.6' }}>
{`// Button.jsx
export const Button = () => {
  return <button>Click me</button>;
};

export const Input = () => {
  return <input type="text" />;
};

// App.jsx
import { Button, Input } from './Button';`}
        </div>

        <h3 style={{ fontSize: '24px', color: '#2980b9', marginTop: '25px', marginBottom: '15px' }}>Default Export</h3>
        <p style={{ lineHeight: '1.8', color: '#555', marginBottom: '15px', fontSize: '16px' }}>
          Export a single main component as the default export:
        </p>
        <div style={{ backgroundColor: '#2c3e50', color: '#ecf0f1', padding: '15px', borderRadius: '8px', overflow: 'auto', marginBottom: '20px', fontFamily: "'Courier New', monospace", fontSize: '14px', lineHeight: '1.6' }}>
{`// Button.jsx
const Button = () => {
  return <button>Click me</button>;
};

export default Button;

// App.jsx
import Button from './Button';`}
        </div>

        <h3 style={{ fontSize: '24px', color: '#2980b9', marginTop: '25px', marginBottom: '15px' }}>Importing from Libraries</h3>
        <div style={{ backgroundColor: '#2c3e50', color: '#ecf0f1', padding: '15px', borderRadius: '8px', overflow: 'auto', marginBottom: '20px', fontFamily: "'Courier New', monospace", fontSize: '14px', lineHeight: '1.6' }}>
{`import React from 'react';
import { useState } from 'react';
import { BrowserRouter } from 'react-router-dom';`}
        </div>
      </div>

      <div style={{ backgroundColor: '#ffffff', padding: '30px', borderRadius: '8px', marginBottom: '30px', boxShadow: '0 2px 10px rgba(0,0,0,0.05)' }}>
        <h2 style={{ fontSize: '32px', color: '#34495e', marginBottom: '20px', borderLeft: '4px solid #3498db', paddingLeft: '15px' }}>JSX Rules and Syntax</h2>
        
        <h3 style={{ fontSize: '24px', color: '#2980b9', marginTop: '25px', marginBottom: '15px' }}>JSX with Expressions</h3>
        <p style={{ lineHeight: '1.8', color: '#555', marginBottom: '15px', fontSize: '16px' }}>
          You can embed JavaScript expressions inside JSX using curly braces {}:
        </p>
        <div style={{ backgroundColor: '#2c3e50', color: '#ecf0f1', padding: '15px', borderRadius: '8px', overflow: 'auto', marginBottom: '20px', fontFamily: "'Courier New', monospace", fontSize: '14px', lineHeight: '1.6' }}>
{`const name = 'Alice';
const age = 25;

const element = (
  <div>
    <h1>Hello, {name}!</h1>
    <p>You are {age} years old</p>
    <p>Next year you'll be {age + 1}</p>
  </div>
);`}
        </div>

        <h3 style={{ fontSize: '24px', color: '#2980b9', marginTop: '25px', marginBottom: '15px' }}>Important JSX Rules</h3>
        <ul style={{ marginLeft: '30px', marginBottom: '15px' }}>
          <li style={{ marginBottom: '15px', lineHeight: '1.8', color: '#555', fontSize: '16px' }}>
            Use <span style={{ backgroundColor: '#ecf0f1', padding: '2px 6px', borderRadius: '4px', fontFamily: "'Courier New', monospace", color: '#e74c3c' }}>className</span> instead of <span style={{ backgroundColor: '#ecf0f1', padding: '2px 6px', borderRadius: '4px', fontFamily: "'Courier New', monospace", color: '#e74c3c' }}>class</span> (class is a reserved word)
          </li>
          <li style={{ marginBottom: '15px', lineHeight: '1.8', color: '#555', fontSize: '16px' }}>
            Use camelCase for attributes: <span style={{ backgroundColor: '#ecf0f1', padding: '2px 6px', borderRadius: '4px', fontFamily: "'Courier New', monospace", color: '#e74c3c' }}>onClick</span>, <span style={{ backgroundColor: '#ecf0f1', padding: '2px 6px', borderRadius: '4px', fontFamily: "'Courier New', monospace", color: '#e74c3c' }}>onChange</span>, <span style={{ backgroundColor: '#ecf0f1', padding: '2px 6px', borderRadius: '4px', fontFamily: "'Courier New', monospace", color: '#e74c3c' }}>onSubmit</span>
          </li>
          <li style={{ marginBottom: '15px', lineHeight: '1.8', color: '#555', fontSize: '16px' }}>
            Self-closing tags must have a slash: <span style={{ backgroundColor: '#ecf0f1', padding: '2px 6px', borderRadius: '4px', fontFamily: "'Courier New', monospace", color: '#e74c3c' }}>&lt;img /&gt;</span>, <span style={{ backgroundColor: '#ecf0f1', padding: '2px 6px', borderRadius: '4px', fontFamily: "'Courier New', monospace", color: '#e74c3c' }}>&lt;input /&gt;</span>
          </li>
          <li style={{ marginBottom: '15px', lineHeight: '1.8', color: '#555', fontSize: '16px' }}>
            Each component must have a single root element
          </li>
          <li style={{ marginBottom: '15px', lineHeight: '1.8', color: '#555', fontSize: '16px' }}>
            Component names must start with a capital letter (PascalCase)
          </li>
        </ul>
      </div>

      <div style={{ backgroundColor: '#ffffff', padding: '30px', borderRadius: '8px', marginBottom: '30px', boxShadow: '0 2px 10px rgba(0,0,0,0.05)' }}>
        <h2 style={{ fontSize: '32px', color: '#34495e', marginBottom: '20px', borderLeft: '4px solid #3498db', paddingLeft: '15px' }}>Complete Component Example</h2>
        <div style={{ backgroundColor: '#2c3e50', color: '#ecf0f1', padding: '15px', borderRadius: '8px', overflow: 'auto', marginBottom: '20px', fontFamily: "'Courier New', monospace", fontSize: '14px', lineHeight: '1.6' }}>
{`// Greeting.jsx
import React from 'react';

const Greeting = (props) => {
  return (
    <div className="greeting-container">
      <h1>Hello, {props.name}!</h1>
      <p className="message">{props.message}</p>
      <button onClick={() => console.log('Clicked!')}>
        Click Me
      </button>
    </div>
  );
};

export default Greeting;

// App.jsx
import Greeting from './Greeting';

function App() {
  return (
    <div>
      <Greeting name="Alice" message="Welcome to React!" />
    </div>
  );
}

export default App;`}
        </div>
      </div>
    </div>
  )
}

export default Components