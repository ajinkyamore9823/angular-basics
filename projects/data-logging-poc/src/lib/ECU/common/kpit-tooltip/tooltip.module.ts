import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';
import {KpitTooltipComponent} from './kpit-tooltip.component';
import {TooltipDirective} from './tooltip.directive';

@NgModule({
  declarations: [
    TooltipDirective
  ],
  imports: [
    CommonModule,
    KpitTooltipComponent
  ],
  exports: [TooltipDirective]
})
export class TooltipModule {
}
