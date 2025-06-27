import { CommonModule, NgIf } from '@angular/common';
import { Component, Input, Output, EventEmitter } from '@angular/core';
import { TooltipPosition } from '../kpit-tooltip/tooltip.enums';
import { TooltipModule } from '../kpit-tooltip/tooltip.module';
import { TranslateModule } from '@ngx-translate/core';
import { AssetUrlPipeStandalone } from '../../Pipe/asset-url.pipe';

@Component({
  selector: 'app-kpit-button',
  standalone: true,
  imports: [NgIf, TooltipModule, TranslateModule, CommonModule, AssetUrlPipeStandalone],
  templateUrl: './kpit-button.component.html',
  styleUrls: ['./kpit-button.component.scss'],
})
export class KpitButtonComponent {
  @Input() buttonText: string = '';
  @Input() buttonClass: string = '';
  @Input() icon: string;
  @Input() buttonIcon: boolean = false;
  @Input() styles: any;
  @Input() imgIcon: boolean = false;
  @Input() tooltip: string;
  @Input() toolTipShow: boolean = true;
  @Input() disabled: boolean = false;
  @Input() customNgClass:
    | string
    | string[]
    | Set<string>
    | { [klass: string]: any };

  @Output() buttonClick: EventEmitter<void> = new EventEmitter<void>();

  TooltipPosition: typeof TooltipPosition = TooltipPosition;
  x = 0;
  y = 0;
  coordinates = '';
  show = true;

  /** This is button emitter */
  onClick(): void {
    this.buttonClick.emit();
  }
}
