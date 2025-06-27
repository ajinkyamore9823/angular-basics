export class DateTime {
  static now(date: Date): Date {
    const time = new Date();
    if (date == null) {
      date = new Date();
    }
    date.setHours(
      time.getHours(),
      time.getMinutes(),
      time.getSeconds(),
      time.getMilliseconds()
    );
    return date;
  }
  static resetTime(date: Date): Date {
    if (date == null) {
      date = new Date();
    }
    date.setHours(0, 0, 0, 1);
    return date;
  }
  static getDateTime(date: Date, time: Date): Date {
    if (date == null) {
      date = new Date();
    }
    if (time == null) {
      time = new Date();
    }
    return new Date(
      date.getFullYear(),
      date.getMonth(),
      date.getDate(),
      time.getHours(),
      time.getMinutes(),
      time.getSeconds(),
      time.getMilliseconds()
    );
  }

  static validateTime(date: Date) {
    const selectedDateTime = new Date(date);
    const now = new Date();
    // Get the selected and current date parts for comparison in local time
    const selectedYear = selectedDateTime.getFullYear();
    const selectedMonth = selectedDateTime.getMonth();
    const selectedDay = selectedDateTime.getDate();
    const currentYear = now.getFullYear();
    const currentMonth = now.getMonth();
    const currentDay = now.getDate();
    if (
      selectedYear === currentYear &&
      selectedMonth === currentMonth &&
      selectedDay === currentDay &&
      selectedDateTime < now
    ) {
      return false;
    } else {
      return true;
    }
  }
}
