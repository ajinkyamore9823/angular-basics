// import { ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';
// import { DeviceControllerService, VehicleResourceService, GeofenceConfigControllerService, TblViolationDetailsResourceService, TblViolationDetailsControllerService, TblScheduleControllerService, TblViolationReportControllerService, GeofenceAssetMappingControllerService, GeofenceAssetMapppingReqDTO, UserResourceService, GeofenceUserMappingControllerService, GeofenceReportGeneratorControllerService } from 'api-lib';
// import { GeofenceComponent } from './geofence.component';
// import { MAT_DIALOG_DATA, MatDialog, MatDialogRef } from '@angular/material/dialog';
// import { RouterTestingModule } from '@angular/router/testing';
// import { BrowserModule, By } from '@angular/platform-browser';
// import { HttpClientTestingModule } from '@angular/common/http/testing';
// import { MatMenuModule } from '@angular/material/menu';
// import { FormBuilder, FormControl } from '@angular/forms';
// import { MatSnackBar } from '@angular/material/snack-bar';
// import { CalenderComponent, DeviceCardComponent, DropdownComponent, ErrorHandlingService, IntercomService, PopupComponent, SelectSearchComponent, TOASTER_TYPES } from 'common-lib';
// import { Router } from '@angular/router';
// import { BehaviorSubject, Subject, of, throwError } from 'rxjs';
// import { take } from 'rxjs/operators';
// import * as Atlas from 'azure-maps-control';


// const SelectedVehicleView=[{

//   vin:2,
//   chassisNo:3
// }]

// const mockselectedCustomer = {

//   customerId: 123
// }

// const mockselectedGeofence = {
//   geofenceId: 123
// }

// describe('GeofenceComponent', () => {
//   let component: GeofenceComponent;
//   let fixture: ComponentFixture<GeofenceComponent>;
//   let intecomspy: jasmine.SpyObj<IntercomService>
//   let spydeviceController: DeviceControllerService
//   let spyVehicleResourceService: VehicleResourceService
//   let spyGeofenceConfigControllerService: GeofenceConfigControllerService
//   let ViolationDetailsResourceService: TblViolationDetailsResourceService
//   let ScheduleControllerService: TblScheduleControllerService
//   let ViolationReportControllerService: TblViolationReportControllerService
//   let geofenceUserMappingControllerService: GeofenceUserMappingControllerService
//   let geofenceAssetMappingControllerService: GeofenceAssetMappingControllerService
//   let map: any;
//   let mapConstructorSpy: jasmine.SpyObj<typeof Atlas.Map>;
//   let matDialogSpy: jasmine.SpyObj<MatDialog>;
//   let matDialogRefSpy: jasmine.SpyObj<MatDialogRef<PopupComponent>>;
//   let mapLoadEventSpy: jasmine.Spy;
//   let customerSubject: Subject<any>;
//   beforeEach(async () => {
//     customerSubject = new Subject<any>();
//     intecomspy = jasmine.createSpyObj('IntercomService', ['getPersist', 'setSelectedModule', 'setPersist', 'showToaster'])
//     matDialogSpy = jasmine.createSpyObj('MatDialog', ['open']);
//     matDialogRefSpy = jasmine.createSpyObj('MatDialogRef', ['afterClosed']);
//     await TestBed.configureTestingModule({
//       declarations: [GeofenceComponent, CalenderComponent, DropdownComponent, SelectSearchComponent, PopupComponent, DeviceCardComponent],
//       imports: [
//         RouterTestingModule,
//         BrowserModule,
//         HttpClientTestingModule,
//         MatMenuModule

//       ],
//       providers: [DeviceControllerService, FormBuilder,
//         VehicleResourceService, GeofenceConfigControllerService,
//         TblViolationDetailsResourceService, TblViolationDetailsControllerService,
//         TblScheduleControllerService, TblViolationReportControllerService,
//         GeofenceAssetMappingControllerService,
//         UserResourceService, GeofenceUserMappingControllerService,
//         GeofenceReportGeneratorControllerService,


//         { provide: MatSnackBar, useValue: {} },
//         { provide: MatDialog, useValue: matDialogSpy },
//         { provide: MatDialogRef, useValue: matDialogRefSpy },
//         { provide: MAT_DIALOG_DATA, useValue: {} },
//         { provide: IntercomService, useValue: intecomspy },
//       ]
//     })
//       .compileComponents();
//   });

//   beforeEach(() => {
//     fixture = TestBed.createComponent(GeofenceComponent);
//     component = fixture.componentInstance;
//     component.selectedVehicleView=SelectedVehicleView
//     intecomspy.getPersist.and.callFake((key: string) => {
//       if (key === 'selectedCustomer') {
//         return mockselectedCustomer;
//       } else if (key === 'selectedGeofence') {
//         return mockselectedGeofence;
//       }
//       mapLoadEventSpy = spyOn<any>(component.allgeofenceMap.events, 'add');
//     });
//     // intecomspy.customer$ = customerSubject.asObservable();
//     component.selectedGeofence = mockselectedGeofence
//     spydeviceController = TestBed.inject(DeviceControllerService)
//     spyVehicleResourceService = TestBed.inject(VehicleResourceService)
//     spyGeofenceConfigControllerService = TestBed.inject(GeofenceConfigControllerService)
//     ViolationDetailsResourceService = TestBed.inject(TblViolationDetailsResourceService)
//     ScheduleControllerService = TestBed.inject(TblScheduleControllerService)
//     ViolationReportControllerService = TestBed.inject(TblViolationReportControllerService)
//     geofenceAssetMappingControllerService = TestBed.inject(GeofenceAssetMappingControllerService)
//     geofenceUserMappingControllerService = TestBed.inject(GeofenceUserMappingControllerService)
//     //intecomspy.customer$ = customerSubject.asObservable();
//     fixture.detectChanges();
//   });

//   afterEach(() => {
//     component.ngOnDestroy();  // Clean up subscriptions
//   });

//   // it('should create', () => {
//   //   expect(component).toBeTruthy();
//   // });

//   it('should check redirectToCreateGeofence naviagte to screens/trip-mgmt/trip-details', () => {

//     const navigateByUrlspy = spyOn(TestBed.inject(Router), 'navigate');
//     component.redirectToCreateGeofence()
//     fixture.detectChanges();

//     expect(navigateByUrlspy).toHaveBeenCalledWith(['screens/trip-mgmt/geofence-create']);

//   });

//   it('should check redirectToEditGeofence naviagte to screens/trip-mgmt/trip-details', () => {

//     const navigateByUrlspy = spyOn(TestBed.inject(Router), 'navigate');
//     component.redirectToEditGeofence()
//     fixture.detectChanges();

//     expect(navigateByUrlspy).toHaveBeenCalledWith(['screens/trip-mgmt/geofence-edit']);

//   });

//   it('should toggle showCalender2 variable when showCalender is clicked', fakeAsync(() => {

//     component.activeScheduleSlide = 'Add New Schedule'
//     fixture.detectChanges()
//     const inputGroups = fixture.debugElement.queryAll(By.css('.input-group '));
//     expect(inputGroups.length).toBeGreaterThanOrEqual(2);

//     inputGroups[1].triggerEventHandler('click', null);
//     tick();

//     expect(component.showCal2).toBe(!component.showCal);
//     expect(component.showCal).toBe(false);

//   }));

//   it('should toggle showCalender variable when showCalender is clicked', fakeAsync(() => {

//     component.activeScheduleSlide = 'Add New Schedule'
//     fixture.detectChanges()
//     const inputGroups = fixture.debugElement.queryAll(By.css('.input-group '));
//     expect(inputGroups.length).toBeGreaterThanOrEqual(2);

//     inputGroups[0].triggerEventHandler('click', null);
//     tick();

//     expect(component.showCal).toBe(!component.showCal2);
//     expect(component.showCal2).toBe(false)

//   }));

//   it('Test  for hide calender', fakeAsync(() => {

//     component.hideCalender()
//     tick();
//     expect(component.showCal2).toBe(false);
//     expect(component.showCal).toBe(false);
//   }));

//   it('should get device list successfully', () => {
//     const mockEvent = {
//       assets: {
//         mappedAssetsCount: 1,
//         mappedAssets: [
//           {
//             deviceTypeId: 123, // Set your device type ID
//           },
//         ],
//       },
//     };

//     const mockResponse: any = {
//       content: [
//         // Mock your device details here
//         { deviceId: 1, deviceName: 'Device 1' },
//         { deviceId: 2, deviceName: 'Device 2' },
//         // ...
//       ],
//     };

//     // Set the selected customer and other necessary properties
//     component.selectedCustomer = { customerId: 456 }; // Set your customer ID
//     // const spygetDeviceDetails = spyOn(spydeviceController, 'getFilterDevicesListUsingPOST').and.returnValue(of(mockResponse));
//     component.getDeviceList(mockEvent);

//     fixture.detectChanges()
//     expect(component.selectedDevicesView).toEqual([])
//     expect(component.devices).toEqual(mockResponse.content);
//   });

//   it('should fetch getAllGeofences successfully and set details', () => {
//     const mockResponse: any = {
//       content: [{ geofenceId: 1, name: 'Geofence 1' },
//       { geofenceId: 2, name: 'Geofence 2' },
//     ]
//    }


//     // const spygetAllGeofences = spyOn(spyGeofenceConfigControllerService, 'viewAllNonDeletedGeofenceConfigurationListUsingGET').and.returnValue(of(mockResponse));
//     const spysetGeofenceDetails = spyOn(component, 'setGeofenceDetails')
//     component.getAllGeofences();
//     fixture.detectChanges()

//     // expect(spygetAllGeofences).toHaveBeenCalled()
//     expect(component.setGeofenceDetails).toHaveBeenCalledWith(mockResponse)

//   });

//   it('should fetch getAllGeofences successfully and set DefaultGeofenceDetails', () => {
//     const mockResponse:any = {
//       content: []
//     };

//     const fetchListConfiguration = {
//       searchString: undefined,
//       pageNumber: 0
//     };

//     // const spygetAllGeofences = spyOn(spyGeofenceConfigControllerService, 'viewAllNonDeletedGeofenceConfigurationListUsingGET').and.returnValue(of(mockResponse));

//     const spySetGeofenceDetails = spyOn(component, 'setGeofenceDetails');
//     const spySetDefaultGeofenceDetails = spyOn(component, 'setDefaultGeofenceDetails');

//     // component.getAllGeofences(fetchListConfiguration);

//     // expect(spyGeofenceConfigControllerService.viewAllNonDeletedGeofenceConfigurationListUsingGET).toHaveBeenCalledWith(123, 0, undefined, component.size);
//     expect(spySetGeofenceDetails).not.toHaveBeenCalled();
//     expect(spySetDefaultGeofenceDetails).toHaveBeenCalled();
//   });


//   it('Test For getAllGeofences unsuccessfull and throw 403 error', () => {

//     const errorResponse: any = {
//       status: 403,
//       error: {
//         detail: 'Permission denied',
//       },
//     };


//     // const spygetAllGeofences = spyOn(spyGeofenceConfigControllerService, 'viewAllNonDeletedGeofenceConfigurationListUsingGET').and.returnValue(throwError(errorResponse));
//     const spysetGeofenceDetails = spyOn(component, 'setGeofenceDetails')
//     const spyDefaultGeofenceDetails = spyOn(component, 'setDefaultGeofenceDetails')
//     component.getAllGeofences();
//     fixture.detectChanges()

//     // expect(spygetAllGeofences).toHaveBeenCalled()
//     expect(component.setGeofenceDetails).not.toHaveBeenCalled()
//     expect(component.setDefaultGeofenceDetails).toHaveBeenCalled()
//     expect(intecomspy.showToaster).toHaveBeenCalledWith("Access Denied", 'Your current role doesn’t have permission to perform the respective action please contact the administrator', TOASTER_TYPES.ERROR);

//   });


//   it('Test For getAllGeofences unsuccessfull and throw Server error', () => {

//     const errorResponse: any = {
//       error: {
//         detail: 'Internal Server error',
//       },
//     };


//     // const spygetAllGeofences = spyOn(spyGeofenceConfigControllerService, 'viewAllNonDeletedGeofenceConfigurationListUsingGET').and.returnValue(throwError(errorResponse));
//     const spysetGeofenceDetails = spyOn(component, 'setGeofenceDetails')
//     const spyDefaultGeofenceDetails = spyOn(component, 'setDefaultGeofenceDetails')
//     component.getAllGeofences();
//     fixture.detectChanges()

//     // expect(spygetAllGeofences).toHaveBeenCalled()
//     expect(component.setGeofenceDetails).not.toHaveBeenCalled()
//     expect(component.setDefaultGeofenceDetails).toHaveBeenCalled()
//     expect(intecomspy.showToaster).toHaveBeenCalledWith('GeoFence Fetch Failed', `GeoFence details fetch failed due to "${errorResponse?.error?.detail}"`, TOASTER_TYPES.ERROR);

//   });


//   it('should set default geofence details', () => {
//     const expectedDefaultDetails = {
//       geofenceBaseConfig: {
//         geofenceName: 'NA',
//         geofenceDesc: 'NA',
//         status: 'NA',
//         startDate: 'NA',
//         endDate: 'NA',
//       },
//       assetsCount: 'NA',
//       violationTypeFormattedStr: 'NA',
//       violationCount: 'NA',
//     };

//     component.setDefaultGeofenceDetails();

//     expect(component.listOptions.list).toEqual([]);
//     expect(component.selectedGeofence).toEqual(expectedDefaultDetails);
//     // Add more expectations if needed
//   });


//   it('Test  for user selecting invalid start date ', () => {

//     const fromdate = new Date();
//     fromdate.setDate(fromdate.getDate() - 1);
//     component.activeScheduleSlide = "Add New Schedule"
//     fixture.detectChanges()
//     spyOn(component.fromDateTimeEl, 'clearDateTime');
//     const spyafterDateSelected = spyOn(component, 'afterDateSelected').and.callThrough();
//     const calelement = fixture.debugElement.query(By.directive(CalenderComponent))
//     calelement.triggerEventHandler('afterDateSelected', fromdate)
//     fixture.detectChanges()
//     expect(intecomspy.showToaster).toHaveBeenCalledWith('Invalid Date', 'Past Date Selected!\n Please select a valid start date!', TOASTER_TYPES.ERROR);
//     expect(component.fromDate).toBeNull();
//     expect(component.fromDateTimeEl.clearDateTime).toHaveBeenCalled();

//   });


//   it('Test  for user selecting valid start date ', () => {

//     const fromdate = new Date();
//     fromdate.setDate(fromdate.getDate() + 1);
//     component.activeScheduleSlide = "Add New Schedule"
//     fixture.detectChanges()
//     const spyafterDateSelected = spyOn(component, 'afterDateSelected').and.callThrough();
//     spyOn(component.fromDateTimeEl, 'clearDateTime');
//     const calelement = fixture.debugElement.query(By.directive(CalenderComponent))
//     calelement.triggerEventHandler('afterDateSelected', fromdate)
//     fixture.detectChanges()
//     expect(component.fromDate).toBe(fromdate);
//     expect(component.fromDateTimeEl.clearDateTime).not.toHaveBeenCalled();

//   });


//   it('Test  for user selecting invalid End date ', fakeAsync(() => {

//     const todate = new Date();
//     todate.setDate(todate.getDate() - 1);
//     component.activeScheduleSlide = "Add New Schedule"
//     fixture.detectChanges()
//     const spyafterDateSelected = spyOn(component, 'afterDateSelected2').and.callThrough();
//     spyOn(component.toDateTimeEl, 'clearDateTime');
//     const calelement = fixture.debugElement.queryAll(By.directive(CalenderComponent))
//     calelement[1].triggerEventHandler('afterDateSelected', todate)
//     tick()
//     fixture.detectChanges()
//     expect(intecomspy.showToaster).toHaveBeenCalledWith('Invalid Date', 'Past Date Selected!\n Please select a valid end date!', TOASTER_TYPES.ERROR);
//     expect(component.toDate).toBeNull();
//     expect(component.toDateTimeEl.clearDateTime).toHaveBeenCalled();
//   }));



//   it('Test  for user selecting valid End date but lesser than Fromdate ', fakeAsync(() => {

//     const fromDate = new Date();
//     fromDate.setDate(fromDate.getDate() + 2);  // Set it to 2 days from now
//     component.fromDate = fromDate;
//     const todate = new Date();
//     todate.setDate(todate.getDate() + 1);
//     component.activeScheduleSlide = "Add New Schedule"
//     fixture.detectChanges()
//     const spyafterDateSelected = spyOn(component, 'afterDateSelected2').and.callThrough();
//     const spycheckDateRange = spyOn(component, 'checkDateRange').and.callThrough();
//     spyOn(component.toDateTimeEl, 'clearDateTime');
//     const calelement = fixture.debugElement.queryAll(By.directive(CalenderComponent))
//     calelement[1].triggerEventHandler('afterDateSelected', todate)
//     tick()
//     fixture.detectChanges()
//     expect(intecomspy.showToaster).toHaveBeenCalledWith('Invalid Date', 'Invalid Date Range!\n Please select a valid end date!', TOASTER_TYPES.ERROR);
//     expect(component.toDate).toBeNull();
//     expect(component.fromDate).toBe(fromDate)
//     expect(spycheckDateRange).toHaveBeenCalled()
//     expect(component.toDateTimeEl.clearDateTime).toHaveBeenCalled();
//   }));


//   it('Test  for user selecting valid End date ', fakeAsync(() => {

//     const fromDate = new Date();
//     fromDate.setDate(fromDate.getDate() + 1);  // Set it to 2 days from now
//     component.fromDate = fromDate;
//     const todate = new Date();
//     todate.setDate(todate.getDate() + 2);
//     component.activeScheduleSlide = "Add New Schedule"
//     fixture.detectChanges()
//     const spyafterDateSelected = spyOn(component, 'afterDateSelected2').and.callThrough();
//     const spycheckDateRange = spyOn(component, 'checkDateRange').and.callThrough();
//     spyOn(component.toDateTimeEl, 'clearDateTime');
//     const calelement = fixture.debugElement.queryAll(By.directive(CalenderComponent))
//     calelement[1].triggerEventHandler('afterDateSelected', todate)
//     tick()
//     fixture.detectChanges()
//     expect(intecomspy.showToaster).not.toHaveBeenCalled()
//     expect(component.toDate).toBe(todate);
//     expect(component.fromDate).toBe(fromDate)
//     expect(spycheckDateRange).toHaveBeenCalled()
//     expect(component.toDateTimeEl.clearDateTime).not.toHaveBeenCalled()
//   }));


//   it('should update smsAlertSelected and reset mobile control when SMS alert is not selected', () => {

//     const mockEvent = { checked: false };
//     component.smsAlertSelected = true; // Set initial value to true
//     component.afterSelectingSMSAlert(mockEvent);
//     fixture.detectChanges()
//     expect(component.smsAlertSelected).toBe(false);
//   });

//   it('should update smsAlertSelected without resetting mobile control when SMS alert is selected', () => {
//     const mockEvent = { checked: true };
//     component.smsAlertSelected = false;
//     component.afterSelectingSMSAlert(mockEvent);
//     fixture.detectChanges()
//     expect(component.smsAlertSelected).toBe(true);
//     expect(component.scheduleFormGroup.controls['mobile'].value).not.toBe('');
//   });


//   it('Test for selecting FrequencyOption', fakeAsync(() => {


//     component.activeScheduleSlide = 'Add New Schedule'
//     fixture.detectChanges()
//     expect(component.activeScheduleSlide).toBe('Add New Schedule')
//     const DropdownComponentelement = fixture.debugElement.queryAll(By.directive(DropdownComponent))
//     DropdownComponentelement[1].triggerEventHandler('afterSelected', { type: 'daily' });
//     fixture.detectChanges()
//     expect(component.selectedFrequencyOption).toBe("daily")

//   }));

//   it('Test for selecting selectedTimezone', () => {

//     component.activeScheduleSlide = 'Add New Schedule'
//     fixture.detectChanges()
//     const SelectSearchComponentelement = fixture.debugElement.query(By.directive(SelectSearchComponent))
//     SelectSearchComponentelement.triggerEventHandler('afterSelected', 'UTC');
//     fixture.detectChanges()
//     expect(component.selectedTimezoneOption).toBe("UTC")

//   });

//   it('Test for selectedDaysOption ', fakeAsync(() => {


//     component.activeScheduleSlide = 'Add New Schedule'
//     fixture.detectChanges()
//     expect(component.activeScheduleSlide).toBe('Add New Schedule')
//     const DropdownComponentelement = fixture.debugElement.queryAll(By.directive(DropdownComponent))
//     DropdownComponentelement[0].triggerEventHandler('afterSelected', { days: 'daily' });
//     fixture.detectChanges()
//     expect(component.selectedDaysOption).toBe("daily")

//   }));


//   it('Test  for saveScheduleDetails  failed due to Access denied ', fakeAsync(() => {

//     const mockreqbody = {
//       scheduleName: "timezone",
//       geofenceId: 123,
//       scheduleId: 12,

//     }

//     const errorResponse: any = {
//       status: 403,
//       error: {
//         detail: 'Permission denied',
//       },
//     };

//     const tblScheduleControllerServiceSpy = spyOn(ScheduleControllerService, 'createScheduleUsingPOST').and.returnValue(throwError(errorResponse));
//     component.saveScheduleDetails(mockreqbody)
//     fixture.detectChanges();
//     expect(tblScheduleControllerServiceSpy).toHaveBeenCalled()
//     expect(intecomspy.showToaster).toHaveBeenCalledWith('Access Denied', 'Your current role doesn’t have permission to perform the respective action please contact the administrator', 'ERROR');

//   }));


//   it('Test  for saveScheduleDetails  failed due to some other Error ', fakeAsync(() => {

//     const mockreqbody = {
//       scheduleName: "timezone",
//       geofenceId: 123,
//       scheduleId: 12,

//     }

//     const errorResponse: any = {
//       error: {
//         detail: 'Internal Server Error',
//       },
//     };





//     const tblScheduleControllerServiceSpy = spyOn(ScheduleControllerService, 'createScheduleUsingPOST').and.returnValue(throwError(errorResponse));
//     component.saveScheduleDetails(mockreqbody)
//     fixture.detectChanges();
//     expect(tblScheduleControllerServiceSpy).toHaveBeenCalled()
//     expect(intecomspy.showToaster).toHaveBeenCalledWith('Schedule creation failed', `Schedule creation failed due to "${errorResponse?.error?.detail}"`, 'ERROR');

//   }));




//   it('should call createSchedule with all conditions true', () => {

//     const scheduleNameControl = component.scheduleFormGroup.get('scheduleName');
//     const saveScheduleDetailsSpy = spyOn(component, 'saveScheduleDetails');

//     component.scheduleFormGroup.setValue({
//       scheduleName: 'Test Schedule',
//       recipient: 'test@example.com',
//       mobile: '1234567890',
//       durationHours: 2,

//     });

//     // Set other necessary properties
//     component.selectedTimezoneOption = 'UTC';
//     component.selectedFrequencyOption = 'daily'
//     component.fromDate = new Date();
//     component.toDate = new Date();
//     component.selectedGeofence = { geofenceId: '123' };


//     // Set smsAlertSelected to true
//     component.smsAlertSelected = true;

//     // Call the updateSchedule method
//     const spycreateSchedule = spyOn(component, 'createSchedule').and.callThrough()
//     component.createSchedule();

//     fixture.detectChanges()

//     // Expectations
//     expect(component.scheduleFormGroup.invalid).toBe(false);
//     expect(spycreateSchedule).toHaveBeenCalled()
//     expect(scheduleNameControl.value).toBe('Test Schedule');
//     expect(intecomspy.showToaster).not.toHaveBeenCalled();
//     expect(saveScheduleDetailsSpy).toHaveBeenCalledWith({
//       scheduleName: 'Test Schedule',
//       geofenceId: '123',
//       frequency: 'DAILY',
//       timezone: 'UTC',
//       startDate: jasmine.any(String),
//       endDate: jasmine.any(String),
//       durationHours: 2,
//       isSetupSMS: true,
//       recepients: [{ recepient: 'test@example.com' }],
//       mobileNumbers: [{ mobileNumber: '1234567890' }]
//       // Add other expected properties
//     });

//   });


//   it('should show error toaster and return if scheduleName is not provided', () => {
    
//     spyOn(component.scheduleFormGroup, 'markAllAsTouched');

//     // Setting up the form with valid data except for scheduleName
//     component.scheduleFormGroup.get('scheduleName').setValue('');
//     component.scheduleFormGroup.get('recipient').setValue('test@example.com');
//     component.selectedFrequencyOption = 'Daily';
//     component.selectedTimezoneOption = 'UTC';
//     component.fromDate = new Date();
//     component.toDate = new Date();
//     component.scheduleFormGroup.get('durationHours').setValue(2);

//     component.createSchedule();

//     // expect(intecomspy.showToaster).toHaveBeenCalledWith(component.fillInfo, 'Please fill information for schedule name', TOASTER_TYPES.ERROR);
//     expect(component.scheduleFormGroup.markAllAsTouched).toHaveBeenCalled();



//      //should show error toaster and return if scheduleName is invalid
  

//     // Setting up the form with invalid scheduleName
//     component.scheduleFormGroup.get('scheduleName').setValue('123456'); // Less than 7 characters
//     component.scheduleFormGroup.get('recipient').setValue('test@example.com');
//     component.selectedFrequencyOption = 'Daily';
//     component.selectedTimezoneOption = 'UTC';
//     component.fromDate = new Date();
//     component.toDate = new Date();
//     component.scheduleFormGroup.get('durationHours').setValue(2);

//     component.createSchedule();

//     // expect(intecomspy.showToaster).toHaveBeenCalledWith(component.fillInfo, 'Schedule name must contains atleast 7 characters ', TOASTER_TYPES.ERROR);
//     expect(component.scheduleFormGroup.markAllAsTouched).toHaveBeenCalled();




//    //should show error toaster and return if frequency option is not selected


//     component.scheduleFormGroup.get('scheduleName').setValue('Test Schedule');
//     component.scheduleFormGroup.get('recipient').setValue('test@example.com');
//     component.selectedFrequencyOption = null; // Not selected
//     component.selectedTimezoneOption = 'UTC';
//     component.fromDate = new Date();
//     component.toDate = new Date();
//     component.scheduleFormGroup.get('durationHours').setValue(2);

//     component.createSchedule();

//     // expect(intecomspy.showToaster).toHaveBeenCalledWith(component.fillInfo, 'Please select frequency', TOASTER_TYPES.ERROR);
//     expect(component.scheduleFormGroup.markAllAsTouched).toHaveBeenCalled();




//   //should show error toaster and return if either start date or end date is not selected'

//     component.scheduleFormGroup.get('scheduleName').setValue('Test Schedule');
//     component.scheduleFormGroup.get('recipient').setValue('test@example.com');
//     component.selectedFrequencyOption = 'Daily';
//     component.selectedTimezoneOption = 'UTC';
//     component.fromDate = null; // Start date not selected
//     component.toDate = new Date();
//     component.scheduleFormGroup.get('durationHours').setValue(2);

//     component.createSchedule();

//     // expect(intecomspy.showToaster).toHaveBeenCalledWith(component.fillInfo, 'Please select Start Date', TOASTER_TYPES.ERROR);
//     expect(component.scheduleFormGroup.markAllAsTouched).toHaveBeenCalled();

//     // Setting up the form with missing end date
//     component.fromDate = new Date();
//     component.toDate = null; // End date not selected

//     component.createSchedule();

//     // expect(intecomspy.showToaster).toHaveBeenCalledWith(component.fillInfo, 'Please select End Date', TOASTER_TYPES.ERROR);
//     expect(component.scheduleFormGroup.markAllAsTouched).toHaveBeenCalled();




//   //should show error toaster and return if duration hours is not filled


//     component.scheduleFormGroup.get('scheduleName').setValue('Test Schedule');
//     component.scheduleFormGroup.get('recipient').setValue('test@example.com');
//     component.selectedFrequencyOption = 'Daily';
//     component.selectedTimezoneOption = 'UTC';
//     component.fromDate = new Date();
//     component.toDate = new Date();
//     component.scheduleFormGroup.get('durationHours').setValue(null); // Duration hours not filled

//     component.createSchedule();

//     // expect(intecomspy.showToaster).toHaveBeenCalledWith(component.fillInfo, 'Please fill duration hours', TOASTER_TYPES.ERROR);
//     expect(component.scheduleFormGroup.markAllAsTouched).toHaveBeenCalled();


//   //should show error toaster and return if timezone is not selected


//     component.scheduleFormGroup.get('scheduleName').setValue('Test Schedule');
//     component.scheduleFormGroup.get('recipient').setValue('test@example.com');
//     component.selectedFrequencyOption = 'Daily';
//     component.selectedTimezoneOption = null; // Timezone not selected
//     component.fromDate = new Date();
//     component.toDate = new Date();
//     component.scheduleFormGroup.get('durationHours').setValue(2);

//     component.createSchedule();

//     // expect(intecomspy.showToaster).toHaveBeenCalledWith(component.fillInfo, 'Please select timezone', TOASTER_TYPES.ERROR);
//     expect(component.scheduleFormGroup.markAllAsTouched).toHaveBeenCalled();



//   //should show error toaster and return if email is not provided

//     component.scheduleFormGroup.get('scheduleName').setValue('Test Schedule');
//     component.scheduleFormGroup.get('recipient').setValue(''); // Email not provided
//     component.selectedFrequencyOption = 'Daily';
//     component.selectedTimezoneOption = 'UTC';
//     component.fromDate = new Date();
//     component.toDate = new Date();
//     component.scheduleFormGroup.get('durationHours').setValue(2);

//     component.createSchedule();

//     // expect(intecomspy.showToaster).toHaveBeenCalledWith(component.fillInfo, 'Please fill information for recipients', TOASTER_TYPES.ERROR);
//     expect(component.scheduleFormGroup.markAllAsTouched).toHaveBeenCalled()


//   //should show error toaster and return if mobile is not provided when SMS alert is selected


//     component.scheduleFormGroup.get('scheduleName').setValue('Test Schedule');
//     component.scheduleFormGroup.get('recipient').setValue('test@example.com');
//     component.selectedFrequencyOption = 'Daily';
//     component.selectedTimezoneOption = 'UTC';
//     component.fromDate = new Date();
//     component.toDate = new Date();
//     component.scheduleFormGroup.get('durationHours').setValue(2);
//     component.smsAlertSelected = true; // SMS alert selected

//     // Setting mobile number to null to simulate the scenario where it's not provided
//     component.scheduleFormGroup.get('mobile').setValue(null);

//     component.createSchedule();

//     // expect(intecomspy.showToaster).toHaveBeenCalledWith(component.fillInfo, 'Please enter mobile number', TOASTER_TYPES.ERROR);
//     expect(component.scheduleFormGroup.markAllAsTouched).toHaveBeenCalled();


//   });


//   it('Test for reset schedule details', () => {


//     component.activeScheduleSlide = 'Add New Schedule'
//     fixture.detectChanges()
//     expect(component.activeScheduleSlide).toBe('Add New Schedule')

//     component.scheduleFormGroup.setValue({
//       scheduleName: 'Initial Schedule',
//       recipient: 'initial@example.com',
//       mobile: '1234567890',
//       durationHours: 2,

//     });


//     component.selectedFrequencyOption = 'daily';
//     component.fromDate = new Date();
//     component.toDate = new Date();
//     component.selectedTimezoneOption = 'UTC';
//     component.smsAlertSelected = true;


//     component.resetScheduleDetails();
//     fixture.detectChanges();
//     expect(component.scheduleFormGroup.value).toEqual({
//       scheduleName: null,
//       recipient: null,
//       mobile: null,
//       durationHours: null,
//     });
//     expect(component.selectedFrequencyOption).toBe('');
//     expect(component.fromDate).toBeNull();
//     expect(component.toDate).toBeNull();
//     expect(component.selectedTimezoneOption).toBe('');
//     expect(component.smsAlertSelected).toBe(false);

   
//   });

//   it('should fetch schedule reports successfully', () => {
//     const geofenceId = 123;
//     const mockApiResponse: any = [
//       {

//         recepients: [
//           { recepient: 'email1@example.com' },
//           { recepient: 'email2@example.com' }
//         ]
//       },
//       {

//         recepients: [
//           { recepient: 'email3@example.com' },
//           { recepient: 'email4@example.com' }
//         ]
//       },
//     ];

//     const spyonscheduleControllerService = spyOn(ScheduleControllerService, 'getAllSchedulesUsingGET').and.returnValue(of(mockApiResponse));

//     component.getAllScheduleReports(geofenceId);


//     fixture.detectChanges();


//     expect(spyonscheduleControllerService).toHaveBeenCalledWith(geofenceId);
//     expect(component.scheduleReports).toEqual(mockApiResponse);
//     expect(component.filteredScheduleReports).toEqual(mockApiResponse)

//   });



//   it('should fetch violation reports summary successfully', () => {
//     const mockApiResponse: any = {
//      content:[ {
//         violationid: 1,
//         generatedOn:'2024-03-04 , 10:38:45 AM'
        
//       },
//     ]
//   }

//     const violationReportControllerService = spyOn(ViolationReportControllerService, 'getAllViolationReportsUsingGET').and.returnValue(of(mockApiResponse));

//     component.getAllViolationReportsSummary();

//     // Trigger change detection
//     fixture.detectChanges();

//     // Expectations
//     expect(violationReportControllerService).toHaveBeenCalled();
//     expect(component.violationReportSummary).toEqual(mockApiResponse.content);
//     expect(component.violationReports).toEqual(mockApiResponse.content);
//   });

//   it('Test for onSelectGeofenceStatus, GeoFence updation deactivate successfully', fakeAsync(() => {
//     const spyselectedGeofence = {
//       geofenceBaseConfig: 123
//     };
//     const mockResponse: any = {
//       message: 'Geofence deactivated ',
//     };

//     component.selectedGeofence = spyselectedGeofence;
//     fixture.detectChanges();
//     const mockItem = { geofenceId: 1, geofenceBaseConfig: { geofenceName: 'TestGeofence' } };


//     matDialogSpy.open.and.returnValue(matDialogRefSpy);
//     matDialogRefSpy.afterClosed.and.returnValue(of({ data: 'success' }));
//     spyOn(component, 'onSelectGeofenceStatus').and.callThrough();
//     spyOn(component, 'updateToggleStatus').and.callThrough();
//     component.isActive = true;
//     const spygetAllGeofences = spyOn(spyGeofenceConfigControllerService, 'deactivateGeofenceConfigurationUsingPUT').and.returnValue(of(mockResponse));
//     //const labelElement = fixture.debugElement.query(By.css('.switch'));
//     //labelElement.triggerEventHandler('click', { item: mockItem, event: new MouseEvent('click') });


//     component.onSelectGeofenceStatus(mockItem, new MouseEvent('click'))
//     tick();
//     fixture.detectChanges();
//     expect(matDialogSpy.open).toHaveBeenCalledWith(PopupComponent, {
//       data: {
//         title: 'Confirm Geofence Updation',
//         description: `Do you want to Deactivate Geofence: ${mockItem.geofenceBaseConfig.geofenceName} ?`,
//         progressTitle: '',
//         showLoading: false,
//         showCompleted: false,
//         showConfirm: true
//       },
//       disableClose: true
//     });

//     // Assertions for the API call and UI updates
//     expect(component.onSelectGeofenceStatus).toHaveBeenCalled();
//     expect(component.updateToggleStatus).toHaveBeenCalledWith(mockItem.geofenceId, component.isActive)
//     expect(spygetAllGeofences).toHaveBeenCalled();
//     expect(matDialogRefSpy.afterClosed).toHaveBeenCalled();
//     expect(spygetAllGeofences).toHaveBeenCalled()
//     expect(intecomspy.showToaster.calls.allArgs()).toEqual([
//       ['Please wait', `Geofence updation is in progress !`, TOASTER_TYPES.LOADING, 20],
//       ['Success', mockResponse.message, TOASTER_TYPES.SUCCESS],
//     ]);
//   }));



//   it('Test for onSelectGeofenceStatus, GeoFence updation activate successfully', fakeAsync(() => {
//     const spyselectedGeofence = {
//       geofenceBaseConfig: 123
//     };
//     const mockResponse: any = {
//       message: 'Geofence activated',
//     };

//     component.selectedGeofence = spyselectedGeofence;
//     fixture.detectChanges();
//     const mockItem = { geofenceId: 1, geofenceBaseConfig: { geofenceName: 'TestGeofence' } };


//     matDialogSpy.open.and.returnValue(matDialogRefSpy);
//     matDialogRefSpy.afterClosed.and.returnValue(of({ data: 'success' }));
//     spyOn(component, 'onSelectGeofenceStatus').and.callThrough();
//     spyOn(component, 'updateToggleStatus').and.callThrough();
//     component.isActive = false;
//     const spygetAllGeofences = spyOn(spyGeofenceConfigControllerService, 'activateGeofenceConfigurationUsingPUT').and.returnValue(of(mockResponse));
//     //const labelElement = fixture.debugElement.query(By.css('.switch'));
//     //labelElement.triggerEventHandler('click', { item: mockItem, event: new MouseEvent('click') });


//     component.onSelectGeofenceStatus(mockItem, new MouseEvent('click'))
//     tick();
//     fixture.detectChanges();
//     expect(matDialogSpy.open).toHaveBeenCalledWith(PopupComponent, {
//       data: {
//         title: 'Confirm Geofence Updation',
//         description: `Do you want to Activate Geofence: ${mockItem.geofenceBaseConfig.geofenceName} ?`,
//         progressTitle: '',
//         showLoading: false,
//         showCompleted: false,
//         showConfirm: true
//       },
//       disableClose: true
//     });

//     // Assertions for the API call and UI updates
//     expect(component.onSelectGeofenceStatus).toHaveBeenCalled();
//     expect(component.updateToggleStatus).toHaveBeenCalledWith(mockItem.geofenceId, component.isActive)
//     expect(spygetAllGeofences).toHaveBeenCalled();
//     expect(matDialogRefSpy.afterClosed).toHaveBeenCalled();
//     expect(component.isActive).toBe(true)
//     expect(spygetAllGeofences).toHaveBeenCalled()
//     expect(intecomspy.showToaster.calls.allArgs()).toEqual([
//       ['Please wait', `Geofence updation is in progress !`, TOASTER_TYPES.LOADING, 20],
//       ['Success', 'Geofence activated', TOASTER_TYPES.SUCCESS],
//     ]);
//   }));



//   it('Test for onGeofenceDelete, GeoFence  deletion successfully', fakeAsync(() => {
//     const spyselectedGeofence = {
//       geofenceBaseConfig: 123
//     };
//     const mockResponse: any = {
//       message: 'GeoFence deleted ',
//     };

//     component.selectedGeofence = spyselectedGeofence;
//     fixture.detectChanges();
//     const mockItem = { geofenceId: 1, geofenceName: 'TestGeofence'  };


//     matDialogSpy.open.and.returnValue(matDialogRefSpy);
//     matDialogRefSpy.afterClosed.and.returnValue(of({ data: 'success' }));
//     spyOn(component, 'onGeofenceDelete').and.callThrough();
//     spyOn(component, 'getAllGeofences').and.callThrough();
//     const spygetAllGeofences = spyOn(spyGeofenceConfigControllerService, 'deleteGeofenceConfigurationUsingDELETE').and.returnValue(of(mockResponse));
//     //const labelElement = fixture.debugElement.query(By.css('.switch'));
//     //labelElement.triggerEventHandler('click', { item: mockItem, event: new MouseEvent('click') });


//     component.onGeofenceDelete(mockItem)
//     tick();
//     fixture.detectChanges();
//     expect(matDialogSpy.open).toHaveBeenCalledWith(PopupComponent, {
//       data: {
//         title: "Confirm Geofence Deletion",
//         description: `Do you want to proceed with deletion of Geofence: ${mockItem.geofenceName} ?`,
//         progressTitle: '',
//         showLoading: false,
//         showCompleted: false,
//         showConfirm: true
//       },
//       disableClose: true
//     });

//     // Assertions for the API call and UI updates
//     expect(component.onGeofenceDelete).toHaveBeenCalled();
//     expect(component.getAllGeofences).toHaveBeenCalled()
//     expect(spygetAllGeofences).toHaveBeenCalled();
//     expect(matDialogRefSpy.afterClosed).toHaveBeenCalled();
//     expect(spygetAllGeofences).toHaveBeenCalled()
//     expect(intecomspy.showToaster.calls.allArgs()).toEqual([
//       ['Please wait', `Geofence deletion in progress !`, TOASTER_TYPES.LOADING, 20],
//       ['Success', 'GeoFence deleted ', TOASTER_TYPES.SUCCESS],
//     ]);
//   }));


//   it('Test for onGeofenceDelete, GeoFence  deletion unsuccessfull, with 403 error', fakeAsync(() => {
//     const spyselectedGeofence = {
//       geofenceBaseConfig: 123
//     };

//     const errorResponse: any = {
//       status: 403,
//       error: {
//         detail: 'Access denied',
//       },
//     };

//     component.selectedGeofence = spyselectedGeofence;
//     fixture.detectChanges();
//     const mockItem = { geofenceId: 1, geofenceName: 'TestGeofence'  };


//     matDialogSpy.open.and.returnValue(matDialogRefSpy);
//     matDialogRefSpy.afterClosed.and.returnValue(of({ data: 'success' }));
//     spyOn(component, 'onGeofenceDelete').and.callThrough();
//     spyOn(component, 'getAllGeofences').and.callThrough();
//     const spygetAllGeofences = spyOn(spyGeofenceConfigControllerService, 'deleteGeofenceConfigurationUsingDELETE').and.returnValue(throwError(errorResponse));
//     //const labelElement = fixture.debugElement.query(By.css('.switch'));
//     //labelElement.triggerEventHandler('click', { item: mockItem, event: new MouseEvent('click') });


//     component.onGeofenceDelete(mockItem)
//     tick();
//     fixture.detectChanges();
//     expect(matDialogSpy.open).toHaveBeenCalledWith(PopupComponent, {
//       data: {
//         title: "Confirm Geofence Deletion",
//         description: `Do you want to proceed with deletion of Geofence: ${mockItem.geofenceName} ?`,
//         progressTitle: '',
//         showLoading: false,
//         showCompleted: false,
//         showConfirm: true
//       },
//       disableClose: true
//     });

//     // Assertions for the API call and UI updates
//     expect(component.onGeofenceDelete).toHaveBeenCalled();
//     expect(component.getAllGeofences).not.toHaveBeenCalled()
//     expect(spygetAllGeofences).toHaveBeenCalled();
//     expect(matDialogRefSpy.afterClosed).toHaveBeenCalled();
//     expect(spygetAllGeofences).toHaveBeenCalled()
//     expect(intecomspy.showToaster.calls.allArgs()).toEqual([
//       ['Please wait', `Geofence deletion in progress !`, TOASTER_TYPES.LOADING, 20],
//       ["Access Denied", "Your current role doesn’t have permission to perform the respective action please contact the administrator", TOASTER_TYPES.ERROR],
//     ]);
//   }));


//   it('Test for onGeofenceDelete, GeoFence  deletion unsuccessfull, with  error', fakeAsync(() => {
//     const spyselectedGeofence = {
//       geofenceBaseConfig: 123
//     };

//     const errorResponse: any = {
//       error: {
//         detail: 'Internal Server  error',
//       },
//     };

//     component.selectedGeofence = spyselectedGeofence;
//     fixture.detectChanges();
//     const mockItem = { geofenceId: 1, geofenceName: 'TestGeofence'  };



//     matDialogSpy.open.and.returnValue(matDialogRefSpy);
//     matDialogRefSpy.afterClosed.and.returnValue(of({ data: 'success' }));
//     spyOn(component, 'onGeofenceDelete').and.callThrough();
//     spyOn(component, 'getAllGeofences').and.callThrough();
//     const spygetAllGeofences = spyOn(spyGeofenceConfigControllerService, 'deleteGeofenceConfigurationUsingDELETE').and.returnValue(throwError(errorResponse));
//     //const labelElement = fixture.debugElement.query(By.css('.switch'));
//     //labelElement.triggerEventHandler('click', { item: mockItem, event: new MouseEvent('click') });


//     component.onGeofenceDelete(mockItem)
//     tick();
//     fixture.detectChanges();
//     expect(matDialogSpy.open).toHaveBeenCalledWith(PopupComponent, {
//       data: {
//         title: "Confirm Geofence Deletion",
//         description: `Do you want to proceed with deletion of Geofence: ${mockItem.geofenceName} ?`,
//         progressTitle: '',
//         showLoading: false,
//         showCompleted: false,
//         showConfirm: true
//       },
//       disableClose: true
//     });

//     // Assertions for the API call and UI updates
//     expect(component.onGeofenceDelete).toHaveBeenCalled();
//     expect(component.getAllGeofences).not.toHaveBeenCalled()
//     expect(spygetAllGeofences).toHaveBeenCalled();
//     expect(matDialogRefSpy.afterClosed).toHaveBeenCalled();
//     expect(spygetAllGeofences).toHaveBeenCalled()
//     expect(intecomspy.showToaster.calls.allArgs()).toEqual([
//       ['Please wait', `Geofence deletion in progress !`, TOASTER_TYPES.LOADING, 20],
//       ['GeoFence Deletion Failed', `GeoFence deletion failed due to "${errorResponse?.error?.detail}"`, TOASTER_TYPES.ERROR],
//     ]);
//   }));


//   it('should call updateSelectedSearchModelForDevice when ngModel changes', fakeAsync(() => {


//     const mockselectedGeofence = {

//       assetType: 'DEVICE'
//     }

//     const mockselectedDeviceList: any = [
//       { serialNo: 'device1' },
//       { serialNo: 'device2' }
//     ]

//     component.selectedDeviceList = mockselectedDeviceList
//     component.selectedGeofence.assetType = mockselectedGeofence.assetType
//     fixture.detectChanges();


//     // Query the input element using nativeElement
//     const inputElements = fixture.debugElement.queryAll(By.css('.search-input'));

//     spyOn(component, 'updateSelectedSearchModelForDevice').and.callThrough();
//     inputElements[1].triggerEventHandler('ngModelChange', 'device1')
//     tick();
//     fixture.detectChanges()

//     // Expect the method to have been called with the updated searchVehicle value
//     expect(component.updateSelectedSearchModelForDevice).toHaveBeenCalledWith('device1');
//     expect(component.selectedDevicesView).toEqual([mockselectedDeviceList[0]])
//   }));



//   it('should call next on searchTextSubject with the given searchText', (done) => {
//     const searchText = 'test search';

//     // Access the private searchTextSubject using TypeScript's index signature
//     const searchTextSubject = component['searchTextSubject'] as Subject<any>;

//     searchTextSubject.pipe(take(1)).subscribe(value => {
//       expect(value).toBe(searchText);
//       done();
//     });

//     component.updateSelectedSearchModelForVehicle(searchText);
//   });


//   it('should call next on searchUsers with the given searchText', (done) => {
//     const searchText = 'test search';

//     // Access the private searchUsers subject using TypeScript's index signature
//     const searchUsers = component['searchUsers'] as Subject<any>;

//     searchUsers.pipe(take(1)).subscribe(value => {
//       expect(value).toBe(searchText);
//       done();
//     });

//     // component.updateSelectedSearchModelForUsers(searchText);
//   })





//   it('Test  for onSelectVehicle, should remove a vehicle if it is already selected', () => {

//     component.activeTab = 'Mapped Vehicles'

//     const mockselectedGeofence = {
//       assetsCount: 5,
//       assetType: 'DEVICES'
//     }
//     component.selectedGeofence = mockselectedGeofence

//     const selectedVehicles = [{ vin: '123' }, { vin: '1234' }];
//     const mockselectedVehicleView = [{ vin: '123' }];
//     component.selectedVehicles = selectedVehicles
//     component.selectedVehicleView = mockselectedVehicleView
//     fixture.detectChanges()


//     spyOn(component, 'onSelectVehicle').and.callThrough()
//     const deviceCardDebugElement = fixture.debugElement.queryAll(By.directive(DeviceCardComponent));
//     deviceCardDebugElement[0].triggerEventHandler('onSelectDevice', null);
//     const afterremoveselectedVehicles = [{ vin: '1234' }];
//     fixture.detectChanges()
//     expect(component.onSelectVehicle).toHaveBeenCalled()
//     expect(component.selectedVehicles).toEqual(afterremoveselectedVehicles)






//   });

//   it('Test  for onSelectDevice, should add a DEVICE if it is not  selected', () => {

//     component.activeTab = 'Map More Devices'

//     const mockselectedGeofence = {
//       assetsCount: 5,
//       assetType: 'DEVICE'
//     }
//     component.selectedGeofence = mockselectedGeofence

//     const selectedDevices = [{ deviceId: '123' }, { deviceId: '1234' }];
//     const mockdevices = [{ deviceId: '456' }, { deviceId: '789' }, { deviceId: '910' }];
//     component.selectedDevices = selectedDevices
//     component.devices = mockdevices
//     fixture.detectChanges()


//     spyOn(component, 'onSelectDevice').and.callThrough()
//     const deviceCardDebugElement = fixture.debugElement.queryAll(By.directive(DeviceCardComponent));
//     deviceCardDebugElement[1].triggerEventHandler('onSelectDevice', null);
//     const afteradddevices = [{ deviceId: '123' }, { deviceId: '1234' }, { deviceId: '789' }];
//     fixture.detectChanges()
//     expect(component.onSelectDevice).toHaveBeenCalled()
//     expect(component.selectedDevices).toEqual(afteradddevices)






//   });


//   it('Test  for onSelectDevice, should remove a DEVICE if it is already selected', () => {

//     component.activeTab = 'Mapped Devices'

//     const mockselectedGeofence = {
//       assetsCount: 5,
//       assetType: 'DEVICE'
//     }
//     component.selectedGeofence = mockselectedGeofence

//     const selectedDevices = [{ deviceId: '123' }, { deviceId: '1234' }];
//     const mockselectedDevicesViewdevices = [{ deviceId: '123' }, { deviceId: '789' }, { deviceId: '910' }];
//     component.selectedDevices = selectedDevices
//     component.selectedDevicesView = mockselectedDevicesViewdevices
//     fixture.detectChanges()


//     spyOn(component, 'onSelectDevice').and.callThrough()
//     const deviceCardDebugElement = fixture.debugElement.queryAll(By.directive(DeviceCardComponent));
//     deviceCardDebugElement[0].triggerEventHandler('onSelectDevice', null);
//     const afterremoveevices = [{ deviceId: '1234' }];
//     fixture.detectChanges()
//     expect(component.onSelectDevice).toHaveBeenCalled()
//     expect(component.selectedDevices).toEqual(afterremoveevices)

//   });




//   it('Test for vehicleAssetUnMapping, GeoFence asset UnMapping  successfully', fakeAsync(() => {
//     const spyselectedGeofence = {
//       geofenceBaseConfig: 123,
//       geofenceId: 12
//     };
//     const mockResponse: any = {
//       message: "GeoFence asset UnMapping successfully !",
//     };
//     const mockselectedVehicles = [{ vin: '123' }, { vin: '1234' }];
//     const mockselectedDevices = [{ vin: '678' }, { vin: '6789' }];
//     const mockselectevehicles = [{ vin: '678', isChecked: true }];

//     component.selectedGeofence = spyselectedGeofence;
//     component.selectedVehicles = mockselectedVehicles
//     component.selectedDevices = mockselectedDevices
//     component.vehicles = mockselectevehicles
//     const mockItem = { geofenceId: 1, geofenceBaseConfig: { geofenceName: 'TestGeofence' } };


//     matDialogSpy.open.and.returnValue(matDialogRefSpy);
//     matDialogRefSpy.afterClosed.and.returnValue(of({ data: 'success' }));
//     spyOn(component, 'vehicleAssetUnMapping').and.callThrough();
//     spyOn(component, 'clearAllSelectedVehicles').and.callThrough();
//     spyOn(component, 'getAllAssetmappings').and.callThrough();
//     spyOn(component, 'onSelectVehicle').and.callThrough();

//     const spygeofenceAssetMappingControllerService = spyOn(geofenceAssetMappingControllerService, 'deleteGeofenceAssetMappingsByGeoIdAndAssetIdListUsingPUT').and.returnValue(of(mockResponse));
//     //const labelElement = fixture.debugElement.query(By.css('.switch'));
//     //labelElement.triggerEventHandler('click', { item: mockItem, event: new MouseEvent('click') });


//     component.vehicleAssetUnMapping()
//     tick();
//     fixture.detectChanges();
//     expect(matDialogSpy.open).toHaveBeenCalledWith(PopupComponent, {
//       data: {
//         title: "Confirm Geofence asset UnMapping",
//         description: 'Do you want to proceed with Geofence asset UnMapping ?',
//         progressTitle: '',
//         showLoading: false,
//         showCompleted: false,
//         showConfirm: true
//       },
//       disableClose: true
//     });

//     // Assertions for the API call and UI updates
//     expect(component.vehicleAssetUnMapping).toHaveBeenCalled();
//     expect(component.clearAllSelectedVehicles).toHaveBeenCalled();
//     expect(component.getAllAssetmappings).toHaveBeenCalled();
//     expect(component.onSelectVehicle).toHaveBeenCalled();
//     expect(spygeofenceAssetMappingControllerService).toHaveBeenCalled();
//     expect(matDialogRefSpy.afterClosed).toHaveBeenCalled();
//     expect(intecomspy.showToaster).toHaveBeenCalledWith('Success', mockResponse.message, TOASTER_TYPES.SUCCESS)


//   }));


//   it('Test for vehicleAssetUnMapping, GeoFence asset UnMapping failed with 403', fakeAsync(() => {
//     const spyselectedGeofence = {
//       geofenceBaseConfig: 123,
//       geofenceId: 12
//     };
//     const errorResponse: any = {
//       status: 403,
//       error: {
//         detail: 'Permission denied',
//       },
//     };
//     const mockselectedVehicles = [{ vin: '123' }, { vin: '1234' }];
//     const mockselectedDevices = [{ vin: '678' }, { vin: '6789' }];
//     const mockselectevehicles = [{ vin: '678', isChecked: true }];

//     component.selectedGeofence = spyselectedGeofence;
//     component.selectedVehicles = mockselectedVehicles
//     component.selectedDevices = mockselectedDevices
//     component.vehicles = mockselectevehicles
//     const mockItem = { geofenceId: 1, geofenceBaseConfig: { geofenceName: 'TestGeofence' } };


//     matDialogSpy.open.and.returnValue(matDialogRefSpy);
//     matDialogRefSpy.afterClosed.and.returnValue(of({ data: 'success' }));
//     spyOn(component, 'vehicleAssetUnMapping').and.callThrough();
//     spyOn(component, 'clearAllSelectedVehicles').and.callThrough();
//     spyOn(component, 'getAllAssetmappings').and.callThrough();
//     spyOn(component, 'onSelectVehicle').and.callThrough();

//     const spygeofenceAssetMappingControllerService = spyOn(geofenceAssetMappingControllerService, 'deleteGeofenceAssetMappingsByGeoIdAndAssetIdListUsingPUT').and.returnValue(throwError(errorResponse));
//     //const labelElement = fixture.debugElement.query(By.css('.switch'));
//     //labelElement.triggerEventHandler('click', { item: mockItem, event: new MouseEvent('click') });


//     component.vehicleAssetUnMapping()
//     tick();
//     fixture.detectChanges();
//     expect(matDialogSpy.open).toHaveBeenCalledWith(PopupComponent, {
//       data: {
//         title: "Confirm Geofence asset UnMapping",
//         description: 'Do you want to proceed with Geofence asset UnMapping ?',
//         progressTitle: '',
//         showLoading: false,
//         showCompleted: false,
//         showConfirm: true
//       },
//       disableClose: true
//     });

//     // Assertions for the API call and UI updates
//     expect(component.vehicleAssetUnMapping).toHaveBeenCalled();
//     expect(component.clearAllSelectedVehicles).not.toHaveBeenCalled();
//     expect(component.getAllAssetmappings).not.toHaveBeenCalled();
//     expect(spygeofenceAssetMappingControllerService).toHaveBeenCalled();
//     expect(matDialogRefSpy.afterClosed).toHaveBeenCalled();
//     expect(intecomspy.showToaster).toHaveBeenCalledWith("Access Denied", 'Your current role doesn’t have permission to perform the respective action please contact the administrator', TOASTER_TYPES.ERROR);

//   }));

//   it('Test for vehicleAssetMapping, GeoFence asset Mapping  successfully', fakeAsync(() => {
//     const spyselectedGeofence = {
//       geofenceBaseConfig: 123,
//       geofenceId: 12
//     };
//     const mockResponse: any = {
//       msg: "GeoFence asset Mapping successfully !",
//     };
//     const mockselectedVehicles = [{ vin: '123' }, { vin: '1234' }];
//     const mockselectedDevices = [{ vin: '678' }, { vin: '6789' }];
//     const mockselectevehicles = [{ vin: '678', isChecked: true }];

//     component.selectedGeofence = spyselectedGeofence;
//     component.selectedVehicles = mockselectedVehicles
//     component.selectedDevices = mockselectedDevices
//     component.vehicles = mockselectevehicles
//     const mockItem = { geofenceId: 1, geofenceBaseConfig: { geofenceName: 'TestGeofence' } };


//     matDialogSpy.open.and.returnValue(matDialogRefSpy);
//     matDialogRefSpy.afterClosed.and.returnValue(of({ data: 'success' }));
//     spyOn(component, 'vehicleAssetMapping').and.callThrough();
//     spyOn(component, 'clearAllSelectedVehicles').and.callThrough();
//     spyOn(component, 'getAllAssetmappings').and.callThrough();
//     spyOn(component, 'onSelectVehicle').and.callThrough();

//     const spygeofenceAssetMappingControllerService = spyOn(geofenceAssetMappingControllerService, 'createGeofenceAssetMappingUsingPOST').and.returnValue(of(mockResponse));
//     //const labelElement = fixture.debugElement.query(By.css('.switch'));
//     //labelElement.triggerEventHandler('click', { item: mockItem, event: new MouseEvent('click') });


//     component.vehicleAssetMapping()
//     tick();
//     fixture.detectChanges();
//     expect(matDialogSpy.open).toHaveBeenCalledWith(PopupComponent, {
//       data: {
//         title: "Confirm Geofence asset Mapping",
//         description: 'Do you want to proceed with Geofence asset Mapping ?',
//         progressTitle: '',
//         showLoading: false,
//         showCompleted: false,
//         showConfirm: true
//       },
//       disableClose: true
//     });

//     // Assertions for the API call and UI updates
//     expect(component.vehicleAssetMapping).toHaveBeenCalled();
//     tick(2000)
//     expect(component.clearAllSelectedVehicles).toHaveBeenCalled();
//     expect(component.onSelectVehicle).toHaveBeenCalled();
//     expect(spygeofenceAssetMappingControllerService).toHaveBeenCalled();
//     expect(matDialogRefSpy.afterClosed).toHaveBeenCalled();
//     expect(intecomspy.showToaster).toHaveBeenCalledWith('Success', mockResponse.msg, TOASTER_TYPES.SUCCESS)
   


//   }));

//   it('Test for vehicleAssetMapping, GeoFence asset Mapping   failed with 403', fakeAsync(() => {
//     const spyselectedGeofence = {
//       geofenceBaseConfig: 123,
//       geofenceId: 12
//     };
//     const errorResponse: any = {
//       status: 403,
//       error: {
//         detail: 'Permission denied',
//       },
//     };
//     const mockselectedVehicles = [{ vin: '123' }, { vin: '1234' }];
//     const mockselectedDevices = [{ vin: '678' }, { vin: '6789' }];
//     const mockselectevehicles = [{ vin: '678', isChecked: true }];

//     component.selectedGeofence = spyselectedGeofence;
//     component.selectedVehicles = mockselectedVehicles
//     component.selectedDevices = mockselectedDevices
//     component.vehicles = mockselectevehicles
//     const mockItem = { geofenceId: 1, geofenceBaseConfig: { geofenceName: 'TestGeofence' } };


//     matDialogSpy.open.and.returnValue(matDialogRefSpy);
//     matDialogRefSpy.afterClosed.and.returnValue(of({ data: 'success' }));
//     spyOn(component, 'vehicleAssetMapping').and.callThrough();
//     spyOn(component, 'clearAllSelectedVehicles').and.callThrough();
//     spyOn(component, 'getAllAssetmappings').and.callThrough();
//     spyOn(component, 'onSelectVehicle').and.callThrough();

//     const spygeofenceAssetMappingControllerService = spyOn(geofenceAssetMappingControllerService, 'createGeofenceAssetMappingUsingPOST').and.returnValue(throwError(errorResponse));
//     //const labelElement = fixture.debugElement.query(By.css('.switch'));
//     //labelElement.triggerEventHandler('click', { item: mockItem, event: new MouseEvent('click') });


//     component.vehicleAssetMapping()
//     tick();
//     fixture.detectChanges();
//     expect(matDialogSpy.open).toHaveBeenCalledWith(PopupComponent, {
//       data: {
//         title: "Confirm Geofence asset Mapping",
//         description: 'Do you want to proceed with Geofence asset Mapping ?',
//         progressTitle: '',
//         showLoading: false,
//         showCompleted: false,
//         showConfirm: true
//       },
//       disableClose: true
//     });

//     // Assertions for the API call and UI updates
//     expect(component.vehicleAssetMapping).toHaveBeenCalled();
//     expect(component.clearAllSelectedVehicles).not.toHaveBeenCalled();
//     expect(component.getAllAssetmappings).not.toHaveBeenCalled();
//     expect(spygeofenceAssetMappingControllerService).toHaveBeenCalled();
//     expect(matDialogRefSpy.afterClosed).toHaveBeenCalled();
//     expect(intecomspy.showToaster).toHaveBeenCalledWith("Access Denied", 'Your current role doesn’t have permission to perform the respective action please contact the administrator', TOASTER_TYPES.ERROR);
//   }));


//   it('Test for addUser,  Geofence User Mapping  successfully', fakeAsync(() => {
//     const spyselectedGeofence = {
//       geofenceBaseConfig: 123,
//       geofenceId: 12
//     };


//     const mockselectedUser = {
//       userId: 123,
//     };

//     const mockResponse: any = {
//       msg: "User are mapped to respective geofence",
//     };
//     const mockselectedVehicles = [{ vin: '123' }, { vin: '1234' }];
//     const mockselectedDevices = [{ vin: '678' }, { vin: '6789' }];

//     component.selectedGeofence = spyselectedGeofence;
//     component.selectedVehicles = mockselectedVehicles
//     component.selectedDevices = mockselectedDevices
//     component.selectedUser = mockselectedUser
//     const mockItem = { geofenceId: 1, geofenceBaseConfig: { geofenceName: 'TestGeofence' } };


//     matDialogSpy.open.and.returnValue(matDialogRefSpy);
//     matDialogRefSpy.afterClosed.and.returnValue(of({ data: 'success' }));
//     spyOn(component, 'addUser').and.callThrough();
//     spyOn(component, 'onRowsChange').and.callThrough();

//     const spygeofenceUserMappingControllerService = spyOn(geofenceUserMappingControllerService, 'createGeofenceUserMappingUsingPOST').and.returnValue(of(mockResponse));
//     //const labelElement = fixture.debugElement.query(By.css('.switch'));
//     //labelElement.triggerEventHandler('click', { item: mockItem, event: new MouseEvent('click') });


//     // component.addUser()
//     tick();
//     fixture.detectChanges();
//     expect(matDialogSpy.open).toHaveBeenCalledWith(PopupComponent, {
//       data: {
//         title: "Confirm Geofence User Mapping",
//         description: 'Do you want to proceed with Geofence User Mapping ?',
//         progressTitle: '',
//         showLoading: false,
//         showCompleted: false,
//         showConfirm: true
//       },
//       disableClose: true
//     });

//     // Assertions for the API call and UI updates
//     expect(component.addUser).toHaveBeenCalled();
//     expect(component.onRowsChange).toHaveBeenCalled();
//     expect(spygeofenceUserMappingControllerService).toHaveBeenCalled();
//     expect(matDialogRefSpy.afterClosed).toHaveBeenCalled();
//     expect(intecomspy.showToaster).toHaveBeenCalledWith('Success', mockResponse.msg, TOASTER_TYPES.SUCCESS)

//   }));


//   it('Test for addUser,  Geofence User Mapping  failed with 403', fakeAsync(() => {
//     const spyselectedGeofence = {
//       geofenceBaseConfig: 123,
//       geofenceId: 12
//     };


//     const mockselectedUser = {
//       userId: 123,
//     };

//     const errorResponse: any = {
//       status: 403,
//       error: {
//         detail: 'Permission denied',
//       },
//     };
//     const mockselectedVehicles = [{ vin: '123' }, { vin: '1234' }];
//     const mockselectedDevices = [{ vin: '678' }, { vin: '6789' }];

//     component.selectedGeofence = spyselectedGeofence;
//     component.selectedVehicles = mockselectedVehicles
//     component.selectedDevices = mockselectedDevices
//     component.selectedUser = mockselectedUser
//     const mockItem = { geofenceId: 1, geofenceBaseConfig: { geofenceName: 'TestGeofence' } };


//     matDialogSpy.open.and.returnValue(matDialogRefSpy);
//     matDialogRefSpy.afterClosed.and.returnValue(of({ data: 'success' }));
//     spyOn(component, 'addUser').and.callThrough();
//     spyOn(component, 'onRowsChange').and.callThrough();

//     const spygeofenceUserMappingControllerService = spyOn(geofenceUserMappingControllerService, 'createGeofenceUserMappingUsingPOST').and.returnValue(throwError(errorResponse));
//     //const labelElement = fixture.debugElement.query(By.css('.switch'));
//     //labelElement.triggerEventHandler('click', { item: mockItem, event: new MouseEvent('click') });


//     // component.addUser()
//     tick();
//     fixture.detectChanges();
//     expect(matDialogSpy.open).toHaveBeenCalledWith(PopupComponent, {
//       data: {
//         title: "Confirm Geofence User Mapping",
//         description: 'Do you want to proceed with Geofence User Mapping ?',
//         progressTitle: '',
//         showLoading: false,
//         showCompleted: false,
//         showConfirm: true
//       },
//       disableClose: true
//     });

//     // Assertions for the API call and UI updates
//     expect(component.addUser).toHaveBeenCalled();
//     expect(component.onRowsChange).not.toHaveBeenCalled();
//     expect(spygeofenceUserMappingControllerService).toHaveBeenCalled();
//     expect(matDialogRefSpy.afterClosed).toHaveBeenCalled();
//     expect(intecomspy.showToaster).toHaveBeenCalledWith("Access Denied", 'Your current role doesn’t have permission to perform the respective action please contact the administrator', TOASTER_TYPES.ERROR);

//   }));

//   it('Test for setAllGeofences with success', () => {
//     const mockResponse: any = [{ "geofenceShapeJson": { 'properties': { "subType": 'Circle' } } }];

//     const spyGeofenceConfigService = spyOn(spyGeofenceConfigControllerService, 'getAllNonDeletedGeofenceConfigurationUsingGET').and.returnValue(of(mockResponse));
//     spyOn(component, 'setAllGeofences').and.callThrough()
//     spyOn(component, 'onClickMarkerss').and.callThrough()
//     component.setAllGeofences();
//     fixture.detectChanges()
//     expect(component.setAllGeofences).toHaveBeenCalled();

//     expect(spyGeofenceConfigService).toHaveBeenCalled()

//   });


 

//   it('should handle searchTextSubject correctly', fakeAsync(() => {
//     const searchText = 'test-search';
//     // const getAllAssetunmappingSpy = spyOn(component, 'getAllAssetunmapping');
//     const getAllAssetmappingsSpy = spyOn(component, 'getAllAssetmappings');
//     const getAllViolationReportsSummarySpy = spyOn(component, 'getAllViolationReportsSummary');

//     // component.activeTab = component.mapMoreVehicle;
//     // component.activeSlide = component.geofencedetails;

//     // Using a public method to trigger the private searchTextSubject.next()
//     component.updateSelectedSearchModelForVehicle(searchText);

//     tick(700); // Simulate debounce time

//     // expect(component.curretPageVehicle).toBe(1);
//     // expect(component.searchText).toEqual({ searchString: searchText });
//     // expect(component.selectedPageVehicle).toBe(0);
//     // expect(getAllAssetunmappingSpy).toHaveBeenCalled();
//   }));

//   it('should handle searchTextSubject correctly with empty searchtext', fakeAsync(() => {
//     const searchText = '';
//     // const getAllAssetunmappingSpy = spyOn(component, 'getAllAssetunmapping');
//     const getAllAssetmappingsSpy = spyOn(component, 'getAllAssetmappings');
//     const getAllViolationReportsSummarySpy = spyOn(component, 'getAllViolationReportsSummary');

//     // component.activeTab = component.mapMoreVehicle;
//     // component.activeSlide = component.geofencedetails;

//     // Using a public method to trigger the private searchTextSubject.next()
//     component.updateSelectedSearchModelForVehicle(searchText);

//     tick(700); // Simulate debounce time
//     fixture.detectChanges()

//     // expect(component.curretPageVehicle).toBe(1);
//     // expect(component.searchText).toEqual({  });
//     // expect(component.selectedPageVehicle).toBe(0);
//     // expect(getAllAssetunmappingSpy).toHaveBeenCalled();
//   }));


//   it('should handle searchTextSubject correctly with mappedVehicle', fakeAsync(() => {
//     const searchText = 'test-search';
//     // const getAllAssetunmappingSpy = spyOn(component, 'getAllAssetunmapping');
//     const getAllAssetmappingsSpy = spyOn(component, 'getAllAssetmappings');
//     const getAllViolationReportsSummarySpy = spyOn(component, 'getAllViolationReportsSummary');

//     // component.activeTab = component.mappedVehicle;
//     // component.activeSlide = component.geofencedetails;

//     // Using a public method to trigger the private searchTextSubject.next()
//     component.updateSelectedSearchModelForVehicle(searchText);

//     tick(700); // Simulate debounce time

//     // expect(component.curretPageVehicle).toBe(1);
//     // expect(component.searchText).toEqual({ searchString: searchText });
//     // expect(component.selectedPageVehicle).toBe(0);
//     expect(getAllAssetmappingsSpy).toHaveBeenCalled();
//   }));


//   it('should handle searchTextSubject correctly with empty searchtext and mappedVehicle', fakeAsync(() => {
//     const searchText = '';
//     // const getAllAssetunmappingSpy = spyOn(component, 'getAllAssetunmapping');
//     const getAllAssetmappingsSpy = spyOn(component, 'getAllAssetmappings');
//     const getAllViolationReportsSummarySpy = spyOn(component, 'getAllViolationReportsSummary');

//     // component.activeTab = component.mappedVehicle;
//     // component.activeSlide = component.geofencedetails;
// // 
//     // Using a public method to trigger the private searchTextSubject.next()
//     component.updateSelectedSearchModelForVehicle(searchText);

//     tick(700); // Simulate debounce time
//     fixture.detectChanges()

//     // expect(component.curretPageVehicle).toBe(1);
//     // expect(component.searchText).toEqual({  });
//     // expect(component.selectedPageVehicle).toBe(0);
//     expect(getAllAssetmappingsSpy).toHaveBeenCalled();
//   }));


//   it('should handle searchTextSubject correctly with violationReport', fakeAsync(() => {
//     const searchText = 'test-search';
//     const getAllViolationReportsSummarySpy = spyOn(component, 'getAllViolationReportsSummary');
   
    

//     // component.activeSlide = component.violationReport;

//     // Using a public method to trigger the private searchTextSubject.next()
//     component.updateCommandList(searchText);

//     tick(700); // Simulate debounce time

//     // expect(component.currentPageviolationReport).toBe(1);
//     // expect(component.searchText).toEqual({ searchString: searchText });
//     // expect(component.selectedpage).toBe(0);
//     expect(getAllViolationReportsSummarySpy).toHaveBeenCalled();
//   }));


//   it('should handle searchTextSubject correctly with empty searchText and violationReport', fakeAsync(() => {
//     const searchText = '';
//     const getAllViolationReportsSummarySpy = spyOn(component, 'getAllViolationReportsSummary');
   
    

//     // component.activeSlide = component.violationReport;

//     // Using a public method to trigger the private searchTextSubject.next()
//     component.updateCommandList(searchText);

//     tick(700); // Simulate debounce time

//     // expect(component.currentPageviolationReport).toBe(1);
//     // expect(component.searchText).toEqual({  });
//     // expect(component.selectedpage).toBe(0);
//     expect(getAllViolationReportsSummarySpy).toHaveBeenCalled();
//   }));


//   it('should handle searchUsers correctly', fakeAsync(() => {
//     const searchText = 'test-search-user';
//     // const getAllUnmappedGeofenceUsersSpy = spyOn(component, 'getAllUnmappedGeofenceUsers');
//     const getAllGeofenceUsersSpy = spyOn(component, 'getAllGeofenceUsers');

//     // component.activeUserTab = component.mapMoreUser;
//     component.selectedGeofence = { geofenceId: 'test-geofence-id' };

//     // Using a public method to trigger the private searchUsers.next()
//     // component.updateSelectedSearchModelForUsers(searchText);

//     tick(700); // Simulate debounce time

//     // expect(component.currentPageUser).toBe(1);
//     // expect(component.searchtextUsers).toEqual({ searchString: searchText });
//     // expect(component.selectedPageUser).toBe(0);
//     // expect(getAllUnmappedGeofenceUsersSpy).toHaveBeenCalledWith('test-geofence-id');
//   }));

//   it('should handle searchUsers correctly with empty search string', fakeAsync(() => {
//     const searchText = '';
//     // const getAllUnmappedGeofenceUsersSpy = spyOn(component, 'getAllUnmappedGeofenceUsers');
//     const getAllGeofenceUsersSpy = spyOn(component, 'getAllGeofenceUsers');

//     // component.activeUserTab = component.mapMoreUser;
//     component.selectedGeofence = { geofenceId: 'test-geofence-id' };

//     // Using a public method to trigger the private searchUsers.next()
//     // component.updateSelectedSearchModelForUsers(searchText);

//     tick(700); // Simulate debounce time

//     // expect(component.currentPageUser).toBe(1);
//     // expect(component.searchtextUsers).toEqual({ });
//     // expect(component.selectedPageUser).toBe(0);
//     // expect(getAllUnmappedGeofenceUsersSpy).toHaveBeenCalledWith('test-geofence-id');
//   }));


//   it('should handle searchUsers correctly with mappedUser', fakeAsync(() => {
//     const searchText = 'test-search-user';
//     // const getAllUnmappedGeofenceUsersSpy = spyOn(component, 'getAllUnmappedGeofenceUsers');
//     const getAllGeofenceUsersSpy = spyOn(component, 'getAllGeofenceUsers');

//     // component.activeUserTab = component.mappedUser;
//     component.selectedGeofence = { geofenceId: 'test-geofence-id' };

//     // Using a public method to trigger the private searchUsers.next()
//     // component.updateSelectedSearchModelForUsers(searchText);

//     tick(700); // Simulate debounce time

//     // expect(component.currentPageUser).toBe(1);
//     // expect(component.searchtextUsers).toEqual({ searchString: searchText });
//     // expect(component.selectedPageUser).toBe(0);
//     expect(getAllGeofenceUsersSpy).toHaveBeenCalledWith('test-geofence-id');
//   }));


//   it('should handle searchUsers correctly with empty search string and mappeduser', fakeAsync(() => {
//     const searchText = '';
//     // const getAllUnmappedGeofenceUsersSpy = spyOn(component, 'getAllUnmappedGeofenceUsers');
//     const getAllGeofenceUsersSpy = spyOn(component, 'getAllGeofenceUsers');

//     // component.activeUserTab = component.mappedUser;
//     component.selectedGeofence = { geofenceId: 'test-geofence-id' };

//     // Using a public method to trigger the private searchUsers.next()
//     // component.updateSelectedSearchModelForUsers(searchText);

//     tick(700); // Simulate debounce time

//     // expect(component.currentPageUser).toBe(1);
//     // expect(component.searchtextUsers).toEqual({ });
//     // expect(component.selectedPageUser).toBe(0);
//     expect(getAllGeofenceUsersSpy).toHaveBeenCalledWith('test-geofence-id');
//   }));




//   it('should sort selectedDevicesView in descending order when event.key is "Sort by Descending"', () => {
//     const event = { key: 'Sort by Descending', value: 'someValue' };
//     const mockSelectedDevicesView = [{ someValue: 3 }, { someValue: 1 }, { someValue: 2 }];
//     component.selectedDevicesView = mockSelectedDevicesView;

//     component.afterSortTypeSelected(event);

//     expect(component.selectedDevicesView).toEqual([{ someValue: 3 }, { someValue: 2 }, { someValue: 1 }]);
//   });

//   it('should sort selectedDevicesView in ascending order when event.value is "operationalStatus", "faultStatus", or "title"', () => {
//     const event = { key: 'Some Key', value: 'title' };
//     const mockSelectedDevicesView = [{ title: 'C' }, { title: 'A' }, { title: 'B' }];
//     component.selectedDevicesView = mockSelectedDevicesView;

//     component.afterSortTypeSelected(event);

//     expect(component.selectedDevicesView).toEqual([{ title: 'A' }, { title: 'B' }, { title: 'C' }]);
//   });

//   it('should sort selectedDevicesView based on hierarchy[event.value] when event.value is neither "Sort by Descending", "operationalStatus", "faultStatus", nor "title"', () => {
//     const event = { key: 'Some Key', value: 'someHierarchyValue' };
//     const mockSelectedDevicesView = [{ hierarchy: { someHierarchyValue: 3 } }, { hierarchy: { someHierarchyValue: 1 } }, { hierarchy: { someHierarchyValue: 2 } }];
//     component.selectedDevicesView = mockSelectedDevicesView;

//     component.afterSortTypeSelected(event);

//     expect(component.selectedDevicesView).toEqual([{ hierarchy: { someHierarchyValue: 1 } }, { hierarchy: { someHierarchyValue: 2 } }, { hierarchy: { someHierarchyValue: 3 } }]);
//   });


//   it('should sort selectedVehicleView when activeTab is mappedVehicle', () => {
//     // component.activeTab = component.mappedVehicle;
//     const event = { key: 'Sort by Descending', value: 'someValue' };
//     const mockSelectedVehicleView = [{ someValue: 3 }, { someValue: 1 }, { someValue: 2 }];
//     component.selectedVehicleView = mockSelectedVehicleView;

//     component.afterVehicleSortTypeSelected(event);

//     expect(component.selectedVehicleView).toEqual([{ someValue: 3 }, { someValue: 2 }, { someValue: 1 }]);
//   });

//   it('should sort vehicles when activeTab is not mappedVehicle', () => {
//     component.activeTab = 'someOtherTab';
//     const event = { key: 'Sort by Descending', value: 'someValue' };
//     const mockVehicles = [{ someValue: 3 }, { someValue: 1 }, { someValue: 2 }];
//     component.vehicles = mockVehicles;

//     component.afterVehicleSortTypeSelected(event);

//     expect(component.vehicles).toEqual([{ someValue: 3 }, { someValue: 2 }, { someValue: 1 }]);
//   });

  
//   it('should sort based on chassisNo when event.value is chassisNo and not mappedVehicle', () => {
//     component.activeTab = 'someOtherTab';
//     const event = { key: 'Some Key', value: 'chassisNo' };
//     const mockVehicles = [{ someValue: 3 }, { someValue: 1 }, { someValue: 2 }];
//     component.vehicles = mockVehicles;

//     component.afterVehicleSortTypeSelected(event);

//     expect(component.vehicles).toEqual([{ someValue: 2 }, { someValue: 1 }, { someValue: 3 }]);
//   });

//   it('should sort based on chassisNo when event.value is chassisNo', () => {
//     // component.activeTab = component.mappedVehicle;
//     const event = { key: 'Some Key', value: 'chassisNo' };
//     const mockSelectedVehicleView = [{ chassisNo: 'C' }, { chassisNo: 'A' }, { chassisNo: 'B' }];
//     component.selectedVehicleView = mockSelectedVehicleView;

//     component.afterVehicleSortTypeSelected(event);

//     expect(component.selectedVehicleView).toEqual([{ chassisNo: 'A' }, { chassisNo: 'B' }, { chassisNo: 'C' }]);
//   });


//   it('should sort geofenceUsers when activeUserTab is "Mapped Users"', () => {
//     // component.activeUserTab = 'Mapped Users';
//     const event = { key: 'Sort by Descending', value: 'someValue' };
//     const mockGeofenceUsers = [{ someValue: 3 }, { someValue: 1 }, { someValue: 2 }];
//     component.geofenceUsers = mockGeofenceUsers;

//     // component.afterUserSortTypeSelected(event);

//     expect(component.geofenceUsers).toEqual([{ someValue: 3 }, { someValue: 2 }, { someValue: 1 }]);
//   });

//   it('should sort usersList when activeUserTab is not "Mapped Users"', () => {
//     // component.activeUserTab = 'Some Other Tab';
//     const event = { key: 'Sort by Descending', value: 'someValue' };
//     const mockUsersList = [{ someValue: 3 }, { someValue: 1 }, { someValue: 2 }];
//     component.usersList = mockUsersList;

//     // component.afterUserSortTypeSelected(event);

//     expect(component.usersList).toEqual([{ someValue: 3 }, { someValue: 2 }, { someValue: 1 }]);
//   });

//   it('should sort based on username when event.value is "username and not mapped users"', () => {
//     // component.activeUserTab = 'Some Other Tab';
//     const event = { key: 'Some Key', value: 'username' };
//     const mockUsersList = [{ someValue: 3 }, { someValue: 1 }, { someValue: 2 }];
//     component.usersList = mockUsersList;

//     // component.afterUserSortTypeSelected(event);

//     expect(component.usersList).toEqual([{ someValue: 2 }, { someValue: 1 }, { someValue: 3 }]);
//   });
  

//   it('should sort based on username when event.value is "username"', () => {
//     // component.activeUserTab = 'Mapped Users';
//     const event = { key: 'Some Key', value: 'username' };
//     const mockGeofenceUsers = [{ username: 'C' }, { username: 'A' }, { username: 'B' }];
//     component.geofenceUsers = mockGeofenceUsers;

//     // component.afterUserSortTypeSelected(event);

//     expect(component.geofenceUsers).toEqual([{ username: 'A' }, { username: 'B' }, { username: 'C' }]);
//   });


//   it('should set geofence details correctly', () => {
//     // Mocking the response
//     const resp = {
//       content: [
//         { geofenceId: 1, name: 'Geofence 1' },
//         { geofenceId: 2, name: 'Geofence 2' }
//       ],
//       totalPages: 1
//     };

//     // Calling the method with the mock response
//     component.setGeofenceDetails(resp);

//     // Expectations
//     expect(component.geoFenceList).toEqual(resp.content);
//     expect(component.listOptions.list).toEqual(resp.content);
//     // expect(component.listOptions.totalpages).toEqual(resp.totalPages);
//     // expect(component.listOptions.currentpages).toEqual(component.CURR_PAGE);
//     // expect(component.selectedGeofenceData).toEqual(resp.content[0]);
//     expect(component.selectedGeofence).toEqual(resp.content[0]);
//     expect(intecomspy.setPersist).toHaveBeenCalledWith('selectedGeofence', resp.content[0]?.geofenceId);
//     // Add more expectations if needed
//   });


//   it('should set properties correctly when tab is "geofencedetails"', () => {
    
//     const tab = 'geofencedetails';

   
//   const mockgetAllAssetmappings =  spyOn(component, 'getAllAssetmappings').and.callThrough()
//     spyOn(component, 'loadVehicleLocationMap');

   
//     component.afterTabSelected(tab);
//     fixture.detectChanges()

   
//     expect(component.activeSlide).toEqual(tab);
//     expect(component.searchResult).toEqual('');
//     // expect(component.searchText).toEqual({});
//     expect(component.searchVehicle).toEqual('');
//     // expect(component.controllerLoaded).toBeFalsy();

    
//   });

//   it('should set properties correctly when tab is not "geofencedetails"', () => {
  
//     const tab = 'otherTab';

 
//     spyOn(component, 'getAllViolationReportsSummary');

 
//     component.afterTabSelected(tab);


//     expect(component.activeSlide).toEqual(tab);
//     expect(component.searchResult).toEqual('');
//     // expect(component.searchText).toEqual({});
//     expect(component.searchVehicle).toEqual('');
//     // expect(component.currentPageviolationReport).toEqual(1);
//     // expect(component.selectedpage).toEqual(0);
//     expect(component.getAllViolationReportsSummary).toHaveBeenCalled();
//   });


//   it('should set activeScheduleSlide correctly and hide calendar if tab is not "Add New Schedule"', () => {
   
//     const tab = 'otherTab';

//     spyOn(component, 'hideCalender');

   
//     component.afterScheduleTabSelected(tab);


//     expect(component.activeScheduleSlide).toEqual(tab);
//     expect(component.hideCalender).toHaveBeenCalled();
//   });

//   it('should set activeScheduleSlide correctly and not hide calendar if tab is "Add New Schedule"', () => {
  
//     const tab = 'Add New Schedule';

   
//     spyOn(component, 'hideCalender');


//     component.afterScheduleTabSelected(tab);


//     expect(component.activeScheduleSlide).toEqual(tab);
//     expect(component.hideCalender).not.toHaveBeenCalled();
//   });

// });



