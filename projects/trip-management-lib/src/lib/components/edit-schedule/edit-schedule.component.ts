import { Component, Input, OnInit, ViewChild } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { MatSidenav } from '@angular/material/sidenav';
import { ActivatedRoute, Router } from '@angular/router';
import { id } from '@swimlane/ngx-datatable';
import { ScheduleDetailDTO, TblScheduleControllerService } from 'api-lib';
import { ErrorHandlingService, IntercomService, TOASTER_TYPES, UserAuthority } from 'common-lib';
import { TranslateService } from '@ngx-translate/core';
// import moment from 'moment-timezone';

declare var require: any
const moment = require('moment-timezone');


@Component({
  selector: 'lib-edit-schedule',
  templateUrl: './edit-schedule.component.html',
  styleUrls: ['./edit-schedule.component.scss']
})
export class EditScheduleComponent implements OnInit {
  updateScheduleFormGroup: FormGroup;
  scheduleName: string;
  recipient: string;
  mobile: number;
  id: any;
  constructor(
    private intercom: IntercomService,
    private scheduleControllerService: TblScheduleControllerService,
    public errorHandlingService: ErrorHandlingService,
    private router: Router,
    private route: ActivatedRoute,
    private TranslateService: TranslateService

  ) {
    this.route.params.subscribe(
      (data: any) => {
        this.id = data.id
      }
    )

  }
  contentOptions = {
    createBtn: 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.EDIT_GEOFENCE.SAVE',
    cancleBtn: 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.EDIT_GEOFENCE.CANCEL',
    tab: ['ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.EDIT_GEOFENCE.EDIT_SCHEDULE'],
    onCreateClicked: this.updateSchedule.bind(this),
    onCancleClicked: this.cancleClicked.bind(this),
    permissions:[UserAuthority.ASSET_TRACKING.CREATE_TRACKING_SCHEDULE,UserAuthority.ASSET_TRACKING.CREATE_TRACKING_SCHEDULE],
  };
  @Input('show') showCal = false;
  @ViewChild('toDateTime') toDateTimeEl: any;
  @ViewChild('fromDateTime') fromDateTimeEl: any;
  @ViewChild('dgnFrequency') elFrequency: any;
  @ViewChild('snav') public myNav: MatSidenav;
  isCompValid: boolean = false;
  selectedFrequencyOption: any;
  selectedFrequency: any;
  smsAlertSelected: boolean = false;
  timezoneOptions = [];
  selectedTimezoneOption: string;
  fromDate: any;
  toDate: any;
  showCal2 = false;
  frequencyOptions = [
    {
      type: 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.EDIT_GEOFENCE.DAILY'
    },
    {
      type: 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.EDIT_GEOFENCE.WEEKLY'
    },
    {
      type: 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.EDIT_GEOFENCE.MONTHLY'
    },
    {
      type: 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.EDIT_GEOFENCE.CUSTOM'
    }
  ];
  INVALID_DATE = 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.DASHBOARD.INVALID_DATE';
  SELECT_VALID_DATE = 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.DASHBOARD.SELECT_VALID_DATE';
  PAST_DATE_SELECTED = 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.DASHBOARD.PAST_DATE_SELECTED';
  selectedGeofence: any = {};
  scheduleReports = []
  ngOnInit(): void {
    this.selectedGeofence = this.intercom.getPersist('selectedGeofence');
    this.intercom.setSelectedModule('trip-mgmt');
    this.updateScheduleFormGroup = new FormGroup({
      scheduleName: new FormControl(null, [Validators.required]),
      recipient: new FormControl(null, [Validators.required, Validators.pattern(new RegExp(/^(\s?[^\s,]+@[^\s,]+\.[^\s,]+\s?,)*(\s?[^\s,]+@[^\s,]+\.[^\s,]+)$/)), Validators.minLength(3)]),
      mobile: new FormControl(null, [Validators.pattern(new RegExp(/^[+]?\d+(,[+]?\d+)*$/)), Validators.minLength(10)]),
      frequency: new FormControl(),
      durationHours: new FormControl(null, [Validators.required])
    });
    if (this.selectedGeofence && this.selectedGeofence.geofenceId) {
      this.scheduleControllerService.getAllSchedulesUsingGET(this.selectedGeofence.geofenceId).subscribe((resp: any) => {
        console.log('schedules', resp)
        resp.forEach(schedule => {
          if (schedule.scheduleId == this.id) {
            this.setEditScheduleDetails(schedule);
          }
        });


        if (resp && resp.length) {
          resp.forEach(data => {
            const emailList = data.recepients.map(data => data.recepient);
            data['recepientEmail'] = emailList.join(',');
          })
          this.scheduleReports = resp;


        }
      });
    }
    this.getAllTimezones();
  }
  getAllTimezones() {
    moment.tz.names().forEach(data => this.timezoneOptions.push({name: data}));
  }
  setEditScheduleDetails(schedule) {
    const scheduleName = schedule?.scheduleName;
    const recipient = schedule?.recepients?.[0]?.recepient;
    const mobile = schedule?.mobileNumbers?.[0]?.mobileNumber;
    const frequency = schedule?.frequency;
    const durationHours = schedule?.durationHours;
    this.updateScheduleFormGroup.controls['scheduleName'].setValue(scheduleName);
    this.updateScheduleFormGroup.controls['recipient'].setValue(recipient);
    this.updateScheduleFormGroup.controls['mobile'].setValue(mobile);
    this.updateScheduleFormGroup.controls['durationHours'].setValue(durationHours);
    this.fromDate = moment(schedule.startDate, 'YYYY-MM-DD HH:mm:ss');
    this.toDate = schedule.endDate ? moment(schedule.endDate, 'YYYY-MM-DD HH:mm:ss') : schedule.endDate;
    // this.selectedFrequencyOption = this.frequencyOptions.find(frequencyOptions => frequencyOptions.type === frequency);
    this.selectedFrequency = this.frequencyOptions.find(frequencyOptions => frequencyOptions.type === frequency);
    this.selectedFrequencyOption = this.selectedFrequency.type
    if (this.elFrequency) {
      this.elFrequency.setValue(this.selectedFrequencyOption);
    }
    if(schedule.mobileNumbers === null){
      this.smsAlertSelected = false;
    }else{
      this.smsAlertSelected = true;
    }
  }

  cancleClicked() {
    this.onCancel();
  }
  onCancel() {
    this.router.navigateByUrl('/screens/trip-mgmt/vehicle-geofence');
  }
  resetScheduleDetails() {
    this.updateScheduleFormGroup.reset();
    this.smsAlertSelected = false;
    this.selectedFrequencyOption = '';
    this.elFrequency.resetLabel();
    this.fromDate = null;
    this.toDate = null;
    this.selectedTimezoneOption = '';
    this.hideCalender();
  }
  afterSelectingSMSAlert(event) {
    this.smsAlertSelected = event.checked;
    if (!this.smsAlertSelected) {
      this.updateScheduleFormGroup.controls['mobile'].setValue('');
    }
  }
  checkMultipleSpace(ele) {
    ele.value = ele.value.replace(/ {2,}/g, ' ').trim();
  }

  afterSelectingTimezone(event) {
    this.selectedTimezoneOption = event;
  }
  afterDateSelected2(date) {
    const updated_invalid_date = this.TranslateService.instant(this.INVALID_DATE);
    const updated_past_date_selected = this.TranslateService.instant(this.PAST_DATE_SELECTED);

    this.toDate = date;
    if (this.toDate < new Date()) {
      this.intercom.showToaster(updated_invalid_date, updated_past_date_selected, TOASTER_TYPES.ERROR);
      this.toDate = null;
      this.toDateTimeEl.clearDateTime();
      return;
    }
    this.checkDateRange();
  }
  afterDateSelected(date) {
    const updated_invalid_date = this.TranslateService.instant(this.INVALID_DATE);
    const updated_past_date_selected = this.TranslateService.instant(this.PAST_DATE_SELECTED);

    this.fromDate = date;
    if (this.fromDate < new Date()) {
      this.intercom.showToaster(updated_invalid_date, updated_past_date_selected, TOASTER_TYPES.ERROR);
      this.fromDate = null;
      this.fromDateTimeEl.clearDateTime();
      return;
    }

  }
  checkDateRange() {
    const updated_invalid_date = this.TranslateService.instant(this.INVALID_DATE);
    const updated_select_valid_date = this.TranslateService.instant(this.SELECT_VALID_DATE);

    if (Date.parse(this.fromDate) >= Date.parse(this.toDate)) {
      this.intercom.showToaster(updated_invalid_date, updated_select_valid_date, TOASTER_TYPES.ERROR);
      this.toDate = null;
      this.toDateTimeEl.clearDateTime();
      return;
    }
  }
  showCalender() {
    this.showCal2 = false;
    this.showCal = !this.showCal;
  }
  showCalender2() {
    this.showCal = false;
    this.showCal2 = !this.showCal2;
  }

  hideCalender() {
    this.showCal = false;
    this.showCal2 = false;
  }
  saveScheduleDetails(requestBody) {
    this.intercom.showToaster('Please wait', `Edit new schedule details !`, TOASTER_TYPES.LOADING, 20);
    this.scheduleControllerService.updateScheduleUsingPUT(requestBody).subscribe((resp) => {
      let successMessage = resp.message ? resp.message : 'Schedule Edited successfully !';
      this.intercom.showToaster('Success', successMessage, TOASTER_TYPES.SUCCESS);
      this.onCancel();
      this.resetScheduleDetails();
    }, (err) => {
      let title = 'Schedule Update failed';
      let desc = `Schedule Update failed due to "${err?.error?.detail}"`;
      if (err.status === 403) {
        title = "Access Denied"
        desc = "Your current role doesn't have permission to perform the respective action please contact the administrator"
      }
      this.intercom.showToaster(title, desc, TOASTER_TYPES.ERROR);
    })
  }
  afterSelectingFrequency(event) {
    this.selectedFrequencyOption = event.type;
  }
  updateSchedule() {
    const scheduleName = this.updateScheduleFormGroup.get('scheduleName').value;
    const email = this.updateScheduleFormGroup.get('recipient').value;
    const mobile = this.updateScheduleFormGroup.get('mobile').value;
    const durationHours = this.updateScheduleFormGroup.get('durationHours').value;
    if (!scheduleName ||
      !email ||
      !this.selectedFrequencyOption ||
      !this.selectedTimezoneOption ||
      !this.fromDate ||
      !this.toDate ||
      !durationHours) {
      this.updateScheduleFormGroup.markAllAsTouched();
      let invalidField = '';

      if (!this.selectedGeofence.geofenceId) {
        this.intercom.showToaster('Geofence error', `GeoFence Id missing ! Please select geofence.`, TOASTER_TYPES.ERROR);
        return;
      }
      if (!scheduleName) {
        invalidField = 'Please fill information for schedule name';
      } else if (!this.selectedFrequencyOption) {
        invalidField = 'Please select frequency';
      } else if (!this.fromDate || !this.toDate) {
        invalidField = this.fromDate ? 'Please select End Date' : 'Please select Start Date';
      } else if(!durationHours) {
        invalidField = 'Please fill duration hours';
      } else if (!this.selectedTimezoneOption) {
        invalidField = 'Please select timezone';
      } else if (!email) {
        invalidField = 'Please fill information for recipients';
      }
      this.intercom.showToaster('Please fill missing details', invalidField, TOASTER_TYPES.ERROR);
      return;
    }
    if (this.updateScheduleFormGroup.invalid) {
      this.intercom.showToaster('Form validation failed', 'Please enter valid data for input fields', TOASTER_TYPES.ERROR);
      return;
    }
    const startDate = moment(this.fromDate).format('YYYY-MM-DD HH:mm:ss');
    const endDate = moment(this.toDate).format('YYYY-MM-DD HH:mm:ss');
    let recipients = [];
    let mobileNumbers = [];
    if (email) {
      let emailList = email.replace(/\s*,\s*/g, ",");
      emailList.split(',').forEach(data => recipients.push({ recepient: data }));
    }
    if (mobile) {
      let mobileList = mobile.replace(/\s*,\s*/g, ",");
      mobileList.split(',').forEach(data => mobileNumbers.push({ mobileNumber: data }));
    }

    let requestJSON = {
      scheduleName: scheduleName,
      geofenceId: this.selectedGeofence.geofenceId,
      scheduleId:this.id,
      frequency: this.getFre(this.selectedFrequencyOption),
      timezone: this.selectedTimezoneOption,
      startDate: startDate,
      endDate: endDate,
      durationHours: durationHours,
      isSetupSMS: this.smsAlertSelected,
      recepients: recipients.length ? recipients : [{ recepient: '' }],
      mobileNumbers: mobileNumbers.length ? mobileNumbers : [{ mobileNumber: '' }]
    }
    console.log('requestJSON',requestJSON)
    this.saveScheduleDetails(requestJSON);
  }

  getFre(fre){
    switch (fre) {
      case 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.DASHBOARD.DAILY':
        return 'DAILY'
      case 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.DASHBOARD.WEEKLY':
        return 'WEEKLY'
      case 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.DASHBOARD.MONTHLY':
        return 'MONTHLY'
      case 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.DASHBOARD.CUSTOM':
        return 'CUSTOM'
    }
  }
}
