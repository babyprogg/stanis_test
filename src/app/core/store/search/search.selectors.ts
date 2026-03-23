import { createFeatureSelector, createSelector } from '@ngrx/store';
import { SearchState } from './search.state';

export const selectSearchState = createFeatureSelector<SearchState>('search');

export const selectIsSearchExpanded = createSelector(
  selectSearchState,
  (state: SearchState) => state.isExpanded
);

export const selectSearchQuery = createSelector(
  selectSearchState,
  (state: SearchState) => state.query
);

export const selectSearchFilters = createSelector(
  selectSearchState,
  (state: SearchState) => state.filters
);

export const selectIsFilterPanelVisible = createSelector(
  selectSearchState,
  (state: SearchState) => state.isFilterPanelVisible
);

export const selectSearchData = createSelector(
  selectSearchQuery,
  selectSearchFilters,
  (query, filters) => ({ query, filters })
);
