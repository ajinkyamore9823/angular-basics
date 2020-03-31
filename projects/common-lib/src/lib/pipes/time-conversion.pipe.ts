import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'timeConversion'
})

/*
Formatting timestamp into to display time
*/
export class TimeConversionPipe implements PipeTransform {

  transform(value: any, ...args: any[]): any {
    let day;
    let hour;
    let minute;
    let seconds;
    seconds = Math.floor(value / 1000);
    minute = Math.floor(seconds / 60);
    hour = Math.floor(minute / 60);
    minute = minute % 60;
    day = Math.floor(hour / 24);
    hour = hour % 24;

    if (minute === 0 && day === 0 && hour > 0 ) {
      return hour + ' Hours ';
    } else if (hour === 0 && day === 0 && minute > 0 ) {
      return  minute + ' Minutes';
    } else if (hour > 0 && day === 0 && minute > 0 ) {
      return hour + ' Hours' + ', ' + minute + ' Minutes';
    } else {
      return day + ' Days, ' + hour + ' Hours' + ', ' + minute + ' Minutes';
    }


  }

  public msToTime(millisec: number) {
    let seconds: any = (millisec / 1000);
    let minutes: any = (millisec / (1000 * 60));
    let hours: any = (millisec / (1000 * 60 * 60));
    let days: any = (millisec / (1000 * 60 * 60 * 24));

    if (!Number.isInteger(seconds)) {
      seconds = seconds.toFixed(1);
    }
    if (!Number.isInteger(minutes)) {
      minutes = minutes.toFixed(1);
    }
    if (!Number.isInteger(hours)) {
      hours = hours.toFixed(1);
    }
    if (!Number.isInteger(days)) {
      days = days.toFixed(1);
    }


    if (parseInt(seconds) < 60) {
        return seconds + ' secs';
    } else if (parseInt(minutes) < 60) {
        return minutes + ' mins';
    } else if (parseInt(hours) < 24) {
        return hours + ' hrs';
    } else {
        return days + ' days';
    }
}
}
