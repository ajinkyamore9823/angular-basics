import { Directive, HostListener, Input } from '@angular/core';

@Directive({
  selector: 'input[TextNumberOnly]'
})

/*
An Angular custom directive used to accept only alpha-numeric characters
*/

/*
  // jscpd:ignore-start
*/
export class TextNumberOnlyDirective {

  @Input() allowSpaces = true;
  constructor() { }

  @HostListener('keypress', ['$event']) onInput(event) {

    const charCode = (event.which) ? event.which : event.keyCode;
    if (!this.allowSpaces && charCode === 32) {
      return false;
    }
    if (charCode > 31 && (charCode < 48 || charCode > 57) && (charCode < 65 || charCode > 90) && (charCode < 97 || charCode > 122)
        && charCode !== 32) {
      return false;
    }
    return true;

  }

}
 /*
    // jscpd:ignore-end
*/

