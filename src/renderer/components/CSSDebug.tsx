import React from 'react';

export default function CSSDebug() {
  return (
    <div>
      <h1>CSS Debug Test</h1>
      <div className="bg-blue-500 text-white p-4">
        This should have blue background and white text
      </div>
      <div className="bg-gradient-to-br from-blue-600 to-indigo-700 text-white py-20">
        This should have gradient background
      </div>
      <div style={{ backgroundColor: 'red', color: 'white', padding: '20px' }}>
        This should have inline red background
      </div>
    </div>
  );
}