import { createAction, props } from '@ngrx/store';
import { SearchFilters } from './search.state';

export const toggleSearch = createAction('[Header] Toggle Search');

export const openSearch = createAction('[Header] Open Search');

export const closeSearch = createAction('[Header] Close Search');

export const setSearchQuery = createAction(
  '[Header] Set Search Query',
  props<{ query: string }>()
);

export const updateFilters = createAction(
  '[Header] Update Filters',
  props<{ filters: Partial<SearchFilters> }>()
);

export const showFilterPanel = createAction('[Header] Show Filter Panel');

export const hideFilterPanel = createAction('[Header] Hide Filter Panel');

export const submitSearch = createAction(
  '[Header] Submit Search',
  props<{ query: string; filters: SearchFilters }>()
);
