import { UntypedFormControl } from '@angular/forms';

/**
 * Custom Email validator to check if email contains dot character after @ character.
 * @param formControl
 * @returns null if input is empty and error object otherwise
 */
export function emailValidator(control: UntypedFormControl) {
    if (control.value) {
      const matches = control.value.match(/[a-z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[a-z0-9!#$%&'*+/=?^_`{|}~-]+)*@(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z0-9](?:[a-z0-9-]*[a-z0-9])?/);
      return matches ? null : { 'invalidEmail': true };
    }    
    return null;
}
