import { Directive, HostListener } from '@angular/core';

@Directive({
  selector: 'input'
})
// this directive will auto apply to all input fields in applications
// this directive will restrict space at the start of the input
export class RestrictStartSpaceForInputDirective {


  constructor() { }


  @HostListener('input', ['$event'])
  onInput(event: InputEvent) {
    const input = event.target as HTMLInputElement;
    const value = input.value;
    if (value && value.startsWith(' ')) {
      input.value = value.trimLeft();
    }
  }

  @HostListener('keydown', ['$event'])
  onKeyDown(event: KeyboardEvent) {
    const input = event.target as HTMLInputElement;
    if (event.key === ' ' && input.selectionStart === 0 && input.selectionEnd === 0) {
      event.preventDefault();
    }
  }

}
