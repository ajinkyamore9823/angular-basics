import { Component, EventEmitter, Input, OnInit, Output, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { DateRange, MatDateRangeInput, MatDateRangePicker } from '@angular/material/datepicker';

@Component({
  selector: 'lib-calender-range-picker',
  templateUrl: './calender-range-picker.component.html',
  styleUrls: ['./calender-range-picker.component.scss']
})
export class CalenderRangePickerComponent implements OnInit {

  @Output() dateRangeSelected = new EventEmitter();
  @Input('showCalenderIcon') showCalenderIcon:any;
  @ViewChild('picker') picker: MatDateRangePicker<Date>;
  dateRangeForm:FormGroup;

  constructor(private fb:FormBuilder){}
  
  ngOnInit(): void {
      this.dateRangeForm = this.fb.group({
        startDate:[null],
        endDate:[null]
      });

      this.dateRangeForm.valueChanges.subscribe((value)=>{
        if(value?.startDate && value?.endDate)
        {
          this.dateRangeSelected.emit(new DateRange(value.startDate,value.endDate));
        }
      })
  }

  openDatePicker(): void {
    this.picker.open();
  }

  clearPeriod()
  {
    this.dateRangeForm.reset();
  }

}
