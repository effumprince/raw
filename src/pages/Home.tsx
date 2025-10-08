import React from 'react';
import SearchBox from '../components/SearchBox';

const Home: React.FC = () => {
  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="flex justify-end p-4 space-x-4">
        <button className="text-sm text-gray-700 hover:underline">
          Gmail
        </button>
        <button className="text-sm text-gray-700 hover:underline">
          Images
        </button>
        <button className="p-2 hover:bg-gray-100 rounded-full">
          <svg className="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
        <button className="bg-blue-500 text-white px-4 py-2 rounded text-sm font-medium hover:bg-blue-600">
          Sign in
        </button>
      </header>

      {/* Main Content */}
      <main>
        <SearchBox />
      </main>

      {/* Footer */}
      <footer className="absolute bottom-0 w-full bg-gray-100 text-gray-600 text-sm">
        <div className="border-b border-gray-300 px-8 py-3">
          <p>Ghana</p>
        </div>
        <div className="flex flex-col md:flex-row md:justify-between px-8 py-3 space-y-4 md:space-y-0">
          <div className="flex space-x-6">
            <a href="#" className="hover:underline">About</a>
            <a href="#" className="hover:underline">Advertising</a>
            <a href="#" className="hover:underline">Business</a>
            <a href="#" className="hover:underline">How Search works</a>
          </div>
          <div className="flex space-x-6">
            <a href="#" className="hover:underline">Privacy</a>
            <a href="#" className="hover:underline">Terms</a>
            <a href="#" className="hover:underline">Settings</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;