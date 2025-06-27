import { Component, ElementRef } from '@angular/core';
import { TooltipPosition, TooltipTheme } from './tooltip.enums';
import { NgClass, NgIf } from '@angular/common';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-kpit-tooltip',
  standalone: true,
  imports: [NgClass, NgIf, TranslateModule],
  templateUrl: './kpit-tooltip.component.html',
  styleUrls: ['./kpit-tooltip.component.scss'],
})
export class KpitTooltipComponent {
  position: TooltipPosition = TooltipPosition.DEFAULT;
  theme: TooltipTheme = TooltipTheme.DEFAULT;
  tooltip = '';
  left = 0;
  top = 0;
  visible = false;
  tooltipVisible = true;

  hostElement: HTMLElement;

  constructor(private elementRef: ElementRef) {
    this.hostElement = elementRef.nativeElement;
  }
}
