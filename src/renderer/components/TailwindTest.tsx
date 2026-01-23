import React from 'react';

export default function TailwindTest() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-600 to-indigo-700 text-white py-20">
      <div className="container mx-auto px-4">
        <h1 className="text-5xl font-bold mb-4">Tailwind CSS Test</h1>
        <p className="text-xl text-white/90">If you see styled content, Tailwind is working!</p>
        <button className="bg-white text-blue-700 hover:bg-white/90 text-lg py-6 px-8 rounded-xl font-medium shadow-lg hover:shadow-xl transition-all duration-300 mt-8">
          Test Button
        </button>
      </div>
    </div>
  );
}