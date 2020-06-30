import { Pipe, PipeTransform } from '@angular/core';
import { formatDate } from '@angular/common';

@Pipe({
  name: 'timeZonePipe'
})
export class TimeZonePipePipe implements PipeTransform {

  transform(value: any, args?: any): any {

    if (value !== null && value !== undefined && value !== NaN && value !== '') {

      if (value.indexOf('T') < 0){
        const DateUTC: number = new Date(value + ' UTC').getTime();
        const intermediateFormatedTime = new Date(DateUTC);
  
        // const finalFormatedTime = intermediateFormatedTime.toDateString() + ' ' + intermediateFormatedTime.toLocaleTimeString();
        const finalFormatedTime = formatDate(intermediateFormatedTime, 'dd/MM/yyyy HH:mm:ss', 'en-US');
  
        return finalFormatedTime;
      } else {
        //const temp = value.split('+');
        const temp1 = value.split('T');

        value = temp1[0] + ' ' + temp1[1];
        const DateUTC: number = new Date(value + ' UTC').getTime();
        const intermediateFormatedTime = new Date(DateUTC);
  
        // const finalFormatedTime = intermediateFormatedTime.toDateString() + ' ' + intermediateFormatedTime.toLocaleTimeString();
        const finalFormatedTime = formatDate(intermediateFormatedTime, 'dd/MM/yyyy HH:mm:ss', 'en-US');
  
        return finalFormatedTime;
      }

      
    } else {
      console.error('invalid time zone pipe input');
      return 'N/A';
    }

  }

}
