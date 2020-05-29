import { Pipe, PipeTransform } from '@angular/core';
import { formatDate } from '@angular/common';

@Pipe({
  name: 'timeZonePipe'
})
export class TimeZonePipePipe implements PipeTransform {

  transform(value: any, args?: any): any {

    if (value !== null && value !== undefined && value !== NaN && value !== '') {

      const DateUTC: number = new Date(value + ' UTC').getTime();
      const intermediateFormatedTime = new Date(DateUTC);

      // const finalFormatedTime = intermediateFormatedTime.toDateString() + ' ' + intermediateFormatedTime.toLocaleTimeString();
      const finalFormatedTime = formatDate(intermediateFormatedTime, 'dd/MM/yyyy HH:mm:ss', 'en-US');

      return finalFormatedTime;
    } else {
      console.error('invalid time zone pipe input');
      return 'N/A';
    }

  }

}
