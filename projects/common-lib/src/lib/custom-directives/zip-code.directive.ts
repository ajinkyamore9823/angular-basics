import { Directive, ElementRef, HostListener, Input } from '@angular/core';

@Directive({
  selector: 'input[ZipCode]'
})

/*
An Angular custom directive used to accept only alpha-numeric characters
*/
export class ZipCodeDirective {

  constructor() { }

  @HostListener('keypress', ['$event']) onInput(event) {

    const charCode = (event.which) ? event.which : event.keyCode;

    if (charCode > 31 && (charCode < 48 || charCode > 57) &&
        (charCode < 65 || charCode > 90) && (charCode < 97 || charCode > 122) && charCode !== 45 && charCode !== 32) {
      return false;
    }
    return true;

  }

}