import { Component, OnInit, ViewChild } from '@angular/core';
import { MaintenanceForecastResourceService } from 'api-lib';
import { CryptoServiceService } from 'common-lib';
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
  document: HTMLElement;
  monthFocused: number;
  yearFocused: number;

  initialState: any = {
    componentsCount: {

    },
    datesWIthCount: [
      {
      }
    ],
    maintenanceDue: 0,
    maintenanceOvDue: 0
  };

  maintenanceForecastData: any = {
    componentsCount: {

    },
    datesWIthCount: [
      {
      }
    ],
    maintenanceDue: 0,
    maintenanceOvDue: 0
  };

  componentKeys: any;
  componentData = {
    Oil: {
      name: 'Oil Change',
      icon_name: 'oilChange'
    },
    Tyre: {
      name: 'Tyre Inspection',
      icon_name: 'tyreInspection'
    },
    Brake: {
      name: 'Brake Repair',
      icon_name: 'brakeInspection'
    }
  };
  maintenanceForecastDataForMonth: any = {};
  currentMonth: any;
  selectedDate: any;
  currentYear: any;
  previousTabView: number;
  tabView: number;
  showInitialMonth = true;
  theme: any;

  constructor(private maintenanceForecastResourceService: MaintenanceForecastResourceService, private cryptoService: CryptoServiceService) {
    this.theme = cryptoService.decryptData(localStorage.getItem('config')).theme;
   }

  ngOnInit() {
    this.dateTodayRaw = new Date();
    this.dateToday = this.changeToDateString(this.dateTodayRaw);
    this.monthFocused = this.dateTodayRaw.getMonth();
    this.yearFocused = this.dateTodayRaw.getFullYear();

    this.loadInitalCalendar();

    let calendar_el = document.querySelector('#my-calendar');

    calendar_el.addEventListener('calendar-select', (ev) => {
      const date = this.myCalendar.getSelected();
      if (this.selectedTab === 'day') {
        this.loadDayView(date);
      }
    });
    calendar_el.addEventListener('calendar-range', (ev) => {
      // const range = my_calendar.getRange();
      const date = this.myCalendar.getStartDate();
      if (this.selectedTab === 'week') {
        this.showInitialMonth = true;
        this.loadWeekView(new Date(date));
      }
    });
    calendar_el.addEventListener('calendar-change', (ev) => {
      const month = this.myCalendar.getFocusMonth();
      const year = this.myCalendar.getFocusYear();
      this.showInitialMonth = true;
      this.currentMonth = month;
      this.currentYear = year;
      if (this.selectedTab === 'month') {
        this.loadMonthView(year, month - 1);
      } else if (this.selectedTab === 'week') {
        this.getMonthData(year, month - 1).then(response => {
          this.loadWeekView(this.selectedDate, true);
        });
      } else if (this.selectedTab === 'day') {
        this.getMonthData(year, month - 1).then(response => {
          this.loadDayView(this.selectedDate, true);
        });
      }
    });

  }

  tabChange(selectedTab) {
    /*     this.currentMonth = this.monthFocused + 1;
        if (this.currentMonth < 10) {
          this.currentMonth = '0' + this.currentMonth;
        }
        this.currentYear = this.yearFocused; */
    // document.getElementById('my-calendar').innerHTML = '';

    this.selectedTab = selectedTab;
    if (selectedTab === 'day') {
      this.tabView = 0;
      this.loadDayView(this.dateToday);
    } else if (selectedTab === 'week') {
      if (this.tabView === 2) {
        this.showInitialMonth = true;
      } else {
        this.showInitialMonth = false;
      }
      this.tabView = 1;
      this.loadWeekView(this.dateTodayRaw);

    } else if (selectedTab === 'month') {
      this.tabView = 2;
      this.showInitialMonth = false;
      this.loadMonthView(this.yearFocused, this.monthFocused);
    }
  }


  /**
   * Loads inital calendar
   */
  loadInitalCalendar() {
    this.currentMonth = this.monthFocused + 1;
    if (this.currentMonth < 10) {
      this.currentMonth = '0' + this.currentMonth;
    }
    this.currentYear = this.yearFocused;
    if (this.selectedTab === 'month') {
      this.tabView = 2;
      this.loadMonthView(this.yearFocused, this.monthFocused);
    } else if (this.selectedTab === 'week') {
      this.tabView = 1;
      this.loadWeekView(this.dateTodayRaw);
    } else if (this.selectedTab === 'day') {
      this.tabView = 0;
      this.loadDayView(this.dateToday);
    }

  }


  /**
   * Gets month data
   * @param year year to be shown
   * @param month month to be displayed
   * @returns  a month's data of alerts
   */
  getMonthData(year, month) {
    let timeDiff;
    if (this.maintenanceForecastDataForMonth[this.currentMonth + '-' + this.currentYear]) {
      timeDiff = new Date().valueOf() - this.maintenanceForecastDataForMonth[this.currentMonth + '-' + this.currentYear].timestamp.valueOf();
      console.log('timediff', timeDiff);
    }
    return new Promise(resolve => {
      if (this.maintenanceForecastDataForMonth[this.currentMonth + '-' + this.currentYear] && timeDiff < 1800000) {
        resolve(true);
      } else {
        const monthStartDate = new Date(Number(year), Number(month), 1);
        const monthEndDate = new Date(Number(year), Number(month) + 1, 0);
        const fromDate = this.changeToDateString(monthStartDate) + ' 00:00:00.000';
        const toDate = this.changeToDateString(monthEndDate) + ' 23:59:59.999';
        this.maintenanceForecastResourceService.getForecastCountUsingGET(fromDate, toDate).subscribe((response) => {
          this.maintenanceForecastDataForMonth[this.currentMonth + '-' + this.currentYear] = response;
          this.maintenanceForecastDataForMonth[this.currentMonth + '-' + this.currentYear].timestamp = new Date();
          resolve(response);
        });
      }
    });
  }


  /**
   * Loads month view
   * @param year year to be focussed
   * @param month month to be focussed
   */
  loadMonthView(year, month) {
    if (this.showInitialMonth === true) {
      const monthStartDate = new Date(Number(year), Number(month), 1);
      const monthEndDate = new Date(Number(year), Number(month) + 1, 0);
      this.getForecastData(this.changeToDateString(monthStartDate), this.changeToDateString(monthEndDate)).then((response) => {
        this.maintenanceForecastDataForMonth[this.currentMonth + '-' + this.currentYear] = response;
        this.maintenanceForecastDataForMonth[this.currentMonth + '-' + this.currentYear].timestamp = new Date();
        this.getDatesWithAlerts().then((highlightedDates) => {
          document.getElementById('my-calendar').innerHTML = '';

          this.myCalendar = new TavoCalendar('#my-calendar', {
            // date: [this.changeToDateString(monthStartDate)],
            date: this.currentYear + '-' + this.currentMonth + '-01',
            // selected: [this.dateToday],
            highlight: highlightedDates,
            past_select: true,
            highlight_sunday: false,
            frozen: true
          });
        });

      });
    } else {
      const dates = this.selectedDate.split('-');
      const monthStartDate = new Date(Number(dates[0]), Number(dates[1]) - 1, 1);
      const monthEndDate = new Date(Number(dates[0]), Number(dates[1]), 0);
      this.getForecastData(this.changeToDateString(monthStartDate), this.changeToDateString(monthEndDate)).then((response) => {
        this.maintenanceForecastDataForMonth[this.currentMonth + '-' + this.currentYear] = response;
        this.maintenanceForecastDataForMonth[this.currentMonth + '-' + this.currentYear].timestamp = new Date();
        const selDate = this.selectedDate.split('-');
        console.log('ss', selDate);
        this.currentMonth = selDate[1];
        this.currentYear = selDate[0];
        this.getDatesWithAlerts().then((highlightedDates) => {
          document.getElementById('my-calendar').innerHTML = '';

          this.myCalendar = new TavoCalendar('#my-calendar', {
            // date: [this.changeToDateString(monthStartDate)],
            date: this.selectedDate,
            // selected: [this.dateToday],
            highlight: highlightedDates,
            past_select: true,
            highlight_sunday: false,
            frozen: true
          });
        });

      });
    }
  }


  /**
   * Loads week view
   * @param dateToday date for which the week needs to be focussed
   */
  loadWeekView(dateToday, monthChange?) {
    if (this.showInitialMonth === true) {
      let dateStart;
      let dateEnd;
      if (monthChange) {
        dateStart = this.getDateStartWeek(new Date(dateToday));
        dateEnd = this.getEndDateWeek(new Date(dateToday));
        this.selectedDate = dateToday;
      } else {
        dateStart = this.getDateStartWeek(dateToday);
        dateEnd = this.getEndDateWeek(dateToday);
        this.selectedDate = this.changeToDateString(dateToday);
      }

      this.getForecastData(dateStart, dateEnd, monthChange).then((response) => {

        if (!monthChange) {
          this.currentMonth = this.monthFocused + 1;
          if (this.currentMonth < 10) {
            this.currentMonth = '0' + this.currentMonth;
          }

          const selDate = this.changeToDateString(dateToday).split('-');
          console.log('ss', selDate);
          this.currentMonth = selDate[1];
          this.currentYear = selDate[0];
        }
        this.getDatesWithAlerts().then((highlightedDates) => {
          document.getElementById('my-calendar').innerHTML = '';
          this.myCalendar = new TavoCalendar('#my-calendar', {
            date: monthChange ? this.currentYear + '-' + this.currentMonth + '-01' : this.changeToDateString(dateToday),
            date_start: dateStart,
            date_end: dateEnd,
            highlight: highlightedDates,
            past_select: true,
            highlight_sunday: false,
            week_view: true
          });
        });
      });
     } else {
        const dateStart = this.getDateStartWeek(new Date(this.selectedDate));
        const dateEnd = this.getEndDateWeek(new Date(this.selectedDate));

        this.getForecastData(dateStart, dateEnd, monthChange).then((response) => {
          const selDate = this.selectedDate.split('-');
          console.log('sss', selDate);
          this.currentMonth = selDate[1];
          this.currentYear = selDate[0];
          this.getDatesWithAlerts().then((highlightedDates) => {
            document.getElementById('my-calendar').innerHTML = '';
            this.myCalendar = new TavoCalendar('#my-calendar', {
              // date: monthChange ? this.currentYear + '-' + this.currentMonth + '-01'  :  this.currentYear + '-' + this.currentMonth + '-01',
              date: this.selectedDate,
              date_start: dateStart,
              date_end: dateEnd,
              highlight: highlightedDates,
              past_select: true,
              highlight_sunday: false,
              week_view: true
            });
          });
        });

    }

    }


    /**
     * Loads day view
     * @param dateSelected selected day
     */
    loadDayView(dateSelected, monthChange ?) {
      this.selectedDate = dateSelected;
      this.getForecastData(dateSelected, dateSelected, monthChange).then((response) => {
        if (!monthChange) {
          this.currentMonth = this.monthFocused + 1;
          if (this.currentMonth < 10) {
            this.currentMonth = '0' + this.currentMonth;
          }
          console.log('date selected', dateSelected);
          const selDate = dateSelected.split('-');
          this.currentMonth = selDate[1];
          this.currentYear = selDate[0];
        }

        this.getDatesWithAlerts().then((highlightedDates) => {
          document.getElementById('my-calendar').innerHTML = '';
          this.myCalendar = new TavoCalendar('#my-calendar', {
            date: monthChange ? this.currentYear + '-' + this.currentMonth + '-01' : dateSelected,
            // date: this.currentYear + '-' + this.currentMonth + '-01',
            selected: [dateSelected],
            highlight: highlightedDates,
            past_select: true,
            highlight_sunday: false,
            range_select: false
          });

        });
      });
    }

    /**
     * Gets forecast data
     * @param fromDate start date
     * @param toDate end date
     */
    getForecastData(fromDate, toDate, monthChange ?) {
      fromDate = fromDate + ' 00:00:00.000';
      toDate = toDate + ' 23:59:59.999';
      return new Promise(resolve => {
        if (monthChange) {
          resolve(true);
        } else {
          this.maintenanceForecastResourceService.getForecastCountUsingGET(fromDate, toDate).subscribe((response) => {
            this.maintenanceForecastData = response;
            this.setLegendsData();
            resolve(response);
          },
            (error) => {
              console.log('error', error);
              this.maintenanceForecastData = this.initialState;
              resolve(this.maintenanceForecastData);
            });
        }
      });
    }

    setLegendsData() {
      this.componentKeys = Object.keys(this.maintenanceForecastData.componentsCount);
      console.log('keys', this.componentKeys);
    }


    /**
     * Gets dates with alerts
     * @returns  dates with alerts
     */
    getDatesWithAlerts() {
      const dates = [];
      console.log('fdjskfj', this.currentMonth + '-' + this.currentYear);
      return new Promise((resolve) => {
        if (this.maintenanceForecastDataForMonth[this.currentMonth + '-' + this.currentYear]) {
          this.maintenanceForecastDataForMonth[this.currentMonth + '-' + this.currentYear].datesWIthCount.forEach(element => {
            dates.push(element.date);
          });
          resolve(dates);
        } else {
          this.getMonthData(this.currentYear, this.currentMonth - 1).then((response) => {
            this.maintenanceForecastDataForMonth[this.currentMonth + '-' + this.currentYear].datesWIthCount.forEach(element => {
              dates.push(element.date);
            });
            console.log('fdj dates', dates);
            resolve(dates);
          });
        }
      });

    }

    componentKeyNameMapper(key) {
      if (this.componentData.hasOwnProperty(key)) {
        return this.componentData[key];
      } else {
        return { name: key, icon_name: 'maintenance' };
      }
    }

    /**
     * Gets date start week
     * @param dateToday date for which weekdays needs to be calculated
     * @returns  first day of week
     */
    getDateStartWeek(dateToday: Date) {
      const d = dateToday;
      const day = dateToday.getDay();
      let daysReduced = day;
      /*     if (dateToday.getDate() < 7) {
            daysReduced = dateToday.getDate() - 1;
          }
       */
      d.setDate(d.getDate() - daysReduced);
      console.log(d);
      return this.changeToDateString(d);
    }


    /**
     * Gets end date week
     * @param dateToday date for which weekdays needs to be calculated
     * @returns  last day of week
     */
    getEndDateWeek(dateToday: Date) {
      const d = dateToday;
      const day = dateToday.getDay();
      const daysAdded = 6 - day;

      d.setDate(d.getDate() + daysAdded);
      console.log(d);
      return this.changeToDateString(d);
    }


    /**
     * Changes date to string in required format
     * @param rawDate Date
     * @returns  string in required date format
     */
    changeToDateString(rawDate: Date) {
      const mon = rawDate.getMonth() + 1;
      let month = '';
      if (mon < 10) {
        month = '0' + mon;
      } else {
        month = '' + mon;
      }
      return rawDate.getFullYear() + '-' + month + '-' + rawDate.getDate();
    }
  }
