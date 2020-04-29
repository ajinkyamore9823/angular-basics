import { Injectable } from '@angular/core';
import { DatePipe } from '@angular/common';


@Injectable({
  providedIn: 'root'
})
export class DayDateService {

  constructor() { }

  transformDayDate(value: any): any {
    const datePipe = new DatePipe('en-US');
    value = datePipe.transform(value, 'EEEE , d, MMM y');
    value = value.split(',');
    if (Number(value[1]) === 1 || Number(value[1]) === 21 || Number(value[1]) === 31) {
      return  value[1] + 'st'.sup() + value[2];
    } else if (Number(value[1]) === 2 || Number(value[1]) === 22) {
      return value[1] + 'nd'.sup() + value[2];
    } else if (Number(value[1]) === 3 || Number(value[1]) === 23) {
      return value[1] + 'rd'.sup() + value[2];
    } else {
      return value[1] + 'th'.sup() + value[2];
    }

  }
}
