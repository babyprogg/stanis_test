export interface SearchFilters {
  author: string;
  // Add more filters as needed
}

export interface SearchState {
  isExpanded: boolean;
  query: string;
  filters: SearchFilters;
  isFilterPanelVisible: boolean;
}

export const initialSearchState: SearchState = {
  isExpanded: false,
  query: '',
  filters: {
    author: '',
  },
  isFilterPanelVisible: false,
};
