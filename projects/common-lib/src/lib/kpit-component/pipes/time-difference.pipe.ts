
import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'timeDifference'
})
export class TimeDifferencePipe implements PipeTransform {

  transform(packetTime: number): string {
    
    const inputTime = new Date(packetTime).getTime();
    console.log(inputTime);
    if ( !inputTime || isNaN(inputTime)) {
      return 'NA';
    }
    const currentTime: number = Date.now();

    const timeDifferenceMin = (currentTime - inputTime) / (1000 * 60);
    if (timeDifferenceMin >= 60) {
      const timeDiffHrs = timeDifferenceMin / 60;

      if (timeDiffHrs >= 24) {
        const timeDiffDays = timeDiffHrs / 24;
        return Math.floor(timeDiffDays) + ' DAYS';
      }
      return Math.floor(timeDiffHrs) + ' HRS';
    }

    return Math.floor(timeDifferenceMin) + ' MINS';


  }

}
