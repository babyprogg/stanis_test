import { createReducer, on } from '@ngrx/store';
import * as SearchActions from './search.actions';
import { initialSearchState, SearchState } from './search.state';

export const searchReducer = createReducer(
  initialSearchState,

  on(SearchActions.toggleSearch, (state): SearchState => ({
    ...state,
    isExpanded: !state.isExpanded,
    isFilterPanelVisible: !state.isExpanded, // Show panel when expanding
  })),

  on(SearchActions.openSearch, (state): SearchState => ({
    ...state,
    isExpanded: true,
    isFilterPanelVisible: true,
  })),

  on(SearchActions.closeSearch, (state): SearchState => ({
    ...state,
    isExpanded: false,
    isFilterPanelVisible: false,
    query: '',
  })),

  on(SearchActions.setSearchQuery, (state, { query }): SearchState => ({
    ...state,
    query,
  })),

  on(SearchActions.updateFilters, (state, { filters }): SearchState => ({
    ...state,
    filters: {
      ...state.filters,
      ...filters,
    },
  })),

  on(SearchActions.showFilterPanel, (state): SearchState => ({
    ...state,
    isFilterPanelVisible: true,
  })),

  on(SearchActions.hideFilterPanel, (state): SearchState => ({
    ...state,
    isFilterPanelVisible: false,
  })),

  on(SearchActions.submitSearch, (state): SearchState => {
    // Handle search submission (could trigger effects)
    console.log('Search submitted:', state.query, state.filters);
    return state;
  })
);
