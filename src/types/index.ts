export interface SearchResult {
  id: string;
  title: string;
  url: string;
  description: string;
}

export interface SearchStore {
  searchTerm: string;
  results: SearchResult[];
  setSearchTerm: (term: string) => void;
  setResults: (results: SearchResult[]) => void;
  clearSearch: () => void;
}