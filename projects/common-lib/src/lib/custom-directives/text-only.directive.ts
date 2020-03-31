import { Directive, HostListener, Input } from '@angular/core';

@Directive({
  selector: 'input[TextOnly]'
})

/*
An angular custom directive used to accept only text for input field
*/

export class TextOnlyDirective {

  @Input() allowDashLine = false;
  @Input() allowSpaces = true;
  @Input() allowGermanCharacters = false;
  constructor() { }
  @HostListener('keypress', ['$event']) onInput(event) {

    const charCode = (event.which) ? event.which : event.keyCode;
    if (!this.allowSpaces && charCode === 32) {
      return false;
    }
    if (this.allowGermanCharacters && (charCode > 192 && charCode < 255)) {
      if (charCode === 215 || charCode === 247) { // excluding multiplication and division symbols
        return false;
      } else {
        return true;
      }
    }
    if ((charCode < 97 || charCode > 122) && (charCode < 65 || charCode > 90) && charCode !== 32) {
      if ((this.allowDashLine && charCode === 45)) {
        return true;
      } else {
        return false;
      }
    }
    return true;

  }
}
