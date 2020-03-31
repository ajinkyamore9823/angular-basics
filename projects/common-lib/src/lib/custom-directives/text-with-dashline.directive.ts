import { Directive, HostListener, Input } from '@angular/core';

@Directive({
    selector: 'input[TextWithDashline]'
})

/*
An angular custom directive used to accept only text for input field
*/

export class TextWithDashlineDirective {

    @Input() allowNumbers = false;
    constructor() { }
    @HostListener('keypress', ['$event']) onInput(event) {
        const charCode = (event.which) ? event.which : event.keyCode;
        if ((charCode < 97 || charCode > 122) && (charCode < 65 || charCode > 90) && charCode !== 32) {
            if (this.allowNumbers && charCode >= 48 && charCode <= 57) {
                return true;
            }
            if (charCode !== 45) {
                return false;
            }
        }
        return true;

    }
}
