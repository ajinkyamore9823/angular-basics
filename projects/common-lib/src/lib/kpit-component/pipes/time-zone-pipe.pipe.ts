import { Pipe, PipeTransform } from '@angular/core';
import { formatDate } from '@angular/common';

@Pipe({
  name: 'timeZonePipe'
})
export class TimeZonePipePipe implements PipeTransform {

  transform(value: any, args?: any): any {

    if (value !== null && value !== undefined && !Number.isNaN(value) && value !== '') {
      let DateUTC: number;
      let intermediateFormatedTime;
      let finalFormatedTime;

      if (value.indexOf('T') < 0) {
        /*
         // jscpd:ignore-start
       */
        try {
          DateUTC = new Date(value + ' UTC').getTime();
          intermediateFormatedTime = new Date(DateUTC);
          // const finalFormatedTime = intermediateFormatedTime.toDateString() + ' ' + intermediateFormatedTime.toLocaleTimeString();
          finalFormatedTime = formatDate(intermediateFormatedTime, 'dd/MM/yyyy HH:mm:ss', 'en-US');
        } catch (e) {
          console.log('catch', e);
          console.log('if value ', value);
          if (value.includes('+00')) {
            DateUTC = new Date(value).getTime();
          } else {
            DateUTC = new Date(value + 'Z').getTime();
          }
          intermediateFormatedTime = new Date(DateUTC);
          finalFormatedTime = formatDate(intermediateFormatedTime, 'dd/MM/yyyy HH:mm:ss', 'en-US');
        }
        /*
         // jscpd:ignore-end
       */
        return finalFormatedTime;
      } else {
        const temp1 = value.split('T');
        value = temp1[0] + ' ' + temp1[1];
        try {
          DateUTC = new Date(value + ' UTC').getTime();
          intermediateFormatedTime = new Date(DateUTC);
          // const finalFormatedTime = intermediateFormatedTime.toDateString() + ' ' + intermediateFormatedTime.toLocaleTimeString();
          finalFormatedTime = formatDate(intermediateFormatedTime, 'dd/MM/yyyy HH:mm:ss', 'en-US');
        } catch (e) {
          console.log('catch', e);
          console.log('else value ', value);
          DateUTC = new Date(value).getTime();
          intermediateFormatedTime = new Date(DateUTC);
          finalFormatedTime = formatDate(intermediateFormatedTime, 'dd/MM/yyyy HH:mm:ss', 'en-US');
        }
        return finalFormatedTime;
      }
    } else {
      console.error('invalid time zone pipe input');
      return '-';
    }
  }
}
