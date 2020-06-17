import { Component, OnInit } from '@angular/core';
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

  constructor() { }

  ngOnInit() {
    const dateToday = new Date();
    let mon = dateToday.getMonth() + 1;
    let month = '';
    if (mon < 10) {
      month = '0' + mon;
    } else {
      month = '' + mon;
    }
    this.dateToday = dateToday.getFullYear() + '-' + month + '-' + dateToday.getDate();
    this.myCalendar = new TavoCalendar('#my-calendar', {
      //date: "2020-06-15",
      selected: ['2020-06-19', '2020-06-20'],
      highlight: ['2020-06-16', '2020-06-17'],
      blacklist: ['2020-06-22'],
      past_select: true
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

    } else if (selectedTab === 'month') {
      this.myCalendar = new TavoCalendar('#my-calendar', {
        //date: "2020-06-15",
        selected: ['2020-06-19', '2020-06-20'],
        highlight: ['2020-06-16', '2020-06-17'],
        blacklist: ['2020-06-22'],
        past_select: true
      });
    }
  }

}
