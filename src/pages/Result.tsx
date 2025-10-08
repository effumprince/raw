import React from 'react';
import { useSearchStore } from '../store/searchStore';
import SearchResult from '../components/SearchResult';
import SearchBox from '../components/SearchBox';

const Results: React.FC = () => {
  const { searchTerm, results } = useSearchStore();

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className=" block border-b border-gray-200 ">
        <div className="flex items-center px-6 py-4">
          {/* Google Logo */}
          <div className="flex items-center mr-8 ">
            <h1 className="text-4xl font-bold">
              <span className="text-blue-500">G</span>
              <span className="text-red-500">o</span>
              <span className="text-yellow-500">o</span>
              <span className="text-blue-500">g</span>
              <span className="text-green-500">l</span>
              <span className="text-red-500">e</span>
            </h1>
          </div>

          {/* Search Box in Header */}
          <div className="flex-1 max-w-2xl">
            <div className="relative">
              <div className="flex items-center border border-gray-300 rounded-full shadow-sm px-4 py-2">
                <svg className="w-5 h-5 text-gray-500 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                <input
                  type="text"
                  value={searchTerm}
                  readOnly
                  className="flex-1 focus:outline-none"
                />
              </div>
            </div>
          </div>

          {/* Header Icons */}
          <div className="flex items-center space-x-4 ml-8">
            <button className="p-2 hover:bg-gray-100 rounded-full">
              <svg className="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
            <button className="bg-blue-500 text-white px-4 py-2 rounded text-sm font-medium hover:bg-blue-600">
              Sign in
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <nav className="px-6 border-b border-gray-200">
          <div className="flex items-center space-x-8 text-sm ml-50.5">
            <a href="#" className="text-blue-600 border-b-2 border-blue-600 pb-2">All</a>
            <a href="#" className="text-gray-600 hover:text-gray-800 pb-2">Images</a>
            <a href="#" className="text-gray-600 hover:text-gray-800 pb-2">News</a>
            <a href="#" className="text-gray-600 hover:text-gray-800 pb-2">Videos</a>
            <a href="#" className="text-gray-600 hover:text-gray-800 pb-2">Maps</a>
            <a href="#" className="text-gray-600 hover:text-gray-800 pb-2">More</a>
          </div>
        </nav>
      </header>

      {/* Main Content */}
      <main className="px-6 py-4">
        {/* Results Count */}
        {/* <p className="text-gray-600 text-sm mb-6">
          About {results.length} results (0.45 seconds)
        </p> */}

        {/* Search Results */}
        <div>
          {results.length > 0 ? (
            results.map((result) => (
              <SearchResult key={result.id} result={result} />
            ))
          ) : (
            <div className="text-center py-12">
              <p className="text-gray-500 text-lg">No results found for "{searchTerm}"</p>
              <p className="text-gray-400 mt-2">Try different keywords or check your spelling</p>
            </div>
          )}
        </div>

        {/* Related Searches */}
        {results.length > 0 && (
          <div className="mt-12">
            <h3 className="text-lg font-medium text-gray-900 mb-4">Related searches</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {['React tutorial', 'TypeScript guide', 'Tailwind CSS examples', 'Zustand vs Redux'].map((term, index) => (
                <button
                  key={index}
                  className="text-left p-3 hover:bg-gray-100 rounded-lg text-blue-600 font-medium"
                >
                  {term}
                </button>
              ))}
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      {/* <footer className="bg-gray-100 text-gray-600 text-sm mt-12">
        <div className="border-b border-gray-300 px-8 py-3">
          <p>Nigeria</p>
        </div>
        <div className="flex flex-col md:flex-row md:justify-between px-8 py-3 space-y-4 md:space-y-0">
          <div className="flex space-x-6">
            <a href="#" className="hover:underline">Help</a>
            <a href="#" className="hover:underline">Send feedback</a>
            <a href="#" className="hover:underline">Privacy</a>
            <a href="#" className="hover:underline">Terms</a>
          </div>
        </div>
      </footer> */}
    </div>
  );
};

export default Results;