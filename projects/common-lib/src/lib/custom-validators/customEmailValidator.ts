import { FormControl } from '@angular/forms';

/**
 * Custom Email validator to check if email contains dot character after @ character.
 * @param formControl
 * @returns null if input is empty and error object otherwise
 */
export function emailValidator(control: FormControl) {
    if (control.value !== null && control.value !== '') {
        const splitEmail = control.value.split('@');
        if ( (splitEmail[1] !== undefined) && (splitEmail[1].lastIndexOf('.')) === -1) {
            return { invalidEmail: true };
        }
    }
    return null;
}
