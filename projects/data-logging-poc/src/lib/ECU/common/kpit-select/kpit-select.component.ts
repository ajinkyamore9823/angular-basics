import { NgClass, NgFor, NgIf } from '@angular/common';
import {
  Component,
  ElementRef,
  EventEmitter,
  HostListener,
  Input,
  Output,
  forwardRef,
} from '@angular/core';
import {
  ControlValueAccessor,
  NG_VALUE_ACCESSOR,
  ReactiveFormsModule,
} from '@angular/forms';
import { TranslateModule } from '@ngx-translate/core';
import { SelectOption } from '../../interfaces/common-enum';
import { AssetUrlPipeStandalone } from '../../Pipe/asset-url.pipe';

@Component({
  selector: 'app-kpit-select',
  standalone: true,
  imports: [
    NgFor,
    NgIf,
    NgClass,
    TranslateModule,
    ReactiveFormsModule,
    AssetUrlPipeStandalone,
  ],
  templateUrl: './kpit-select.component.html',
  styleUrls: ['./kpit-select.component.scss'],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => KpitSelectComponent),
      multi: true,
    },
  ],
})
export class KpitSelectComponent implements ControlValueAccessor {
  constructor(public elementRef: ElementRef) {}

  @Input() disabled: boolean = false;
  @Input() options: SelectOption[] = [];
  @Input() selectedOption: SelectOption | undefined;
  @Input() label: string = '';
  @Input() required: boolean = false;
  @Input() customClass: string;
  @Input() NgClass: string | string[] | Set<string> | { [klass: string]: any };
  @Input() isSearchable: boolean = false;
  @Output() valueChange: EventEmitter<SelectOption> =
    new EventEmitter<SelectOption>();

  showDropdown: boolean = false;
  filteredOptions: SelectOption[] = [];
  searchInput: string = '';
  focusedOptionIndex: number = -1;

  /** This is toggleDropdown */
  toggleDropdown(openedByKeyboard: boolean = false) {
    if (!this.disabled) {
      this.showDropdown = !this.showDropdown;
      if (this.isSearchable) {
        this.searchInput = '';
        this.filteredOptions = this.options;
      }
      if (this.showDropdown) {
        // If opened by keyboard, focus the first option
        this.focusedOptionIndex = openedByKeyboard ? 0 : -1;
      }
    }
  }

  onTouched: any = () => {};

  /**
   *
   * Show data on selection
   *  */
  onSelectOption(option: SelectOption) {
    this.selectedOption = option;
    this.showDropdown = false;
    this.valueChange?.emit(option);
  }

  /**
   *
   * Write value on selection
   *
   * */
  writeValue(): void {
    const value = this.selectedOption;
    this.selectedOption = value;
  }

  /**
   *
   * register data on change
   * */
  registerOnChange(fn: any): void {
    this.valueChange.subscribe(fn);
  }

  /**
   *
   * Register data on touch
   * */
  registerOnTouched(fn: any): void {
    this.onTouched = fn;
  }

  /**
   *
   * Disabled button
   *  */
  setDisabledState(): void {
    const disabled = this.disabled;
    this.disabled = disabled;
  }

  /**
   *
   * hide dropdown click outside
   *  */
  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent) {
    if (!this.elementRef.nativeElement.contains(event.target)) {
      this.showDropdown = false;
    }
  }

  onSearchInputChange(event: any) {
    this.searchInput = event.target.value;
    this.filteredOptions = this.options.filter((option) =>
      option.label.toLowerCase().includes(this.searchInput.toLowerCase()),
    );
  }

  onSearchKeyDown(event: KeyboardEvent) {
    if (event.key === 'Enter') {
      event.preventDefault();
    } else if (event.key === 'ArrowDown') {
      event.preventDefault();
      // Move focus to the first option
      if (
        (this.isSearchable
          ? this.filteredOptions.length
          : this.options.length) > 0
      ) {
        this.focusedOptionIndex = 0;
        // Focus the first option element
        setTimeout(() => {
          const optionElements =
            this.elementRef.nativeElement.querySelectorAll('.optionBgHover');
          if (optionElements[0]) {
            (optionElements[0] as HTMLElement).focus();
          }
        });
      }
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      // Move focus to the last option
      const optionsLength = this.isSearchable
        ? this.filteredOptions.length
        : this.options.length;
      if (optionsLength > 0) {
        this.focusedOptionIndex = optionsLength - 1;
        setTimeout(() => {
          const optionElements =
            this.elementRef.nativeElement.querySelectorAll('.optionBgHover');
          if (optionElements[optionsLength - 1]) {
            (optionElements[optionsLength - 1] as HTMLElement).focus();
          }
        });
      }
    }
  }

  onDropdownKeydown(event: KeyboardEvent) {
    if ((event.key === 'Enter' || event.key === ' ') && !this.disabled) {
      event.preventDefault();
      // Pass true if opened by keyboard
      this.toggleDropdown(true);
      return;
    }
  }

  onOptionKeydown(event: KeyboardEvent, option: SelectOption, index: number) {
    const optionsLength = this.isSearchable
      ? this.filteredOptions.length
      : this.options.length;
    if (event.key === 'Enter') {
      event.preventDefault();
      this.onSelectOption(option);
    } else if (event.key === 'ArrowDown') {
      event.preventDefault();
      if (index < optionsLength - 1) {
        this.focusedOptionIndex = index + 1;
        setTimeout(() => {
          const optionElements =
            this.elementRef.nativeElement.querySelectorAll('.optionBgHover');
          if (optionElements[index + 1]) {
            (optionElements[index + 1] as HTMLElement).focus();
          }
        });
      }
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      if (index > 0) {
        this.focusedOptionIndex = index - 1;
        setTimeout(() => {
          const optionElements =
            this.elementRef.nativeElement.querySelectorAll('.optionBgHover');
          if (optionElements[index - 1]) {
            (optionElements[index - 1] as HTMLElement).focus();
          }
        });
      } else if (this.isSearchable) {
        // Move focus back to search input
        this.focusedOptionIndex = -1;
        setTimeout(() => {
          const searchInput = this.elementRef.nativeElement.querySelector(
            '.search-input-dropdown',
          );
          if (searchInput) {
            (searchInput as HTMLElement).focus();
          }
        });
      }
    } else if (event.key === 'Escape') {
      event.preventDefault();
      this.toggleDropdown();
    }
  }
}
