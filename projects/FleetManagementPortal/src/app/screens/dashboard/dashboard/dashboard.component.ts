import { Component, OnInit, ViewChild } from '@angular/core';
declare let TavoCalendar;
@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements OnInit {

  public selectedTab: 'month' | 'week' | 'day' = 'month';
  myCalendar: any;
  dateToday: any;
  dateTodayRaw: Date;

  constructor() { }

  // @ViewChild('myCalendar', {static: false}) calendarElement;

  ngOnInit() {
    this.dateTodayRaw = new Date();
    this.dateToday = this.changeToDateString(this.dateTodayRaw);
    this.myCalendar = new TavoCalendar('#my-calendar', {
      //date: "2020-06-15",
      selected: ['2020-06-19', '2020-06-20'],
      highlight: ['2020-06-16', '2020-06-17'],
      blacklist: ['2020-06-22'],
      past_select: true
    });
    let calendar_el = document.querySelector('#my-calendar');

    
    calendar_el.addEventListener('calendar-select', (ev) => {
        // const range = my_calendar.getRange();
      console.log('event', ev);
      document.getElementById('my-calendar').innerHTML = '';

      console.log('selected', this.myCalendar.getSelected());
      const dateSelected = this.myCalendar.getSelected();
      const dateStart = this.getDateStart(new Date(dateSelected));
      const dateEnd = this.getEndDate(new Date(dateSelected));
      this.myCalendar = new TavoCalendar('#my-calendar', {
        //date: "2020-06-15",
       // selected: [this.dateToday],
        date_start: dateStart,
        date_end: dateEnd,
        highlight: ['2020-06-16'],
        past_select: true,
        // range_select: true
      });
        // console.log('Start', range.start);
        // console.log('End', range.end);
    });

  }

  tabChange(selectedTab) {
    document.getElementById('my-calendar').innerHTML = '';
    this.selectedTab = selectedTab;
    if (selectedTab === 'day') {
      console.log(this.dateToday);

      // this.myCalendar.setSelected([this.dateToday]);
      this.myCalendar = new TavoCalendar('#my-calendar', {
        //date: "2020-06-15",
        selected: [this.dateToday],
        highlight: ['2020-06-16'],
        blacklist: ['2020-06-23'],
        past_select: true,
        range_select: true
      });
    } else if (selectedTab === 'week') {
      const dateStart = this.getDateStart(this.dateTodayRaw);
      const dateEnd = this.getEndDate(this.dateTodayRaw);
      this.myCalendar = new TavoCalendar('#my-calendar', {
        //date: "2020-06-15",
       // selected: [this.dateToday],
        date_start: dateStart,
        date_end: dateEnd,
        highlight: ['2020-06-16'],
        past_select: true,
        // range_select: true
      });
    } else if (selectedTab === 'month') {
      this.myCalendar = new TavoCalendar('#my-calendar', {
        //date: "2020-06-15",
        selected: [this.dateToday],
        highlight: ['2020-06-16', '2020-06-17'],
        past_select: true,
        frozen: true
      });
    }
  }

  getDateStart(dateToday: Date) {
    console.log(dateToday.getDate());
    let d = dateToday;
    const day = dateToday.getDay();
    let daysReduced = day;
    if (dateToday.getDate() < 7) {
      daysReduced = dateToday.getDate() - 1;
    }
    d.setDate(d.getDate() - daysReduced);
    console.log(d);
    return this.changeToDateString(d);
  }

  getEndDate(dateToday: Date) {
    let d = dateToday;
    const day = dateToday.getDay();
    let daysAdded = 6 - day;

    d.setDate(d.getDate() + daysAdded);
    console.log(d);
    return this.changeToDateString(d);
  }

  changeToDateString(rawDate: Date) {
    let mon = rawDate.getMonth() + 1;
    let month = '';
    if (mon < 10) {
      month = '0' + mon;
    } else {
      month = '' + mon;
    }
    return rawDate.getFullYear() + '-' + month + '-' + rawDate.getDate();
  }
}
