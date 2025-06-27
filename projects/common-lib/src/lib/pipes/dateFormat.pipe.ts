import { Pipe, PipeTransform } from '@angular/core';
import moment from 'moment';

const TIMESTAMP = 'MMM DD, YYYY, hh:mm:ss A';

@Pipe({ name: 'formatDate' })
export class DateFormatPipe implements PipeTransform {
  transform(date: any) {
    return date ? moment(date).format(TIMESTAMP).toString() : 'NA';
  }
}