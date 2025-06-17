import { Injectable } from '@angular/core';
import moment from 'moment';
import * as momentTz from 'moment-timezone'

const SELECTED_TIMEZONE = 'Etc/UTC';
const TABLE_TIMESTAMP = 'MMM DD, YYYY, hh:mm:ss A';
const FILE_NAME_TIMESTAMP = 'YYYYMMDD_HHmmss';

@Injectable({
  providedIn: 'root'
})

export class TimezoneService {

  constructor() {
    this.setDefaultTimezone();
  }

  setDefaultTimezone() {
    momentTz.tz.setDefault(SELECTED_TIMEZONE);
  }

  formatDateToString(date: any) {
    return date ? moment(date).format(TABLE_TIMESTAMP).toString() : '';
  }

  getCurrentTimestamp() {
    return moment().format(FILE_NAME_TIMESTAMP);
  }

  formatDateToISOString(date, endOfDay?) {
    let formattedDate;
    if(moment().isUTC()) {
      if(endOfDay) {
        formattedDate = moment(date).local().endOf('day').format('YYYY-MM-DD[T]HH:mm:ss.SSS[Z]');
      } else {
        formattedDate = moment(date).local().format('YYYY-MM-DD[T]HH:mm:ss.SSS[Z]');
      }
    } else {
      formattedDate = moment(date).toISOString();
    }
    return date ? formattedDate : '';
  }
}
