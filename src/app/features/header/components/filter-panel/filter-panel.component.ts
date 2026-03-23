import {
  Component,
  Input,
  Output,
  EventEmitter,
  ChangeDetectionStrategy,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { SearchFilters } from '../../../../core/store/search/search.state';
import { filterPanelAnimation } from '../../animations/header.animations';

@Component({
  selector: 'app-filter-panel',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './filter-panel.component.html',
  styleUrls: ['./filter-panel.component.scss'],
  animations: [filterPanelAnimation],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FilterPanelComponent {
  @Input() isVisible = false;
  @Input() filters: SearchFilters = { author: '' };

  @Output() filtersChange = new EventEmitter<Partial<SearchFilters>>();

  onAuthorChange(event: Event): void {
    const value = (event.target as HTMLInputElement).value;
    this.filtersChange.emit({ author: value });
  }
}
