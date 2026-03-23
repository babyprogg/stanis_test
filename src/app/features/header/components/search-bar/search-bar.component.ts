import {
  Component,
  Input,
  Output,
  EventEmitter,
  ChangeDetectionStrategy,
  ViewChild,
  ElementRef,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IconComponent } from '../../../../shared/components/icon/icon.component';
import {
  searchExpandAnimation,
  buttonAppearAnimation,
} from '../../animations/header.animations';

@Component({
  selector: 'app-search-bar',
  standalone: true,
  imports: [CommonModule, FormsModule, IconComponent],
  templateUrl: './search-bar.component.html',
  styleUrls: ['./search-bar.component.scss'],
  animations: [searchExpandAnimation, buttonAppearAnimation],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SearchBarComponent {
  @Input() isExpanded = false;
  @Input() query = '';

  @Output() searchToggle = new EventEmitter<void>();
  @Output() searchSubmit = new EventEmitter<string>();
  @Output() queryChange = new EventEmitter<string>();
  @Output() closeSearch = new EventEmitter<void>();

  @ViewChild('searchInput') searchInput!: ElementRef<HTMLInputElement>;

  onSearchIconClick(): void {
    if (!this.isExpanded) {
      this.searchToggle.emit();
      // Focus input after animation starts
      setTimeout(() => {
        this.searchInput?.nativeElement?.focus();
      }, 100);
    }
  }

  onCloseClick(): void {
    this.closeSearch.emit();
  }

  onQueryInput(event: Event): void {
    const value = (event.target as HTMLInputElement).value;
    this.queryChange.emit(value);
  }

  onSubmit(): void {
    if (this.query.trim()) {
      this.searchSubmit.emit(this.query);
    }
  }

  onKeydown(event: KeyboardEvent): void {
    if (event.key === 'Escape') {
      this.closeSearch.emit();
    } else if (event.key === 'Enter') {
      this.onSubmit();
    }
  }
}
