import {
  AfterViewInit,
  Component,
  ElementRef,
  EventEmitter,
  Input,
  OnChanges,
  OnInit,
  Output,
  SimpleChanges,
  ViewChild,
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AssetUrlPipeStandalone } from '../../Pipe/asset-url.pipe';

@Component({
  selector: 'app-time-picker',
  standalone: true,
  imports: [AssetUrlPipeStandalone, FormsModule],
  templateUrl: './time-picker.component.html',
  styleUrls: ['./time-picker.component.scss'],
})
export class TimePickerComponent implements OnInit, OnChanges, AfterViewInit {
  @Input() time!: {
    hour: number;
    minute: number;
    second: number;
  };
  hours: string;
  minutes: string;
  seconds: number;
  @Output() timeChange = new EventEmitter<{
    hour: number;
    minute: number;
    second: number;
  }>();
  firstFocusDone = false;

  @ViewChild('hourInput', { static: false })
  hourInputRef: ElementRef<HTMLInputElement>;

  /**
   *
   * ngOnChanges
   *  */
  ngOnChanges(changes: SimpleChanges): void {
    const { hour, minute } = changes?.['time']?.['currentValue'] ?? '';
    this.hours = this.padSingleDigit(hour);
    this.minutes = this.padSingleDigit(minute);
  }

  /**
   *
   * ngOnInit
   *  */
  ngOnInit() {
    const now = new Date();

    if (this.time) {
      this.hours = this.padSingleDigit(this.time.hour);
      this.minutes = this.padSingleDigit(this.time.minute);
    } else {
      this.hours = this.padSingleDigit(now.getHours());
      this.minutes = this.padSingleDigit(now.getMinutes());
    }
    this.seconds = now.getSeconds();
  }
  /**
   *
   * increaseHours
   *  */
  increaseHours() {
    this.adjustTime(1, 'hours');
  }
  /**
   *
   * decreaseHours
   *  */
  decreaseHours() {
    this.adjustTime(-1, 'hours');
  }
  /**
   *
   * increaseMinutes
   *  */
  increaseMinutes() {
    this.adjustTime(1, 'minutes');
  }
  /**
   *
   * decreaseMinutes
   *  */
  decreaseMinutes() {
    this.adjustTime(-1, 'minutes');
  }
  /**
   *
   * adjustTime
   *  */
  adjustTime(amount: number, unit: 'hours' | 'minutes') {
    if (unit === 'hours') {
      this.hours = this.calculateTime(this.hours, amount, 24);
    } else if (unit === 'minutes') {
      const newMinutes = this.calculateTime(this.minutes, amount, 60);
      if (amount > 0 && newMinutes === '00') {
        this.hours = this.calculateTime(this.hours, 1, 24);
      } else if (amount < 0 && newMinutes === '59') {
        this.hours = this.calculateTime(this.hours, -1, 24);
      }
      this.minutes = newMinutes;
    }
    this.emitTime();
  }
  /**
   *
   * calculateTime
   *  */
  calculateTime(current: string, amount: number, limit: number): string {
    const newValue = (parseInt(current, 10) + amount + limit) % limit;
    return this.padSingleDigit(newValue);
  }
  /**
   *
   * padSingleDigit
   *  */
  padSingleDigit(value: number): string {
    return value < 10 ? '0' + value : value.toString();
  }
  /**
   *
   * emitTime
   *  */
  emitTime() {
    this.timeChange.emit({
      hour: parseInt(this.hours),
      minute: parseInt(this.minutes),
      second: this.seconds,
    });
  }

  onTimeInputKeydown(event: KeyboardEvent, unit: 'hours' | 'minutes') {
    if (event.key === 'ArrowUp') {
      event.preventDefault();
      if (unit === 'hours') {
        this.increaseHours();
      } else if (unit === 'minutes') {
        this.increaseMinutes();
      }
    } else if (event.key === 'ArrowDown') {
      event.preventDefault();
      if (unit === 'hours') {
        this.decreaseHours();
      } else if (unit === 'minutes') {
        this.decreaseMinutes();
      }
    }
  }

  ngAfterViewInit() {
    if (this.hourInputRef && !this.firstFocusDone) {
      setTimeout(() => {
        this.hourInputRef.nativeElement.focus();
        this.firstFocusDone = true;
      });
    }
  }

  focusHour() {
    if (this.hourInputRef) {
      this.hourInputRef.nativeElement.focus();
    }
  }
}
