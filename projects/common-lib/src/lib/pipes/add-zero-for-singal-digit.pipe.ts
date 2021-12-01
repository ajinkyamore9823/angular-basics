import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'addZeroForSingleDigit'
})

/*
Custom pipe for appending zero in case of single digit number.
*/
export class AddZeroForSingalDigitPipe implements PipeTransform {

  transform(value: any, ...args: any[]): any {
    if (value > 0 && value < 10) {
      return '0' + value;
    } else {
      return value;
    }
  }

}
