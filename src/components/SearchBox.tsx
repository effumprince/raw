import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSearchStore } from '../store/searchStore';

const SearchBox: React.FC = () => {
  const [localQuery, setLocalQuery] = useState('');
  const navigate = useNavigate();
  const { setSearchTerm, setResults  } = useSearchStore();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (localQuery.trim()) {
      // Update store with search term
      setSearchTerm(localQuery);
       setLocalQuery(localQuery);
      
      // Navigate to results page
      navigate('/results');
    }
  };

  const handleSearch = () => {
    if (localQuery.trim()) {
      setSearchTerm(localQuery);
       setLocalQuery(localQuery);
      navigate('/results');
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] px-4">
      {/* Google Logo */}
      <div className="mb-8">
        <h1 className="text-6xl font-bold text-center">
          <span className="text-blue-500">G</span>
          <span className="text-red-500">o</span>
          <span className="text-yellow-500">o</span>
          <span className="text-blue-500">g</span>
          <span className="text-green-500">l</span>
          <span className="text-red-500">e</span>
        </h1>
      </div>

      {/* Search Form */}
      <form onSubmit={handleSubmit} className="w-full max-w-2xl">
        <div className="relative">
          <div className="flex items-center border border-gray-300 rounded-full shadow-sm hover:shadow-md transition-shadow px-6 py-3">
            {/* Search Icon */}
            <svg className="w-5 h-5 text-gray-500 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            
            {/* Search Input */}
            <input
              type="text"
              value={localQuery}
              onChange={(e) => setLocalQuery(e.target.value)}
              placeholder="Search Google or type a URL"
              className="flex-1 focus:outline-none text-lg"
              autoFocus
            />
            
            {/* Microphone Icon */}
            <svg className="w-5 h-5 text-blue-500 ml-3" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 14c1.66 0 3-1.34 3-3V5c0-1.66-1.34-3-3-3S9 3.34 9 5v6c0 1.66 1.34 3 3 3z"/>
              <path d="M17 11c0 2.76-2.24 5-5 5s-5-2.24-5-5H5c0 3.53 2.61 6.43 6 6.92V21h2v-3.08c3.39-.49 6-3.39 6-6.92h-2z"/>
            </svg>
          </div>
        </div>

        {/* Search Buttons */}
        <div className="flex justify-center space-x-4 mt-6">
          <button
            type="submit"
            className="bg-gray-100 hover:bg-gray-200 text-gray-800 px-6 py-2 rounded text-sm transition-colors"
          >
            Google Search
          </button>
          <button
            type="button"
            className="bg-gray-100 hover:bg-gray-200 text-gray-800 px-6 py-2 rounded text-sm transition-colors"
          >
            I'm Feeling Lucky
          </button>
        </div>
      </form>
    </div>
  );
};

export default SearchBox;


