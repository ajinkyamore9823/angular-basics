import { UntypedFormGroup, ValidationErrors, UntypedFormControl, FormGroupDirective, NgForm } from '@angular/forms';
import { ErrorStateMatcher } from '@angular/material/core';

export class PasswordMatchValidator {
    /* Password Match for Formgroup Validator */
    static validate(registrationFormGroup: UntypedFormGroup): ValidationErrors | null {
        const password = registrationFormGroup.controls.password.value;
        const confirmPassword = registrationFormGroup.controls.confirmPassword.value;
        if (confirmPassword && (confirmPassword.length <= 0)) {
            return null;
        }

        if (confirmPassword !== password) {
            return {
                doesMatchPassword: true
            };
        }
        return null;
    }
}

export class ConfirmValidPasswordMatcher implements ErrorStateMatcher {
    /* Error when invalid control is touched. */
    isErrorState(control: UntypedFormControl | null, form: FormGroupDirective | NgForm | null): boolean {
        return control.parent.invalid && control.touched;
    }
}
