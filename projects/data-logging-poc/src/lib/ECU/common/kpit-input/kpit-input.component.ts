import { NgIf } from '@angular/common';
import {
  Component,
  EventEmitter,
  HostListener,
  Input,
  Output,
} from '@angular/core';
import { TooltipModule } from '../kpit-tooltip/tooltip.module';
import { TooltipPosition } from '../kpit-tooltip/tooltip.enums';
import { TranslateModule } from '@ngx-translate/core';
import { AssetUrlPipeStandalone } from '../../Pipe/asset-url.pipe';

@Component({
  selector: 'app-kpit-input',
  standalone: true,
  imports: [NgIf, TooltipModule, TranslateModule, AssetUrlPipeStandalone],
  templateUrl: './kpit-input.component.html',
  styleUrls: ['./kpit-input.component.scss'],
})
export class KpitInputComponent {
  @Input() label: string;
  @Input() labelVisible: boolean;
  @Input() icon: string;
  @Input() placeHolder: string;
  @Input() name: string;
  @Input() value: any;
  @Input() disabled: boolean;
  @Input() type: string;
  @Input() iconVisible: boolean;
  @Input() required: boolean;
  @Input() customClass: string;
  @Output() inputBlur: EventEmitter<void> = new EventEmitter<void>();
  @Output() clickIcon: EventEmitter<void> = new EventEmitter<void>();
  @Output() textChange: EventEmitter<string> = new EventEmitter<string>();
  @Output() inputFocus: EventEmitter<void> = new EventEmitter<void>();
  @Output() enterKeyDown: EventEmitter<void> = new EventEmitter<void>();

  TooltipPosition: typeof TooltipPosition = TooltipPosition;
  x = 0;
  y = 0;
  coordinates = '';
  show = true;

  @HostListener('mousemove', ['$event'])
  onMouseMove($event: MouseEvent): void {
    this.x = $event.clientX;
    this.y = $event.clientY;
    this.coordinates = `${this.x},${this.y}`;
  }

  /**
   *
   * This is input change emitter
   * */
  onInputChange(event: Event): void {
    const inputValue = (event.target as HTMLInputElement).value;
    this.textChange.emit(inputValue);
  }
  /** This is blur */

  onBlur(): void {
    this.inputBlur.emit();
  }

  onFocus(): void {
    this.inputFocus.emit();
  }
  onIcon(): void {
    this.clickIcon.emit();
  }

  onKeyUp(event: KeyboardEvent): void {
    // const inputValue = (event.target as HTMLInputElement).value;

    if (event.key === 'Enter') {
      this.enterKeyDown.emit();
    }
    // else if (event.key === 'Tab' && inputValue?.length === 0) {
    //   this.clickIcon.emit();
    // }
  }
}
