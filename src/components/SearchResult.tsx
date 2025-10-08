import React from 'react';
import type { SearchResult as SearchResultType } from '../types';

interface SearchResultProps {
  result: SearchResultType;
}

const SearchResult: React.FC<SearchResultProps> = ({ result }) => {
  return (
    <div className="mb-8 max-w-2xl">
      {/* URL */}
      <p className="text-sm text-green-700 mb-1">
        {result.url}
      </p>
      
      {/* Title as clickable link */}
      <a
        href={result.url}
        target="_blank"
        rel="noopener noreferrer"
        className="text-blue-800 hover:underline text-xl font-medium mb-2 block"
      >
        {result.title}
      </a>
      
      {/* Description */}
      <p className="text-gray-600 text-sm">
        {result.description}
      </p>
    </div>
  );
};

export default SearchResult;