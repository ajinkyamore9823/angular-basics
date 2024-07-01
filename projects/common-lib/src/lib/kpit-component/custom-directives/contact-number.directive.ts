import { Directive, ElementRef, HostListener, Input } from '@angular/core';

@Directive({
  selector: 'input[ContactNumber]'
})


/*
An angular custom directive used to accept telephone numbers
permitting only numeric characters along with '+' sign
*/

/*
    // jscpd:ignore-start
  */
export class ContactNumberDirective {

  constructor() { }

  @HostListener('keypress', ['$event']) onInput(event) {

    const charCode = (event.which) ? event.which : event.keyCode;
    if (charCode > 31 && (charCode < 48 || charCode > 57) && charCode !== 43 && charCode !== 32) {
      return false;
    }
    return true;

  }

}
/*
    // jscpd:ignore-end
  */
