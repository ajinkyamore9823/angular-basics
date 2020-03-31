import { Directive, ElementRef, HostListener, Input } from '@angular/core';

@Directive({
  selector: 'input[NumberOnly]'
})


/*
An angular custom directive used to accept telephone numbers
permitting only numeric characters along with '+' sign
*/
export class NumberOnlyDirective {

  @Input() allowDot = false;
  constructor() { }

  @HostListener('keypress', ['$event']) onInput(event) {

    const charCode = (event.which) ? event.which : event.keyCode;
    if (this.allowDot && charCode === 46) {
      return true;
    }
    if (charCode > 31 && (charCode < 48 || charCode > 57)) {
      return false;
    }
    return true;

  }

}
