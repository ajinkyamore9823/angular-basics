import { ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';
import { ErrorHandlingService, IntercomService, TOASTER_TYPES, CalenderComponent, DropdownComponent, SelectSearchComponent } from 'common-lib';
import { EditScheduleComponent } from './edit-schedule.component';
import { RouterTestingModule } from '@angular/router/testing';
import { BrowserModule, By } from '@angular/platform-browser';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { MatMenuModule } from '@angular/material/menu';
import { TblScheduleControllerService } from 'api-lib';
import { MAT_DIALOG_DATA, MatDialog, MatDialogRef } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router } from '@angular/router';
import { of, throwError } from 'rxjs';

import { TranslateService, TranslateModule, TranslateLoader } from '@ngx-translate/core';
import { TranslateHttpLoader } from '@ngx-translate/http-loader';
import { HttpClient } from '@angular/common/http';
import { FormBuilder } from '@angular/forms';
import * as moment from 'moment';

// Create a mock loader for the TranslateService
export function HttpLoaderFactory(http: HttpClient): TranslateHttpLoader {
  return new TranslateHttpLoader(http);
}

describe('EditScheduleComponent', () => {
  let component: EditScheduleComponent;
  let fixture: ComponentFixture<EditScheduleComponent>;
  let router: Router;
  let spytblScheduleControllerService: TblScheduleControllerService;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [EditScheduleComponent, CalenderComponent, DropdownComponent, SelectSearchComponent],
      imports: [
        RouterTestingModule,
        BrowserModule,
        HttpClientTestingModule,
        MatMenuModule,
        TranslateModule.forRoot({
          loader: {
            provide: TranslateLoader,
            useFactory: HttpLoaderFactory,
            deps: [HttpClient]
          }
        })
      ],
      providers: [
        TblScheduleControllerService,
        IntercomService,
        { provide: MatDialogRef, useValue: {} },
        { provide: MatDialog, useValue: {} },
        { provide: MatSnackBar, useValue: {} },
        { provide: MAT_DIALOG_DATA, useValue: {} },
        TranslateService
      ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(EditScheduleComponent);
    component = fixture.componentInstance;
    router = TestBed.inject(Router);
    spytblScheduleControllerService = TestBed.inject(TblScheduleControllerService);
    fixture.detectChanges();

  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });



  

  it('should navigate to the correct route when onCancel is clicked', () => {

    const spyNavigateByUrl = spyOn(router, 'navigateByUrl').and.stub();
    component.onCancel()
    fixture.detectChanges()

    // Expect that the navigateByUrl method is called with the correct route
    expect(spyNavigateByUrl).toHaveBeenCalledWith('/screens/vehicle-mgmt/vehicle-geofence');
  });

  it('should toggle showCal variable when showCalender is clicked', fakeAsync(() => {

    const firstInputGroup = fixture.debugElement.query(By.css('.input-group:first-child'));
    firstInputGroup.triggerEventHandler('click', null);
    tick();
    expect(component.showCal).toBe(!component.showCal2);
    expect(component.showCal2).toBe(false)
  }));

  it('should toggle showCalender2 variable when showCalender is clicked', fakeAsync(() => {

    const inputGroups = fixture.debugElement.queryAll(By.css('.input-group'));
    expect(inputGroups.length).toBeGreaterThanOrEqual(2);

    inputGroups[1].triggerEventHandler('click', null);
    tick();
    expect(component.showCal2).toBe(!component.showCal);
    expect(component.showCal).toBe(false);
  }));

  it('Test  for hide calender', fakeAsync(() => {

    component.hideCalender()
    tick();
    expect(component.showCal2).toBe(false);
    expect(component.showCal).toBe(false);
  }));

  it('Test  for user selecting valid start date ', () => {

    const IntercomService: any = component['intercom']
    spyOn(IntercomService, 'showToaster');
    spyOn(component.fromDateTimeEl, 'clearDateTime');
    const fromdate = new Date();
    fromdate.setDate(fromdate.getDate() + 1);
    const spyafterDateSelected = spyOn(component, 'afterDateSelected').and.callThrough();
    const calelement = fixture.debugElement.query(By.directive(CalenderComponent))
    calelement.triggerEventHandler('afterDateSelected', fromdate)
    fixture.detectChanges()
    expect(component.fromDate).toBe(fromdate);

  });

  it('Test  for saveScheduleDetails Update failed due to Access denied ', fakeAsync(() => {

    const mockreqbody = {
      scheduleName: "timezone",
      geofenceId: 123,
      scheduleId: 12,

    }

    const errorResponse: any = {
      status: 403,
      error: {
        detail: 'Permission denied',
      },
    };

    const IntercomService: any = component['intercom']
    spyOn(IntercomService, 'showToaster');

    const tblScheduleControllerServiceSpy = spyOn(spytblScheduleControllerService, 'updateScheduleUsingPUT').and.returnValue(throwError(errorResponse));
    component.saveScheduleDetails(mockreqbody)
    fixture.detectChanges();
    expect(tblScheduleControllerServiceSpy).toHaveBeenCalled()
    expect(IntercomService.showToaster).toHaveBeenCalledWith('ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.DASHBOARD.PLEASE_WAIT', 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.DASHBOARD.EDIT_SCHEDULE', 'LOADING', 20);

  }));

  it('Test  for saveScheduleDetails Update failed due to some other Error ', fakeAsync(() => {

    const mockreqbody = {
      scheduleName: "timezone",
      geofenceId: 123,
      scheduleId: 12,

    }

    const errorResponse: any = {
      error: {
        detail: 'Internal Server Error',
      },
    };
    const IntercomService: any = component['intercom']
    spyOn(IntercomService, 'showToaster');
    const tblScheduleControllerServiceSpy = spyOn(spytblScheduleControllerService, 'updateScheduleUsingPUT').and.returnValue(throwError(errorResponse));
    component.saveScheduleDetails(mockreqbody)
    fixture.detectChanges();
    expect(tblScheduleControllerServiceSpy).toHaveBeenCalled()
    expect(IntercomService.showToaster).toHaveBeenCalledWith('ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.DASHBOARD.PLEASE_WAIT', `ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.DASHBOARD.EDIT_SCHEDULE`, TOASTER_TYPES.LOADING, 20);

  }));



  it('Test  for saveScheduleDetails Update successfully', () => {

    const mockreqbody = {
      scheduleName: "timezone",
      geofenceId: 123,
      scheduleId: 12,

    }

    const errorResponse: any = {
      error: {
        detail: 'Internal Server Error',
      },
    };

    const res: any = {
      message: 'Schedule deleted ',
    };

    const spyNavigateByUrl = spyOn(router, 'navigateByUrl').and.stub();
    const mockoncancel = spyOn(component, 'onCancel').and.callThrough()
    const mockresetScheduleDetails = spyOn(component, 'resetScheduleDetails').and.callThrough()

    const IntercomService: any = component['intercom']
    spyOn(IntercomService, 'showToaster');
    const tblScheduleControllerServiceSpy = spyOn(spytblScheduleControllerService, 'updateScheduleUsingPUT').and.returnValue(of(res));
    component.saveScheduleDetails(mockreqbody)

    fixture.detectChanges();
    expect(mockoncancel).toHaveBeenCalled()
    expect(spyNavigateByUrl).toHaveBeenCalledWith('/screens/vehicle-mgmt/vehicle-geofence');
    expect(mockresetScheduleDetails).toHaveBeenCalled()
    expect(tblScheduleControllerServiceSpy).toHaveBeenCalled()
    expect(IntercomService.showToaster).toHaveBeenCalledWith('ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.DASHBOARD.SUCCESS', res.message, TOASTER_TYPES.SUCCESS);

  });

  it('should update smsAlertSelected and reset mobile control when SMS alert is not selected', () => {

    const mockEvent = { checked: false };
    component.smsAlertSelected = true; // Set initial value to true
    component.afterSelectingSMSAlert(mockEvent);
    fixture.detectChanges()
    expect(component.smsAlertSelected).toBe(false);
    expect(component.updateScheduleFormGroup.controls['mobile'].value).toBe('');
  });

  it('should update smsAlertSelected without resetting mobile control when SMS alert is selected', () => {
    const mockEvent = { checked: true };
    component.smsAlertSelected = false;
    component.afterSelectingSMSAlert(mockEvent);
    fixture.detectChanges()
    expect(component.smsAlertSelected).toBe(true);
    expect(component.updateScheduleFormGroup.controls['mobile'].value).not.toBe('');
  });

  it('Test for selecting FrequencyOption', () => {
    const DropdownComponentelement = fixture.debugElement.query(By.directive(DropdownComponent))
    DropdownComponentelement.triggerEventHandler('afterSelected', { type: 'daily' });
    fixture.detectChanges()
    expect(component.selectedFrequencyOption).toBe("daily")

  });

  it('Test for selecting selectedTimezone', () => {
    const SelectSearchComponentelement = fixture.debugElement.query(By.directive(SelectSearchComponent))
    SelectSearchComponentelement.triggerEventHandler('afterSelected', 'UTC');
    fixture.detectChanges()
    expect(component.selectedTimezoneOption).toBe("UTC")

  });

  it('should call updateSchedule with all conditions true', () => {
    const IntercomService: any = component['intercom']
    spyOn(IntercomService, 'showToaster');
    const scheduleNameControl = component.updateScheduleFormGroup.get('scheduleName');
    const saveScheduleDetailsSpy = spyOn(component, 'saveScheduleDetails');

    component.updateScheduleFormGroup.setValue({
      scheduleName: 'Test Schedule',
      recipient: 'test@example.com',
      mobile: '1234567890',
      durationHours: 2,
      frequency: 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.DASHBOARD.DAILY', // Add this line to set the value for 'frequency'
      // Add other form controls as needed
    });

    // Set other necessary properties
    component.selectedTimezoneOption = 'UTC';
    component.selectedFrequencyOption = 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.DASHBOARD.DAILY'
    component.fromDate = new Date();
    component.toDate = new Date();
    component.selectedGeofence = { geofenceId: '123' };
    component.id = 56

    // Set smsAlertSelected to true
    component.smsAlertSelected = true;

    // Call the updateSchedule method
    const spyupdateSchedule = spyOn(component, 'updateSchedule').and.callThrough()
    component.updateSchedule();

    fixture.detectChanges()

    // Expectations
    expect(component.updateScheduleFormGroup.invalid).toBe(false);
    expect(spyupdateSchedule).toHaveBeenCalled()
    expect(scheduleNameControl.value).toBe('Test Schedule');
    expect(IntercomService.showToaster).not.toHaveBeenCalled();

  });

  it('Test for reset schedule details', () => {

    component.updateScheduleFormGroup.setValue({
      scheduleName: 'Initial Schedule',
      recipient: 'initial@example.com',
      mobile: '1234567890',
      durationHours: 2,
      frequency: 'daily',

    });
    spyOn(component.elFrequency, 'resetLabel');
    component.selectedFrequencyOption = 'daily';
    component.fromDate = new Date();
    component.toDate = new Date();
    component.selectedTimezoneOption = 'UTC';
    component.smsAlertSelected = true;


    component.resetScheduleDetails();
    fixture.detectChanges();
    expect(component.updateScheduleFormGroup.value).toEqual({
      scheduleName: null,
      recipient: null,
      mobile: null,
      durationHours: null,
      frequency: null,

    });
    expect(component.selectedFrequencyOption).toBe('');
    expect(component.fromDate).toBeNull();
    expect(component.toDate).toBeNull();
    expect(component.selectedTimezoneOption).toBe('');
    expect(component.smsAlertSelected).toBe(false);

    expect(component.elFrequency.resetLabel).toHaveBeenCalled();
  });


  it('Test for  set edit schedule details', () => {

    const sampleSchedule = {
      scheduleName: 'Test Schedule',
      recepients: [{ recepient: 'test@example.com' }],
      mobileNumbers: [{ mobileNumber: '1234567890' }],
      startDate: '2024-01-30 15:43:52',
      endDate: '2024-02-01 15:43:52',
      frequency: 'Daily',
      timezone:'Indian'

    };

    const frequencyopt = [
      {
        type: 'Daily'
      },
      {
        type: 'Weekly'
      },
      {
        type: 'Monthly'
      },
      {
        type: 'Custom'
      }
    ];

    const timezoneOpt = [
      {
        name: 'Indian'
      },
      {
        name: 'America'
      }
    ];

    component.frequencyOptions=frequencyopt
    component.timezoneOptions=timezoneOpt
    component.setEditScheduleDetails(sampleSchedule);
    fixture.detectChanges()

    expect(component.updateScheduleFormGroup.controls['scheduleName'].value).toBe('Test Schedule');
    expect(component.updateScheduleFormGroup.controls['recipient'].value).toBe('test@example.com');
    expect(component.updateScheduleFormGroup.controls['mobile'].value).toBe('1234567890');
    expect(component.fromDate.format('YYYY-MM-DD HH:mm:ss')).toBe('2024-01-30 15:43:52');
    expect(component.toDate.format('YYYY-MM-DD HH:mm:ss')).toBe('2024-02-01 15:43:52');

  });

  it('should initialize component properties on ngOnInit', fakeAsync(() => {
    const mockResponse: any = [
      {
        scheduleId: 1,
        scheduleName:'scheduleName',
        recepients: [{ recepient: 'test@example.com' }],
        mobileNumbers:[{ mobileNumber: '1234567890' }],
        frequency:'daily'
      },
     
    ];
    component.id = 1

    const IntercomService: any = component['intercom']
    spyOn(IntercomService, 'showToaster');

    spyOn(IntercomService, 'setSelectedModule');

    const getAllSchedulesSpy = spyOn(spytblScheduleControllerService, 'getAllSchedulesUsingGET')
      .and.returnValue(of(mockResponse));

  
    component.ngOnInit();
    // component.ngAfterViewInit()
    tick();
    fixture.detectChanges();

   
    expect(IntercomService.setSelectedModule).toHaveBeenCalledWith('trip-mgmt');
  }));


it('Test  for user selecting valid End date but lesser than Fromdate ', fakeAsync(() => {

  const IntercomService: any = component['intercom']
  spyOn(IntercomService, 'showToaster');
  spyOn(component.toDateTimeEl, 'clearDateTime');
  const fromDate = new Date();
  fromDate.setDate(fromDate.getDate() + 2);  // Set it to 2 days from now
  component.fromDate = fromDate;

  const todate = new Date();
  todate.setDate(todate.getDate() + 1);
  const spyafterDateSelected = spyOn(component, 'afterDateSelected2').and.callThrough();
  const spycheckDateRange = spyOn(component, 'checkDateRange').and.callThrough();
  const calelement = fixture.debugElement.queryAll(By.directive(CalenderComponent))
  calelement[1].triggerEventHandler('afterDateSelected', todate)
  tick()
  fixture.detectChanges()
  expect(IntercomService.showToaster).toHaveBeenCalledWith(
    'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.DASHBOARD.INVALID_DATE',
    'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.DASHBOARD.SELECT_VALID_DATE',
    'ERROR'
);
  expect(component.toDate).toBeNull();
  expect(component.fromDate).toBe(fromDate)
  expect(spycheckDateRange).toHaveBeenCalled()
  expect(component.toDateTimeEl.clearDateTime).toHaveBeenCalled();
}));


it('Test  for user selecting valid End date ', fakeAsync(() => {

  const IntercomService: any = component['intercom']
  spyOn(IntercomService, 'showToaster');
  spyOn(component.toDateTimeEl, 'clearDateTime');
  const fromDate = new Date();
  fromDate.setDate(fromDate.getDate() + 1);  // Set it to 2 days from now
  component.fromDate = fromDate;

  const todate = new Date();
  todate.setDate(todate.getDate() + 2);
  const spyafterDateSelected = spyOn(component, 'afterDateSelected2').and.callThrough();
  const spycheckDateRange = spyOn(component, 'checkDateRange').and.callThrough();
  const calelement = fixture.debugElement.queryAll(By.directive(CalenderComponent))
  calelement[1].triggerEventHandler('afterDateSelected', todate)
  tick()
  fixture.detectChanges()
  expect(IntercomService.showToaster).not.toHaveBeenCalled()
  expect(component.toDate).toBe(todate);
  expect(component.fromDate).toBe(fromDate)
  expect(spycheckDateRange).toHaveBeenCalled()
  expect(component.toDateTimeEl.clearDateTime).not.toHaveBeenCalled()
}));

it('Test  for user selecting invalid start date ', () => {

  const IntercomService: any = component['intercom']
  spyOn(IntercomService, 'showToaster');
  spyOn(component.fromDateTimeEl, 'clearDateTime');
  const fromdate = new Date();
  fromdate.setDate(fromdate.getDate() - 1);
  const spyafterDateSelected = spyOn(component, 'afterDateSelected').and.callThrough();
  const calelement = fixture.debugElement.query(By.directive(CalenderComponent))
  calelement.triggerEventHandler('afterDateSelected', fromdate)
  fixture.detectChanges()
  expect(IntercomService.showToaster).toHaveBeenCalledWith(
    'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.DASHBOARD.INVALID_DATE',
    'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.DASHBOARD.PAST_DATE_SELECTED',
    'ERROR'
);
  expect(component.fromDate).toBeNull();
  expect(component.fromDateTimeEl.clearDateTime).toHaveBeenCalled();
});



it('Test  for user selecting valid start date ', () => {

  const IntercomService: any = component['intercom']
  spyOn(IntercomService, 'showToaster');
  spyOn(component.fromDateTimeEl, 'clearDateTime');
  const fromdate = new Date();
  fromdate.setDate(fromdate.getDate() + 1);
  const spyafterDateSelected = spyOn(component, 'afterDateSelected').and.callThrough();
  const calelement = fixture.debugElement.query(By.directive(CalenderComponent))
  calelement.triggerEventHandler('afterDateSelected', fromdate)
  fixture.detectChanges()
  expect(component.fromDate).toBe(fromdate);

});

it('Test  for user selecting invalid End date ', fakeAsync(() => {

  const IntercomService: any = component['intercom']
  spyOn(IntercomService, 'showToaster');
  spyOn(component.toDateTimeEl, 'clearDateTime');
  const todate = new Date();
  todate.setDate(todate.getDate() - 1);
  const spyafterDateSelected = spyOn(component, 'afterDateSelected2').and.callThrough();
  const calelement = fixture.debugElement.queryAll(By.directive(CalenderComponent))
  calelement[1].triggerEventHandler('afterDateSelected', todate)
  tick()
  fixture.detectChanges()
  expect(IntercomService.showToaster).toHaveBeenCalledWith(
    'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.DASHBOARD.INVALID_DATE',
    'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.DASHBOARD.PAST_DATE_SELECTED',
    'ERROR'
);
  expect(component.toDate).toBeNull();
  expect(component.toDateTimeEl.clearDateTime).toHaveBeenCalled();
}));


it('Test  for user selecting valid End date but lesser than Fromdate ', fakeAsync(() => {

  const IntercomService: any = component['intercom']
  spyOn(IntercomService, 'showToaster');
  spyOn(component.toDateTimeEl, 'clearDateTime');
  const fromDate = new Date();
  fromDate.setDate(fromDate.getDate() + 2);  // Set it to 2 days from now
  component.fromDate = fromDate;

  const todate = new Date();
  todate.setDate(todate.getDate() + 1);
  const spyafterDateSelected = spyOn(component, 'afterDateSelected2').and.callThrough();
  const spycheckDateRange = spyOn(component, 'checkDateRange').and.callThrough();
  const calelement = fixture.debugElement.queryAll(By.directive(CalenderComponent))
  calelement[1].triggerEventHandler('afterDateSelected', todate)
  tick()
  fixture.detectChanges()
  expect(IntercomService.showToaster).toHaveBeenCalledWith(
    'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.DASHBOARD.INVALID_DATE',
    'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.DASHBOARD.SELECT_VALID_DATE',
    'ERROR'
);
  expect(component.toDate).toBeNull();
  expect(component.fromDate).toBe(fromDate)
  expect(spycheckDateRange).toHaveBeenCalled()
  expect(component.toDateTimeEl.clearDateTime).toHaveBeenCalled();
}));


it('Test  for user selecting valid End date ', fakeAsync(() => {

  const IntercomService: any = component['intercom']
  spyOn(IntercomService, 'showToaster');
  spyOn(component.toDateTimeEl, 'clearDateTime');
  const fromDate = new Date();
  fromDate.setDate(fromDate.getDate() + 1);  // Set it to 2 days from now
  component.fromDate = fromDate;

  const todate = new Date();
  todate.setDate(todate.getDate() + 2);
  const spyafterDateSelected = spyOn(component, 'afterDateSelected2').and.callThrough();
  const spycheckDateRange = spyOn(component, 'checkDateRange').and.callThrough();
  const calelement = fixture.debugElement.queryAll(By.directive(CalenderComponent))
  calelement[1].triggerEventHandler('afterDateSelected', todate)
  tick()
  fixture.detectChanges()
  expect(IntercomService.showToaster).not.toHaveBeenCalled()
  expect(component.toDate).toBe(todate);
  expect(component.fromDate).toBe(fromDate)
  expect(spycheckDateRange).toHaveBeenCalled()
  expect(component.toDateTimeEl.clearDateTime).not.toHaveBeenCalled()
}));

it('should call onCancel when cancleClicked is called', () => {
  // Spy on the onCancel method
  spyOn(component, 'onCancel');

  // Call the cancleClicked method
  component.cancleClicked();

  // Expect that onCancel was called
  expect(component.onCancel).toHaveBeenCalled();
});

it('should replace multiple spaces with a single space and trim the value', () => {
  // Create a mock element with value to test
  const mockElement: any = {
    value: '  This   is  a  test  '
  };

  // Call the checkMultipleSpace method
  component.checkMultipleSpace(mockElement);

  // Verify that the value is replaced and trimmed correctly
  expect(mockElement.value).toBe('This is a test');
});

it('should show an error message if any required field is missing', () => {
  const mockIntercomService = jasmine.createSpyObj('IntercomService', ['showToaster']);
  component['intercom'] = mockIntercomService;

  // Initialize the form group with default values
  component.updateScheduleFormGroup = new FormBuilder().group({
    scheduleName: [''],
    recipient: [''],
    mobile: [''],
    durationHours: ['']
  });

  // Set default values for the component's properties
  component.selectedFrequencyOption = null;
  component.selectedTimezoneOption = null;
  component.fromDate = null;
  component.toDate = null;
  component.selectedGeofence = { geofenceId: null }; // Initialize to a valid object

  component.updateScheduleFormGroup.get('scheduleName').setValue('');
  component.updateScheduleFormGroup.get('recipient').setValue('');
  component.updateScheduleFormGroup.get('mobile').setValue('');
  component.updateScheduleFormGroup.get('durationHours').setValue('');
  component.selectedFrequencyOption = null;
  component.selectedTimezoneOption = null;
  component.fromDate = null;
  component.toDate = null;

  component.updateSchedule();
  expect(mockIntercomService.showToaster).toHaveBeenCalledWith('ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.NEW_GEOFENCE.GEOFENCE_ERROR', 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.NEW_GEOFENCE.GEO_ID_MISSING', 'ERROR');

});

it('should show an error message if geofenceId is missing', () => {
  const mockIntercomService = jasmine.createSpyObj('IntercomService', ['showToaster']);
  component['intercom'] = mockIntercomService;

  // Initialize the form group with valid values
  component.updateScheduleFormGroup = new FormBuilder().group({
    scheduleName: ['Test Schedule'],
    recipient: ['test@example.com'],
    mobile: ['1234567890'],
    durationHours: ['1']
  });

  // Set component properties with valid values
  component.selectedFrequencyOption = 'Daily';
  component.selectedTimezoneOption = 'GMT';
  component.fromDate = new Date();
  component.toDate = new Date();
  component.selectedGeofence = { geofenceId: null }; // Simulate missing geofenceId

  component.updateSchedule();
  expect(mockIntercomService.showToaster).toHaveBeenCalledWith('ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.DASHBOARD.PLEASE_WAIT', 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.DASHBOARD.EDIT_SCHEDULE', 'LOADING', 20);

});

it('should show an error message if the form is invalid', () => {
  const mockIntercomService = jasmine.createSpyObj('IntercomService', ['showToaster']);
  component['intercom'] = mockIntercomService;

  // Initialize the form group with default values
  component.updateScheduleFormGroup = new FormBuilder().group({
    scheduleName: [''],
    recipient: [''],
    mobile: [''],
    durationHours: ['']
  });

  // Set component properties with valid values
  component.selectedFrequencyOption = 'Daily';
  component.selectedTimezoneOption = 'GMT';
  component.fromDate = new Date();
  component.toDate = new Date();
  component.selectedGeofence = { geofenceId: 'some-id' }; // Simulate a valid geofenceId

  component.updateScheduleFormGroup.setErrors({ invalid: true });

  component.updateSchedule();
  expect(mockIntercomService.showToaster).toHaveBeenCalledWith('ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.NEW_GEOFENCE.FILL_MISSING_DETAILS', 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.NEW_GEOFENCE.FILL_INFO_FOR', 'ERROR');
});

it('should show an error message if the form is invalid11', () => {
  // Create a spy for IntercomService
  const mockIntercomService = jasmine.createSpyObj('IntercomService', ['showToaster']);
  component['intercom'] = mockIntercomService;

  // Initialize the form group with default values (intentionally setting invalid state)
  component.updateScheduleFormGroup = new FormBuilder().group({
    scheduleName: [''],
    recipient: [''],
    mobile: [''],
    durationHours: ['']
  });

  // Set component properties with valid values
  component.selectedFrequencyOption = 'Daily';
  component.selectedTimezoneOption = 'GMT';
  component.fromDate = new Date();
  component.toDate = new Date();
  component.selectedGeofence = { geofenceId: 'some-id' }; // Simulate valid geofenceId

  // Set the form as invalid
  component.updateScheduleFormGroup.setErrors({ invalid: true });

  // Call the updateSchedule method
  component.updateSchedule();

  // Expect showToaster to have been called with the correct parameters
  expect(mockIntercomService.showToaster).toHaveBeenCalledWith(
    'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.NEW_GEOFENCE.FILL_MISSING_DETAILS', 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.NEW_GEOFENCE.FILL_INFO_FOR', 'ERROR'
  );
  
});

it('should format dates and process email/mobile lists correctly', () => {
  const mockIntercomService = jasmine.createSpyObj('IntercomService', ['showToaster']);
  const saveScheduleDetailsSpy = spyOn(component, 'saveScheduleDetails');
  component['intercom'] = mockIntercomService;

  // Initialize the form group with valid values
  component.updateScheduleFormGroup = new FormBuilder().group({
    scheduleName: ['Test Schedule'],
    recipient: ['test@example.com, another@example.com'],
    mobile: ['1234567890, 0987654321'],
    durationHours: ['1']
  });

  // Set component properties with valid values
  component.selectedFrequencyOption = 'Daily';
  component.selectedTimezoneOption = 'GMT';
  component.fromDate = new Date('2024-08-01T00:00:00Z');
  component.toDate = new Date('2024-08-07T00:00:00Z');
  component.selectedGeofence = { geofenceId: 'some-id' }; // Simulate valid geofenceId

  component.updateSchedule();

  const expectedRequestJSON = {
    scheduleName: 'Test Schedule',
    geofenceId: 'some-id',
    scheduleId: component.id, // Make sure `component.id` is set if needed
    frequency: component.getFre('Daily'),
    timezone: 'GMT',
    startDate: moment('2024-08-01T00:00:00Z').format('YYYY-MM-DD HH:mm:ss'),
    endDate: moment('2024-08-07T00:00:00Z').format('YYYY-MM-DD HH:mm:ss'),
    durationHours: '1',
    isSetupSMS: component.smsAlertSelected,
    recepients: [
      { recepient: 'test@example.com' },
      { recepient: 'another@example.com' }
    ],
    mobileNumbers: [
      { mobileNumber: '1234567890' },
      { mobileNumber: '0987654321' }
    ]
  };

  expect(saveScheduleDetailsSpy).toHaveBeenCalledWith(expectedRequestJSON);
});

it('should return "DAILY" for "ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.DASHBOARD.DAILY"', () => {
  const result = component.getFre('ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.DASHBOARD.DAILY');
  expect(result).toBe('DAILY');
});

it('should return "WEEKLY" for "ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.DASHBOARD.WEEKLY"', () => {
  const result = component.getFre('ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.DASHBOARD.WEEKLY');
  expect(result).toBe('WEEKLY');
});

it('should return "MONTHLY" for "ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.DASHBOARD.MONTHLY"', () => {
  const result = component.getFre('ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.DASHBOARD.MONTHLY');
  expect(result).toBe('MONTHLY');
});

it('should return "CUSTOM" for "ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.DASHBOARD.CUSTOM"', () => {
  const result = component.getFre('ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.DASHBOARD.CUSTOM');
  expect(result).toBe('CUSTOM');
});

it('should return undefined for an unknown value', () => {
  const result = component.getFre('UNKNOWN_VALUE');
  expect(result).toBeUndefined();
});















it('should show error if durationHours is missing', () => {
  const mockIntercomService = jasmine.createSpyObj('IntercomService', ['showToaster']);
  component['intercom'] = mockIntercomService;

  component.updateScheduleFormGroup = new FormBuilder().group({
    scheduleName: ['Test Schedule'],
    recipient: ['test@example.com'],
    mobile: ['1234567890'],
    durationHours: [''] // Missing durationHours
  });

  component.selectedFrequencyOption = 'Daily';
  component.selectedTimezoneOption = 'GMT';
  component.fromDate = new Date();
  component.toDate = new Date();
  component.selectedGeofence = { geofenceId: 'some-id' };

  component.updateSchedule();

  expect(mockIntercomService.showToaster).toHaveBeenCalledWith(
    'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.NEW_GEOFENCE.FILL_MISSING_DETAILS', 
    'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.NEW_GEOFENCE.FILL_DURATION_HRS', 
    'ERROR'
  );
});


















it('should show error if selectedFrequencyOption is missing', () => {
  const mockIntercomService = jasmine.createSpyObj('IntercomService', ['showToaster']);
  component['intercom'] = mockIntercomService;

  component.updateScheduleFormGroup = new FormBuilder().group({
    scheduleName: ['Test Schedule'],
    recipient: ['test@example.com'],
    mobile: ['1234567890'],
    durationHours: ['1']
  });

  component.selectedFrequencyOption = null; // Missing frequency
  component.selectedTimezoneOption = 'GMT';
  component.fromDate = new Date();
  component.toDate = new Date();
  component.selectedGeofence = { geofenceId: 'some-id' };

  component.updateSchedule();

  expect(mockIntercomService.showToaster).toHaveBeenCalledWith(
    'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.NEW_GEOFENCE.FILL_MISSING_DETAILS', 
    'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.NEW_GEOFENCE.SELECT_FREQUENCY', 
    'ERROR'
  );
});









it('should show error if fromDate or toDate is missing', () => {
  const mockIntercomService = jasmine.createSpyObj('IntercomService', ['showToaster']);
  component['intercom'] = mockIntercomService;

  component.updateScheduleFormGroup = new FormBuilder().group({
    scheduleName: ['Test Schedule'],
    recipient: ['test@example.com'],
    mobile: ['1234567890'],
    durationHours: ['1']
  });

  component.selectedFrequencyOption = 'Daily';
  component.selectedTimezoneOption = 'GMT';
  component.fromDate = null; // Missing fromDate
  component.toDate = new Date();
  component.selectedGeofence = { geofenceId: 'some-id' };

  component.updateSchedule();

  expect(mockIntercomService.showToaster).toHaveBeenCalledWith(
    'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.NEW_GEOFENCE.FILL_MISSING_DETAILS', 
    'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.NEW_GEOFENCE.SELECT_START', 
    'ERROR'
  );
});




it('should show error if selectedTimezoneOption is missing', () => {
  const mockIntercomService = jasmine.createSpyObj('IntercomService', ['showToaster']);
  component['intercom'] = mockIntercomService;

  component.updateScheduleFormGroup = new FormBuilder().group({
    scheduleName: ['Test Schedule'],
    recipient: ['test@example.com'],
    mobile: ['1234567890'],
    durationHours: ['1']
  });

  component.selectedFrequencyOption = 'Daily';
  component.selectedTimezoneOption = null; // Missing timezone
  component.fromDate = new Date();
  component.toDate = new Date();
  component.selectedGeofence = { geofenceId: 'some-id' };

  component.updateSchedule();

  expect(mockIntercomService.showToaster).toHaveBeenCalledWith(
    'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.NEW_GEOFENCE.FILL_MISSING_DETAILS', 
    'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.NEW_GEOFENCE.SELECT_TIMEZONE', 
    'ERROR'
  );
});














it('should show error if email is missing', () => {
  const mockIntercomService = jasmine.createSpyObj('IntercomService', ['showToaster']);
  component['intercom'] = mockIntercomService;

  component.updateScheduleFormGroup = new FormBuilder().group({
    scheduleName: ['Test Schedule'],
    recipient: [''], // Missing recipient
    mobile: ['1234567890'],
    durationHours: ['1']
  });

  component.selectedFrequencyOption = 'Daily';
  component.selectedTimezoneOption = 'GMT';
  component.fromDate = new Date();
  component.toDate = new Date();
  component.selectedGeofence = { geofenceId: 'some-id' };

  component.updateSchedule();

  expect(mockIntercomService.showToaster).toHaveBeenCalledWith(
    'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.NEW_GEOFENCE.FILL_MISSING_DETAILS', 
    'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.NEW_GEOFENCE.FILL_INFO_FOR_RECIPIENTS', 
    'ERROR'
  );
});









});
