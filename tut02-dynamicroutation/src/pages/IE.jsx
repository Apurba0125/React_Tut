import React from 'react'

const IE = () => {
  return (
    <div style={{ padding: '40px 20px', maxWidth: '1200px', margin: '0 auto', fontFamily: 'Arial, sans-serif', backgroundColor: '#f8f9fa', minHeight: '100vh' }}>
      <h1 style={{ fontSize: '48px', fontWeight: 'bold', color: '#2c3e50', textAlign: 'center', marginBottom: '40px', textShadow: '2px 2px 4px rgba(0,0,0,0.1)' }}>Import and Export in JavaScript</h1>

      <div style={{ backgroundColor: '#ffffff', padding: '30px', borderRadius: '8px', marginBottom: '30px', boxShadow: '0 2px 10px rgba(0,0,0,0.05)' }}>
        <h2 style={{ fontSize: '32px', color: '#34495e', marginBottom: '20px', borderLeft: '4px solid #3498db', paddingLeft: '15px' }}>Export</h2>
        <p style={{ lineHeight: '1.8', color: '#555', marginBottom: '15px', fontSize: '16px' }}>
          Export makes code available for other files to use.
        </p>

        <h3 style={{ fontSize: '24px', color: '#2980b9', marginTop: '25px', marginBottom: '15px' }}>Named Export</h3>
        <div style={{ backgroundColor: '#2c3e50', color: '#ecf0f1', padding: '15px', borderRadius: '8px', overflow: 'auto', marginBottom: '20px', fontFamily: "'Courier New', monospace", fontSize: '14px', lineHeight: '1.6' }}>
{`// math.js
export function add(a, b) {
  return a + b;
}

export const PI = 3.14159;`}
        </div>

        <h3 style={{ fontSize: '24px', color: '#2980b9', marginTop: '25px', marginBottom: '15px' }}>Default Export</h3>
        <div style={{ backgroundColor: '#2c3e50', color: '#ecf0f1', padding: '15px', borderRadius: '8px', overflow: 'auto', marginBottom: '20px', fontFamily: "'Courier New', monospace", fontSize: '14px', lineHeight: '1.6' }}>
{`// Greeting.js
export default function Greeting() {
  return <h1>Hello!</h1>;
}`}
        </div>
      </div>

      <div style={{ backgroundColor: '#ffffff', padding: '30px', borderRadius: '8px', marginBottom: '30px', boxShadow: '0 2px 10px rgba(0,0,0,0.05)' }}>
        <h2 style={{ fontSize: '32px', color: '#34495e', marginBottom: '20px', borderLeft: '4px solid #3498db', paddingLeft: '15px' }}>Import</h2>
        <p style={{ lineHeight: '1.8', color: '#555', marginBottom: '15px', fontSize: '16px' }}>
          Import brings code from other files into the current file.
        </p>

        <h3 style={{ fontSize: '24px', color: '#2980b9', marginTop: '25px', marginBottom: '15px' }}>Named Import</h3>
        <div style={{ backgroundColor: '#2c3e50', color: '#ecf0f1', padding: '15px', borderRadius: '8px', overflow: 'auto', marginBottom: '20px', fontFamily: "'Courier New', monospace", fontSize: '14px', lineHeight: '1.6' }}>
{`import { add, PI } from './math.js';

console.log(add(5, 3));  // 8`}
        </div>

        <h3 style={{ fontSize: '24px', color: '#2980b9', marginTop: '25px', marginBottom: '15px' }}>Default Import</h3>
        <div style={{ backgroundColor: '#2c3e50', color: '#ecf0f1', padding: '15px', borderRadius: '8px', overflow: 'auto', marginBottom: '20px', fontFamily: "'Courier New', monospace", fontSize: '14px', lineHeight: '1.6' }}>
{`import Greeting from './Greeting.js';`}
        </div>

        <h3 style={{ fontSize: '24px', color: '#2980b9', marginTop: '25px', marginBottom: '15px' }}>Both Named and Default</h3>
        <div style={{ backgroundColor: '#2c3e50', color: '#ecf0f1', padding: '15px', borderRadius: '8px', overflow: 'auto', marginBottom: '20px', fontFamily: "'Courier New', monospace", fontSize: '14px', lineHeight: '1.6' }}>
{`import Greeting, { add } from './files.js';`}
        </div>

        <h3 style={{ fontSize: '24px', color: '#2980b9', marginTop: '25px', marginBottom: '15px' }}>Import Everything</h3>
        <div style={{ backgroundColor: '#2c3e50', color: '#ecf0f1', padding: '15px', borderRadius: '8px', overflow: 'auto', marginBottom: '20px', fontFamily: "'Courier New', monospace", fontSize: '14px', lineHeight: '1.6' }}>
{`import * as math from './math.js';

console.log(math.add(5, 3));  // 8`}
        </div>
      </div>
    </div>
  )
}

export default IE