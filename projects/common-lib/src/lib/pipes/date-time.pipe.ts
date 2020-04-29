import { Pipe, PipeTransform } from '@angular/core';
import { DatePipe } from '@angular/common';

@Pipe({
  name: 'dateTime'
})
/*
Custom angular pipe for formating date and time
*/
export class DateTimePipe implements PipeTransform {

  transform(value: any, ...args: any[]): any {
    const datePipe = new DatePipe('en-US');
    value = datePipe.transform(value, 'd, MMM y h:mm a');
    value = value.split(',');
    if (Number(value[0]) === 1 || Number(value[0]) === 21 || Number(value[0]) === 31) {
      return value[0] + 'st' + value[1];
    } else if (Number(value[0]) === 2 || Number(value[0]) === 22) {
      return value[0] + 'nd' + value[1];
    } else if (Number(value[0]) === 3 || Number(value[0]) === 23) {
      return value[0] + 'rd' + value[1];
    } else {
      return  value[0] + 'th' + value[1];
    }
  }

}
