import { Component, ChangeDetectionStrategy, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';

import { NavMenuComponent } from './components/nav-menu/nav-menu.component';
import { SearchBarComponent } from './components/search-bar/search-bar.component';
import { FilterPanelComponent } from './components/filter-panel/filter-panel.component';
import { ClickOutsideDirective } from '../../shared/directives/click-outside.directive';

import { MenuItem } from './models/header.models';
import { SearchFilters } from '../../core/store/search/search.state';
import * as SearchActions from '../../core/store/search/search.actions';
import * as SearchSelectors from '../../core/store/search/search.selectors';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [
    CommonModule,
    NavMenuComponent,
    SearchBarComponent,
    FilterPanelComponent,
    ClickOutsideDirective,
  ],
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HeaderComponent {
  private readonly store = inject(Store);

  // Selectors
  readonly isSearchExpanded$: Observable<boolean> = this.store.select(
    SearchSelectors.selectIsSearchExpanded
  );
  readonly searchQuery$: Observable<string> = this.store.select(
    SearchSelectors.selectSearchQuery
  );
  readonly searchFilters$: Observable<SearchFilters> = this.store.select(
    SearchSelectors.selectSearchFilters
  );
  readonly isFilterPanelVisible$: Observable<boolean> = this.store.select(
    SearchSelectors.selectIsFilterPanelVisible
  );

  // Static data
  readonly menuItems: MenuItem[] = [
    { label: 'Посещения', link: '#' },
    { label: 'Избранное', link: '#' },
    { label: 'Коллекции', link: '#' },
  ];

  onSearchToggle(): void {
    this.store.dispatch(SearchActions.openSearch());
  }

  onSearchClose(): void {
    this.store.dispatch(SearchActions.closeSearch());
  }

  onQueryChange(query: string): void {
    this.store.dispatch(SearchActions.setSearchQuery({ query }));
  }

  onFiltersChange(filters: Partial<SearchFilters>): void {
    this.store.dispatch(SearchActions.updateFilters({ filters }));
  }

  onSearchSubmit(query: string): void {
    // Get current filters and submit
    this.store.select(SearchSelectors.selectSearchFilters).subscribe((filters) => {
      this.store.dispatch(SearchActions.submitSearch({ query, filters }));
    }).unsubscribe();
  }

  onClickOutside(): void {
    this.store.dispatch(SearchActions.closeSearch());
  }
}
