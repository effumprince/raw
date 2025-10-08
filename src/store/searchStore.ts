import { create } from 'zustand';
import type { SearchStore, SearchResult } from '../types';

// Mock search results data
const mockResults: SearchResult[] = [
  {
    id: '1',
    title: 'React Official Documentation',
    url: 'https://reactjs.org',
    description: 'React is a JavaScript library for building user interfaces. Learn what React is all about on our homepage or in the tutorial.'
  },
  {
    id: '2',
    title: 'TypeScript - JavaScript that scales',
    url: 'https://www.typescriptlang.org',
    description: 'TypeScript is a typed superset of JavaScript that compiles to plain JavaScript. Any browser. Any host. Any OS. Open source.'
  },
  {
    id: '3',
    title: 'Tailwind CSS - Rapidly build modern websites',
    url: 'https://tailwindcss.com',
    description: 'A utility-first CSS framework packed with classes that can be composed to build any design, directly in your markup.'
  },
  {
    id: '4',
    title: 'Zustand - State Management',
    url: 'https://github.com/pmndrs/zustand',
    description: 'A small, fast and scalable bearbones state-management solution using simplified flux principles.'
  },
  {
    id: '5',
    title: 'Vite - Next Generation Frontend Tooling',
    url: 'https://vitejs.dev',
    description: 'Vite is a build tool that aims to provide a faster and leaner development experience for modern web projects.'
  }
];

export const useSearchStore = create<SearchStore>((set) => ({
  searchTerm: '',
  results: [],
  
  setSearchTerm: (term: string) => set({ searchTerm: term }),
  
  setResults: (results: SearchResult[]) => set({ results }),
  
  clearSearch: () => set({ searchTerm: '', results: [] }),
  
  // You can also add search function here
  performSearch: (query: string) => {
    if (!query.trim()) {
      set({ results: [] });
      return;
    }
    
    // Filter mock results based on search query
    const filteredResults = mockResults.filter(result =>
      result.title.toLowerCase().includes(query.toLowerCase()) ||
      result.description.toLowerCase().includes(query.toLowerCase())
    );
    
    set({ results: filteredResults, searchTerm: query });
  }
}));