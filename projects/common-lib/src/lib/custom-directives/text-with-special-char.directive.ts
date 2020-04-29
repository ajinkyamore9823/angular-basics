import { Directive, HostListener } from '@angular/core';

@Directive({
    selector: 'input[TextWithSpecialChar]'
})

/*
An angular custom directive used to accept only text for input field
*/

export class TextWithSpecialCharDirective {

    constructor() { }
    @HostListener('keypress', ['$event']) onInput(event) {

        const charCode = (event.which) ? event.which : event.keyCode;
        if ((charCode < 97 || charCode > 122) && (charCode < 65 || charCode > 90) && charCode !== 32) {
            if (charCode >= 48 && charCode <= 57) {
                return false;
            }
        }
        return true;

    }
}
