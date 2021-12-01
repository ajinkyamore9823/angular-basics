import { Directive, ElementRef, HostListener, Input } from '@angular/core';
import { MatFormField } from '@angular/material/form-field';

@Directive({
  selector: 'mat-select[dropdownFocusToggler]'
})

/*
An angular custom directive used to focus and un-focus mat-select.
*/

export class FocusDirective {

  constructor(private elmentRef: ElementRef) { }

  @Input('dropdownFocusToggler') matFormField: MatFormField;

  @HostListener('openedChange', ['$event']) onOpenedChange(status: boolean) {
    if (!(this.matFormField && this.matFormField._elementRef && this.matFormField._elementRef.nativeElement)) {
      return;
    }
    if (status) {
      this.matFormField._elementRef.nativeElement.classList.add('mat-focused');
    } else {
      this.matFormField._elementRef.nativeElement.classList.remove('mat-focused');
    }
  }

}
