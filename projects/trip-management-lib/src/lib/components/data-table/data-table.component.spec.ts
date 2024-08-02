import { ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';
import { TblScheduleControllerService, GeofenceUserMappingControllerService } from 'api-lib';
import { DataTableComponent } from './data-table.component';
import { RouterTestingModule } from '@angular/router/testing';
import { BrowserModule, By } from '@angular/platform-browser';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { MatMenuModule } from '@angular/material/menu';
import { MAT_DIALOG_DATA, MatDialog, MatDialogRef } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { of, throwError } from 'rxjs';
import { EEXIST, EPERM } from 'constants';
import { IntercomService, PopupComponent, TOASTER_TYPES } from 'common-lib';
import { EventEmitter } from '@angular/core';

import { TranslateService, TranslateModule, TranslateLoader } from '@ngx-translate/core';
import { TranslateHttpLoader } from '@ngx-translate/http-loader';
import { HttpClient } from '@angular/common/http';

// Create a mock loader for the TranslateService
export function HttpLoaderFactory(http: HttpClient): TranslateHttpLoader {
  return new TranslateHttpLoader(http);
}

describe('DataTableComponent', () => {
  let component: DataTableComponent;
  let fixture: ComponentFixture<DataTableComponent>;
  let router: Router;
  let spyGeofenceUserMappingControllerService: GeofenceUserMappingControllerService
  let dialogSpy: jasmine.SpyObj<MatDialog>;
  let spytblScheduleControllerService: TblScheduleControllerService
  beforeEach(async () => {
    dialogSpy = jasmine.createSpyObj('MatDialog', ['open']);
    await TestBed.configureTestingModule({
      declarations: [DataTableComponent],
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
      providers: [TblScheduleControllerService, GeofenceUserMappingControllerService, IntercomService,
        { provide: MatDialogRef, useValue: {} },
        { provide: MatDialog, useValue: dialogSpy },
        { provide: MAT_DIALOG_DATA, useValue: {} },
        TranslateService
      ]
    })
      .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(DataTableComponent);
    component = fixture.componentInstance;
    dialogSpy = TestBed.inject(MatDialog) as jasmine.SpyObj<MatDialog>;
    spyGeofenceUserMappingControllerService = TestBed.inject(GeofenceUserMappingControllerService)
    spytblScheduleControllerService = TestBed.inject(TblScheduleControllerService)
    router = TestBed.inject(Router);
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should navigate to the correct route when onEditSchedule is clicked', () => {
    const scheduleId = '1'; // Set a sample scheduleId for testing
    const spyNavigateByUrl = spyOn(router, 'navigateByUrl').and.stub();
    component.onEditSchedule(scheduleId)
    fixture.detectChanges()

    // Expect that the navigateByUrl method is called with the correct route
    expect(spyNavigateByUrl).toHaveBeenCalledWith(`/screens/trip-mgmt/edit-schedule/${scheduleId}`);
  });

//   it('Test  for getAllGeofenceUsers', () => {

//     const mockselectedGeofence = {
//       geofenceId: 123
//     }

//     const mocksession: any = {
// content:[
//       {geofenceuser: 'group'}]
//     }
//     const getAllGeofenceUsersSpy = spyOn(component, 'getAllGeofenceUsers').and.callThrough();

//     component.selectedGeofence = mockselectedGeofence
//     const trackvehicle = spyOn(spyGeofenceUserMappingControllerService, 'getListGeofenceUsersMappingByGeofenceIdUsingGET').and.returnValue(of(mocksession))
//     component.getAllGeofenceUsers()
//     fixture.detectChanges()
//     expect(getAllGeofenceUsersSpy).toHaveBeenCalled()
//     expect(component.allUsers).toEqual(mocksession.content)

//   });

  // it('should handle successful UnMapping the user ', () => {

  //   const IntercomService: any = component['intercom']
  //   spyOn(IntercomService, 'showToaster');
  //   const mockEvent = {
  //     username: 'testUsername',
  //     geofenceId: 'testGeofenceId',
  //     userId: 'testUserId',
  //   };

  //   const mockDialogRef = {
  //     afterClosed: () => {
  //       return { subscribe: (callback: (data: any) => void) => callback({ data: 'success' }) };
  //     },
  //   };

  //   const res: any = {
  //     message: 'Deletion successful',
  //   };

  //   dialogSpy.open.and.returnValue(mockDialogRef as any);

  //   const deleteGeofenceUserMappingSpy = spyOn(spyGeofenceUserMappingControllerService, 'deleteGeofenceUserMappingByUserIdUsingDELETE').and.returnValue(of(res));

  //   // Ensure that rowsChange is an EventEmitter
  //   expect(component.rowsChange instanceof EventEmitter).toBeTruthy();

  //   // Spy on emit method of the EventEmitter
  //   const emitSpy = spyOn(component.rowsChange, 'emit');

  //   component.deleteUser(mockEvent);
  //   fixture.detectChanges();

  //   expect(dialogSpy.open).toHaveBeenCalled();
  //   expect(deleteGeofenceUserMappingSpy).toHaveBeenCalledWith(mockEvent.geofenceId, mockEvent.userId);
  //   expect(IntercomService.showToaster).toHaveBeenCalledWith('Success', 'Deletion successful', TOASTER_TYPES.SUCCESS);
  //   expect(emitSpy).toHaveBeenCalled();
  // });

  // it('Test  for  unsuccessful  UnMapping the user with 403 Status', () => {

  //   const IntercomService: any = component['intercom']
  //   spyOn(IntercomService, 'showToaster');
  //   const mockEvent = {
  //     username: 'testUsername',
  //     geofenceId: 'testGeofenceId',
  //     userId: 'testUserId',
  //   };

  //   const mockDialogRef = {
  //     afterClosed: () => {
  //       return { subscribe: (callback: (data: any) => void) => callback({ data: 'success' }) };
  //     },
  //   };

  //   const errorResponse: any = {
  //     status: 403,
  //     error: {
  //       detail: 'Permission denied',
  //     },
  //   };

  //   dialogSpy.open.and.returnValue(mockDialogRef as any);

  //   const deleteGeofenceUserMappingSpy = spyOn(spyGeofenceUserMappingControllerService, 'deleteGeofenceUserMappingByUserIdUsingDELETE')
  //     .and.returnValue(throwError(errorResponse));

  //   // Ensure that rowsChange is an EventEmitter
  //   expect(component.rowsChange instanceof EventEmitter).toBeTruthy();


  //   component.deleteUser(mockEvent);
  //   fixture.detectChanges();

  //   expect(dialogSpy.open).toHaveBeenCalled();
  //   expect(deleteGeofenceUserMappingSpy).toHaveBeenCalledWith(mockEvent.geofenceId, mockEvent.userId);
  //   expect(IntercomService.showToaster).toHaveBeenCalledWith('Access Denied', 'Your current role doesn’t have permission to perform the respective action please contact the administrator', 'ERROR');
  // });

  // it('Test  for  unsuccessful  UnMapping the user with error', () => {

  //   const IntercomService: any = component['intercom']
  //   spyOn(IntercomService, 'showToaster');
  //   const mockEvent = {
  //     username: 'testUsername',
  //     geofenceId: 'testGeofenceId',
  //     userId: 'testUserId',
  //   };

  //   const mockDialogRef = {
  //     afterClosed: () => {
  //       return { subscribe: (callback: (data: any) => void) => callback({ data: 'success' }) };
  //     },
  //   };

  //   const errorResponse: any = {
  //     error: {
  //       detail: 'Internal Server Error',
  //     },
  //   };

  //   dialogSpy.open.and.returnValue(mockDialogRef as any);

  //   const deleteGeofenceUserMappingSpy = spyOn(spyGeofenceUserMappingControllerService, 'deleteGeofenceUserMappingByUserIdUsingDELETE')
  //     .and.returnValue(throwError(errorResponse));

  //   // Ensure that rowsChange is an EventEmitter
  //   expect(component.rowsChange instanceof EventEmitter).toBeTruthy();


  //   component.deleteUser(mockEvent);
  //   fixture.detectChanges();

  //   expect(dialogSpy.open).toHaveBeenCalled();
  //   expect(deleteGeofenceUserMappingSpy).toHaveBeenCalledWith(mockEvent.geofenceId, mockEvent.userId);
  //   expect(IntercomService.showToaster).toHaveBeenCalledWith('GeoFence User Unmapping failed', `GeoFence User Unmapping failed due to "${errorResponse?.error?.detail}"`, 'ERROR');
  // });


  // it('should handle successful Schedule deletion', () => {

  //   const IntercomService: any = component['intercom']
  //   spyOn(IntercomService, 'showToaster');
  //   const mockEvent = {
  //     scheduleName: 'testUsername',
  //     scheduleId: 'testGeofenceId',
  //   };

  //   const mockDialogRef = {
  //     afterClosed: () => {
  //       return { subscribe: (callback: (data: any) => void) => callback({ data: 'success' }) };
  //     },
  //   };

  //   const res: any = {
  //     message: 'Schedule deleted ',
  //   };

  //   dialogSpy.open.and.returnValue(mockDialogRef as any);

  //   const tblScheduleControllerServiceSpy = spyOn(spytblScheduleControllerService, 'deleteScheduleUsingDELETE').and.returnValue(of(res));

  //   component.onDelete(mockEvent);
  //   fixture.detectChanges();

  //   expect(dialogSpy.open).toHaveBeenCalled();
  //   expect(tblScheduleControllerServiceSpy).toHaveBeenCalledWith(mockEvent.scheduleId);
  //   expect(IntercomService.showToaster.calls.allArgs()).toEqual([
  //     ['Please wait', 'Schedule deletion in progress !', TOASTER_TYPES.LOADING, 20],
  //     ['Success', 'Schedule deleted ', TOASTER_TYPES.SUCCESS],
  //   ]);
  // });


  // it('Test  for  unsuccessful Schedule deletion with 403 Status', () => {

  //   const IntercomService: any = component['intercom']
  //   spyOn(IntercomService, 'showToaster');
  //   const mockEvent = {
  //     scheduleName: 'testUsername',
  //     scheduleId: 'testGeofenceId',
  //   };

  //   const mockDialogRef = {
  //     afterClosed: () => {
  //       return { subscribe: (callback: (data: any) => void) => callback({ data: 'success' }) };
  //     },
  //   };

  //   const errorResponse: any = {
  //     status: 403,
  //     error: {
  //       detail: 'Permission denied',
  //     },
  //   };

  //   dialogSpy.open.and.returnValue(mockDialogRef as any);

  //   const tblScheduleControllerServiceSpy = spyOn(spytblScheduleControllerService, 'deleteScheduleUsingDELETE').and.returnValue(throwError(errorResponse));

  //   component.onDelete(mockEvent);
  //   fixture.detectChanges();

  //   expect(dialogSpy.open).toHaveBeenCalled();
  //   expect(tblScheduleControllerServiceSpy).toHaveBeenCalledWith(mockEvent.scheduleId);
  //   expect(IntercomService.showToaster).toHaveBeenCalledWith('Access Denied', 'Your current role doesn’t have permission to perform the respective action please contact the administrator', 'ERROR');
  // });

  // it('Test  for  unsuccessful Schedule deletion other than 403 Status', () => {

  //   const IntercomService: any = component['intercom']
  //   spyOn(IntercomService, 'showToaster');
  //   const mockEvent = {
  //     scheduleName: 'testUsername',
  //     scheduleId: 'testGeofenceId',
  //   };

  //   const mockDialogRef = {
  //     afterClosed: () => {
  //       return { subscribe: (callback: (data: any) => void) => callback({ data: 'success' }) };
  //     },
  //   };

  //   const errorResponse: any = {
  //     error: {
  //       detail: 'Internal Server Error'
  //     },
  //   };

  //   dialogSpy.open.and.returnValue(mockDialogRef as any);

  //   const tblScheduleControllerServiceSpy = spyOn(spytblScheduleControllerService, 'deleteScheduleUsingDELETE').and.returnValue(throwError(errorResponse));

  //   component.onDelete(mockEvent);
  //   fixture.detectChanges();

  //   expect(dialogSpy.open).toHaveBeenCalled();
  //   expect(tblScheduleControllerServiceSpy).toHaveBeenCalledWith(mockEvent.scheduleId);
  //   expect(IntercomService.showToaster).toHaveBeenCalledWith('Schedule Deletion Failed', `Schedule deletion failed due to "${errorResponse?.error?.detail}"`, 'ERROR');
  // });


  // it('should handle schedule deactivation', () => {

  //   const mockEvent = { preventDefault: jasmine.createSpy('preventDefault') };
  //   const mockItem = { status: 'ACTIVE', scheduleId: 'testScheduleId' };

  //   const IntercomService: any = component['intercom']
  //   spyOn(IntercomService, 'showToaster');



  //   const res: any = {
  //     message: 'Schedule deactivated successfully !',
  //   };


  //   const tblScheduleControllerServiceSpy = spyOn(spytblScheduleControllerService, 'deactivateScheduleUsingPUT').and.returnValue(of(res));
  //   // Ensure that rowsChange is an EventEmitter
  //   expect(component.rowsChange instanceof EventEmitter).toBeTruthy();

  //   // Spy on emit method of the EventEmitter
  //   const emitSpy = spyOn(component.rowsChange, 'emit');
  //   component.scheduleStatus(mockItem, mockEvent);
  //   fixture.detectChanges();


  //   expect(tblScheduleControllerServiceSpy).toHaveBeenCalledWith(mockItem.scheduleId);
  //   expect(IntercomService.showToaster).toHaveBeenCalledWith('Success', 'Schedule deactivated successfully !', TOASTER_TYPES.SUCCESS);
  //   expect(emitSpy).toHaveBeenCalled()
  // });



  // it('should handle schedule activation', () => {

  //   const mockEvent = { preventDefault: jasmine.createSpy('preventDefault') };
  //   const mockItem = { status: 'INACTIVE', scheduleId: 'testScheduleId' };

  //   const IntercomService: any = component['intercom']
  //   spyOn(IntercomService, 'showToaster');



  //   const res: any = {
  //     message: 'Schedule activated successfully !',
  //   };


  //   const tblScheduleControllerServiceSpy = spyOn(spytblScheduleControllerService, 'activateScheduleUsingPUT').and.returnValue(of(res));
  //   // Ensure that rowsChange is an EventEmitter
  //   expect(component.rowsChange instanceof EventEmitter).toBeTruthy();

  //   // Spy on emit method of the EventEmitter
  //   const emitSpy = spyOn(component.rowsChange, 'emit');
  //   component.scheduleStatus(mockItem, mockEvent);
  //   fixture.detectChanges();


  //   expect(tblScheduleControllerServiceSpy).toHaveBeenCalledWith(mockItem.scheduleId);
  //   expect(IntercomService.showToaster).toHaveBeenCalledWith('Success', 'Schedule activated successfully !', TOASTER_TYPES.SUCCESS);
  //   expect(emitSpy).toHaveBeenCalled()
  // });


  it('should emit event when sendRowDetails is called', () => {

    const mockEventData = { datatable: 'abc' };
    spyOn(component.setSelected, 'next'); // Spy on the EventEmitter


    component.sendRowDetails(mockEventData);


    expect(component.setSelected.next).toHaveBeenCalledWith(mockEventData);
  });



  // it('should set keyCol and cols for reportView', () => {

  //   component.reportView = true;
  //   component.ngOnInit();
  //   fixture.detectChanges()
  //   expect(component.keyCol).toEqual({
  //     'scheduleName': 'Name',
  //     'frequency': 'Frequency',
  //     'recepientEmail': 'Send To',
  //     'startDate': 'Start Date',
  //     'endDate': 'End Date',
  //     'status': 'Status',
  //     'actions': 'Actions',
  //   });
  //   expect(component.cols).toEqual(['scheduleName', 'frequency', 'recepientEmail', 'startDate', 'endDate', 'Status', 'actions']);
  // });

  // it('should set keyCol and cols for violationReport', () => {
    
  //   component.violationReport = true;

  
  //   component.ngOnInit();

    
  //   expect(component.keyCol).toEqual({
  //     'reportName': 'Reported Name',
  //     'reportType': ' Reported Type',
  //     'generatedOn': 'Generated On',
  //     'sms': 'Sms',
  //     'email': 'Email',
  //     'download': 'Download',
  //   });
  //   expect(component.cols).toEqual(['reportName', 'reportType', 'generatedOn', 'sms', 'email', 'download']);
  // });

  // it('should set keyCol and cols for other cases', () => {

    
  //   component.violationReport = false;
  //   component.reportView = false;
  //   component.ngOnInit();
  //   expect(component.keyCol).toEqual({
  //     'assetId': 'VIN / Device Id',
  //     'assetType': 'Asset Type',
  //     'geofenceId': 'Geofence Id',
  //     'geofenceName': 'Geofence Name',
  //     'violatedAt': 'Reported On',
  //     'violationType': 'Alert',
  //   });
  //   expect(component.cols).toEqual(['assetId', 'assetType', 'geofenceId', 'geofenceName', 'violatedAt', 'violationType']);
  // });
});
