import { Injectable } from '@angular/core';
import { UntypedFormGroup } from '@angular/forms';

@Injectable({
  providedIn: 'root'
})
export class TrimFormFieldService {

  constructor() { }

  trimFormField(formData, formGroup, childformGroup?) {
    return new Promise((resolve) => {
      let control;
      const formDataKeys = Object.keys(formData);
      formDataKeys.forEach(element => {
        if (typeof formData[element] === 'string' && formData[element] !== null && formData[element] !== undefined) {
          formData[element] = formData[element].trim();
          if (childformGroup) {
            control = (formGroup.get(childformGroup) as UntypedFormGroup).get(element);
          } else {
            control = formGroup.get(element);
          }
          control.setValue(formData[element]);
        }
      });
      resolve(formData);
    });
  }
}
