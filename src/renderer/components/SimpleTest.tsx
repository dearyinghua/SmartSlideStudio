import React from 'react';

export default function SimpleTest() {
  return (
    <div style={{ 
      minHeight: '100vh', 
      background: 'linear-gradient(to bottom right, #2563eb, #4f46e5)', 
      color: 'white', 
      padding: '80px 16px' 
    }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <h1 style={{ fontSize: '48px', fontWeight: 'bold', marginBottom: '16px' }}>
          Simple CSS Test
        </h1>
        <p style={{ fontSize: '20px', color: 'rgba(255,255,255,0.9)', marginBottom: '32px' }}>
          If you see styled content, basic CSS is working!
        </p>
        <button style={{
          backgroundColor: 'white',
          color: '#1d4ed8',
          padding: '24px 32px',
          fontSize: '18px',
          fontWeight: '500',
          borderRadius: '12px',
          boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)',
          cursor: 'pointer',
          border: 'none',
          transition: 'all 0.3s'
        }}>
          Test Button
        </button>
      </div>
    </div>
  );
}