import { Injectable } from '@angular/core';
import { formatDate } from '@angular/common';

@Injectable({
  providedIn: 'root'
})
export class TimeZoneService {

  constructor() { }

  UTCtoLocalTimeZone(value: any): any {
    if (value !== null && value !== undefined && !Number.isNaN(value) && value !== '') {

      const DateUTC: number = new Date(value + ' UTC').getTime();

      const intermediateFormatedTime = new Date(DateUTC);

      const finalFormatedTime = intermediateFormatedTime.toDateString() + ' ' + intermediateFormatedTime.toLocaleTimeString();

      return finalFormatedTime;
    } else {
      return 'NA';
    }
  }
  UTCtoLocalTimeZoneCustomString(value: any): any {
    if (value !== null && value !== undefined && !Number.isNaN(value) && value !== '') {
      let DateUTC: number;
      let intermediateFormatedTime;
      let finalFormatedTime;
      try {
        DateUTC = new Date(value + ' UTC').getTime();
        intermediateFormatedTime = new Date(DateUTC);
        finalFormatedTime = formatDate(intermediateFormatedTime, 'dd/MM/yyyy HH:mm:ss', 'en-US');
      } catch (e) {
        console.log('catch', e);
        console.log('value ', value);
        if (value.includes('+00')) {
          DateUTC = new Date(value).getTime();
        } else {
          DateUTC = new Date(value + 'Z').getTime();
        }
        intermediateFormatedTime = new Date(DateUTC);
        finalFormatedTime = formatDate(intermediateFormatedTime, 'dd/MM/yyyy HH:mm:ss', 'en-US');
      }

      return finalFormatedTime;
    } else {
      return 'NA';
    }
  }

  UTCtoLocalTimeZoneCustomFormatString(value: any, format: string): any {
    if (value !== null && value !== undefined && !Number.isNaN(value) && value !== '') {
      const valueList = value.split('T');
      value = valueList[0] + ' ' + valueList[1];
      let DateUTC: number;
      let intermediateFormatedTime;
      let finalFormatedTime;
      try {
        DateUTC = new Date(value + ' UTC').getTime();
        intermediateFormatedTime = new Date(DateUTC);
        finalFormatedTime = formatDate(intermediateFormatedTime, format, 'en-US');
      } catch (e) {
        console.log('catch', e);
        console.log('value ', value);
        if (value.includes('+00')) {
          DateUTC = new Date(value).getTime();
        } else {
          DateUTC = new Date(value + 'Z').getTime();
        }
        intermediateFormatedTime = new Date(DateUTC);
        finalFormatedTime = formatDate(intermediateFormatedTime, format, 'en-US');
      }
      return finalFormatedTime;
    } else {
      return 'NA';
    }
  }

  UTCtoLocalTimeZoneOTAFormatStringFromSeconds(value: any): any {
    if (value !== null && value !== undefined && !Number.isNaN(value) && value !== '') {
      // const DateUTC: number = new Date(value + ' UTC');

      const intermediateFormatedTime = new Date(Date.UTC(1970, 0, 1)); // Epoch
      intermediateFormatedTime.setSeconds(value);

      const finalFormatedTime = formatDate(intermediateFormatedTime, 'dd.MM.yyyy, hh:mm a', 'en-US');

      return finalFormatedTime;
    } else {
      return 'NA';
    }
  }

  localTimeZoneToUTCTimeString(value: number): string {
    const inputTime: number = value;
    const difference: number = new Date().getTimezoneOffset();


    const outputTime = inputTime + (difference * 60 * 1000);

    const myDate = new Date(outputTime);
    const formatedDate = new Date(outputTime).toString();

    let mm = myDate.getMonth() + 1;
    let day1 = '' + myDate.getDate();;
    let month1 = '' + mm;

    if (day1.length < 2) {
      day1 = '0' + myDate.getDate();
    }

    if (month1.length < 2) {
      month1 = '0' + mm;
    }

    let hh = myDate.getHours();
    let m = '' + myDate.getMinutes();
    let s = '' + myDate.getSeconds();
    if (m.length < 2) {
      m = '0' + myDate.getMinutes();
    }
    if (s.length < 2) {
      s = '0' + myDate.getSeconds();
    }


    const myDate1 = [myDate.getFullYear(), month1, day1].join('-');
    const myTime = [hh, m, s].join(':');
    const resultDate = myDate1 + ' ' + myTime;

    return resultDate;
  }
}
