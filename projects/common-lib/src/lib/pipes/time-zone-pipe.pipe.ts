import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'timeZonePipe'
})
export class TimeZonePipePipe implements PipeTransform {

  transform(value: any, args?: any): any {

    if (value !== null && value !== undefined && value !== NaN && value !== '') {

      const DateUTC: number = new Date(value + ' UTC').getTime();
      const finalFormatedTime = new Date(DateUTC);

      return finalFormatedTime;
    } else {
      console.error('invalid time zone pipe input');
      return;
    }

  }

}
