import React from 'react';

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-100 font-sans antialiased text-gray-800 flex flex-col items-center justify-center p-4">
      <div className="p-8 text-center bg-gray-50 rounded-lg shadow-inner max-w-2xl w-full">
        <h1 className="text-4xl font-bold text-gray-800 mb-4">Welcome to Our Store!</h1>
        <p className="text-lg text-gray-600 mb-6">
          Explore our curated collection of amazing products. Find something you love and make it yours.
        </p>
        <a href="/products" 
className="bg-blue-600 hover:bg-purple-700 text-white font-bold 
py-3 px-6 rounded-full shadow-lg transition duration-300
 ease-in-out transform hover:scale-105 inline-block"  >
       Shop Now
    </a>
          </div>
    </div>
  );
}