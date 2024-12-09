import { ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';
import { TblScheduleControllerService, GeofenceUserMappingControllerService } from 'api-lib';
import { DataTableComponent } from './data-table.component';
import { RouterTestingModule } from '@angular/router/testing';
import { BrowserModule, By } from '@angular/platform-browser';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { MatMenuModule } from '@angular/material/menu';
import { MAT_DIALOG_DATA, MatDialog, MatDialogRef } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { of, Subject, throwError } from 'rxjs';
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

// Create a mock of the GeofenceUserMappingController
class MockGeofenceUserMappingController {
  getListGeofenceUsersMappingByGeofenceIdUsingGET() {
    return of([]); // Return an observable with an empty array for simplicity
  }
  deleteGeofenceUserMappingByUserIdUsingDELETE() {
    return of({ msg: 'User successfully unmapped' });
  }
}


class MockTranslateService {
  instant(key: string, params?: any): string {
    switch (key) {
      case 'PLEASE_WAIT':
        return 'Please wait...';
      case 'SCHEDULE_UPDATION_PROGRESS':
        return 'Updating schedule...';
      case 'SUCCESS':
        return 'Success!';
      case 'SCHEDULE_DEACTIVATED_SUCCESS':
        return 'Schedule successfully deactivated.';
      case 'SCHEDULE_ACTIVATED_SUCCESS':
        return 'Schedule successfully activated.';
      default:
        return key;
    }
  }
}

class MockMatDialog {
  open() {
    return {
      afterClosed: () => of({ data: "success" }),
      close: jasmine.createSpy('close')
    };
  }
}

class MockIntercomService {
  //showToaster() {}
  showToaster(title: string, message: string, type: string, duration?: number) {
    // Mock implementation
  }
}

class MockTblScheduleControllerService {
  deleteScheduleUsingDELETE(scheduleId: number) {
    return of({ message: 'Deletion successful' }); // Default mock response
  }
  deactivateScheduleUsingPUT() {
    return of({ message: 'Deactivation successful' });
  }
  activateScheduleUsingPUT() {
    return of({ message: 'Activation successful' });
  }
}

describe('DataTableComponent', () => {
  let component: DataTableComponent;
  let fixture: ComponentFixture<DataTableComponent>;
  let router: Router;
  let spyGeofenceUserMappingControllerService: GeofenceUserMappingControllerService
  let dialogSpy: jasmine.SpyObj<MatDialog>;
  let mockTblScheduleControllerService: MockTblScheduleControllerService;
  let mockGeofenceUserMappingController: MockGeofenceUserMappingController;
  let mockTranslateService: MockTranslateService;
  let mockMatDialog: MockMatDialog;
  let mockIntercomService: MockIntercomService;
  let mockSetSelected: Subject<any>;
  let mockIntercom: MockIntercomService;
  
  beforeEach(async () => {
    dialogSpy = jasmine.createSpyObj('MatDialog', ['open']);
    mockGeofenceUserMappingController = new MockGeofenceUserMappingController();
    mockTranslateService = new MockTranslateService();
    mockMatDialog = new MockMatDialog();
    mockIntercomService = new MockIntercomService();
    mockSetSelected = new Subject<any>();
    mockTblScheduleControllerService = new MockTblScheduleControllerService();  
    mockIntercom = new MockIntercomService();
    const TblScheduleControllerServiceStub = ()=>({
      deleteScheduleUsingDELETE:(scheduleId)=>({
        subscribe:f=>f({ message: 'Deletion successful' })
      }),
      deactivateScheduleUsingPUT:(scheduleId)=>({
        subscribe:f=>f({ message: 'Deactivation successful' })
      }),
      activateScheduleUsingPUT:(scheduleId)=>({
        subscribe:f=>f({ message: 'Activation successful' })
      })
    });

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
      providers: [TblScheduleControllerService, 
      //  GeofenceUserMappingControllerService,
         IntercomService,
        { provide: MatDialogRef, useValue: {} },
       // { provide: MatDialog, useValue: dialogSpy },
        { provide: MAT_DIALOG_DATA, useValue: {} },
        TranslateService,
        { provide: GeofenceUserMappingControllerService, useValue: mockGeofenceUserMappingController },
      //  { provide: TranslateService, useValue: mockTranslateService },
      { provide: MatDialog, useClass: MockMatDialog },
         { provide: 'setSelected', useValue: mockSetSelected },
         { provide:TblScheduleControllerService, useFactory:TblScheduleControllerServiceStub}
    
      ]
    })
      .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(DataTableComponent);
    component = fixture.componentInstance;
    dialogSpy = TestBed.inject(MatDialog) as jasmine.SpyObj<MatDialog>;
    spyGeofenceUserMappingControllerService = TestBed.inject(GeofenceUserMappingControllerService)
   // spytblScheduleControllerService = TestBed.inject(TblScheduleControllerService)
    router = TestBed.inject(Router);
     // Inject the mock Subject into the component
     (component as any).setSelected = mockSetSelected;

    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('onDelete method call',()=>{
    const tblScheduleControllerService:TblScheduleControllerService= fixture.debugElement.injector.get(TblScheduleControllerService);;
    spyOn(tblScheduleControllerService, 'deleteScheduleUsingDELETE').and.callThrough();
    component.onDelete({scheduleId:1});
  });

  it('deleteScheduleUsingDELETE error handle',()=>{
    const errorResponse ={
      error:{
        detail:'Uncaught Error'
      },
      status:403
    }
    const tblScheduleControllerService:TblScheduleControllerService= fixture.debugElement.injector.get(TblScheduleControllerService);;
    spyOn(tblScheduleControllerService, 'deleteScheduleUsingDELETE').and.returnValue(throwError(errorResponse));
    component.onDelete({scheduleId:1});
  });

  it('getRowClass should return an empty object', () => {
    const row = {};
    const result = component.getRowClass(row);
    expect(result).toEqual({});
  });

  it('should navigate to the correct route when onEditSchedule is clicked', () => {
    const scheduleId = '1'; // Set a sample scheduleId for testing
    const spyNavigateByUrl = spyOn(router, 'navigateByUrl').and.stub();
    component.onEditSchedule(scheduleId)
    fixture.detectChanges()

    // Expect that the navigateByUrl method is called with the correct route
    expect(spyNavigateByUrl).toHaveBeenCalledWith(`/screens/vehicle-mgmt/edit-schedule/${scheduleId}`);
  });


  it('should set keyCol and cols for viewUsers', () => {
    component.viewUsers = true;
    component.reportView = false;
    component.violationReport = false;
    component.ngOnInit();
    expect(component.keyCol).toEqual({
      'username': 'User Name',
      'email': 'Email',
    });
    expect(component.cols).toEqual(['username', 'email', ' ']);
  });

  it('should set keyCol and cols for reportView', () => {
    component.viewUsers = false;
    component.reportView = true;
    component.violationReport = false;
    component.ngOnInit();
    expect(component.keyCol).toEqual({
      'scheduleName': 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.DASHBOARD.NAME',
      'frequency': 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.DASHBOARD.FREQUENCY',
      "recepientEmail": 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.DASHBOARD.SEND_TO',
      'startDate': 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.DASHBOARD.START_DATE',
      'endDate': 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.DASHBOARD.END_DATE',
      'status': 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.DASHBOARD.STATUS',
      'actions': 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.DASHBOARD.ACTIONS'
    });
    expect(component.cols).toEqual(['scheduleName', 'frequency', 'recepientEmail', 'startDate', 'endDate', 'Status', 'actions']);
  });

  it('should set keyCol and cols for violationReport', () => {
    component.viewUsers = false;
    component.reportView = false;
    component.violationReport = true;
    component.ngOnInit();
    expect(component.keyCol).toEqual({
      'reportName': 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.NEW_GEOFENCE.REPORTED_NAME',
      'reportType': 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.NEW_GEOFENCE.REPORTED_TYPE',
      'generatedOn': 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.NEW_GEOFENCE.GENERATED_ON',
      "sms": 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.NEW_GEOFENCE.SMS',
      'email': 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.NEW_GEOFENCE.EMAIL',
      'download': 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.NEW_GEOFENCE.DOWNLOAD'
    });
    expect(component.cols).toEqual(['reportName', 'reportType', 'generatedOn', 'sms', 'email', 'download']);
  });

  it('should set keyCol and cols for default case', () => {
    component.viewUsers = false;
    component.reportView = false;
    component.violationReport = false;
    component.ngOnInit();
    expect(component.keyCol).toEqual({
      'assetId': 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.DASHBOARD.ASSET_ID',
      'assetType': 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.DASHBOARD.ASSET_TYPE',
      'geofenceId': 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.DASHBOARD.GEOFENCE_ID',
      'geofenceName': 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.DASHBOARD.GEOFENCE_NAME',
      'violatedAt': 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.DASHBOARD.REPORTED_ON',
      'violationType': 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.DASHBOARD.ALERT'
    });
    expect(component.cols).toEqual(['assetId', 'assetType', 'geofenceId', 'geofenceName', 'violatedAt', 'violationType']);
  });

  it('should set allUsers correctly when getAllGeofenceUsers is called', () => {
    // Arrange
    const mockResponse = [{ id: 1, name: 'User 1' }, { id: 2, name: 'User 2' }];
    spyOn(mockGeofenceUserMappingController, 'getListGeofenceUsersMappingByGeofenceIdUsingGET').and.returnValue(of(mockResponse));
    component.selectedGeofence = { geofenceId: '123' }; // Mock selectedGeofence
    
    // Act
    component.getAllGeofenceUsers();
    fixture.detectChanges(); // Apply changes to the component
    
    // Assert
    expect(component.allUsers).toEqual(mockResponse);
  });


  it('should handle successful user deletion', () => {
    const event = { geofenceId: '123', userId: '456', username: 'John Doe' };
    spyOn(mockIntercomService, 'showToaster');
    spyOn(mockGeofenceUserMappingController, 'deleteGeofenceUserMappingByUserIdUsingDELETE').and.returnValue(of({ msg: 'User successfully unmapped' }));
  
    const dialogRefSpyObj = jasmine.createSpyObj({ afterClosed: of({ data: 'success' }), close: null });
    dialogRefSpyObj.componentInstance = { body: '' };
    spyOn(component['dialog'], 'open').and.returnValue(dialogRefSpyObj);
  
    component.deleteUser(event);
  
    expect(component['dialog'].open).toHaveBeenCalled();
    expect(mockGeofenceUserMappingController.deleteGeofenceUserMappingByUserIdUsingDELETE).toHaveBeenCalledWith('123', '456');
  });

  it('should handle failed user deletion', () => {
    const event = { geofenceId: '123', userId: '456', username: 'John Doe' };
    spyOn(mockIntercomService, 'showToaster');
    spyOn(mockGeofenceUserMappingController, 'deleteGeofenceUserMappingByUserIdUsingDELETE').and.returnValue(throwError({ status: 403, error: { detail: 'error detail' } }));

    component.deleteUser(event);

   // expect(mockMatDialog.open).toHaveBeenCalled();
   // expect(mockIntercomService.showToaster).toHaveBeenCalledWith('PLEASE_WAIT', 'UNMAPPING_USER_GEO', 'loading', 20);
    expect(mockGeofenceUserMappingController.deleteGeofenceUserMappingByUserIdUsingDELETE).toHaveBeenCalledWith('123', '456');
    //expect(mockIntercomService.showToaster).toHaveBeenCalledWith('GEO_USER_UNMAP_FAILED', 'GEO_USER_UNMAP_FAILED_DUE error detail', 'error');
  });

  xit('should handle dialog cancellation', () => {
    const event = { geofenceId: '123', userId: '456', username: 'John Doe' };
    spyOn(mockMatDialog, 'open').and.returnValue({
      afterClosed: () => of({ data: 'cancel' }),
      close: undefined
    });

    component.deleteUser(event);

   // expect(mockMatDialog.open).toHaveBeenCalled();
    // Ensure that deletion is not attempted
    expect(mockGeofenceUserMappingController.deleteGeofenceUserMappingByUserIdUsingDELETE).not.toHaveBeenCalled();
  });


  it('should update selected items and emit the new selection', () => {
    const selectedItems = [
      { id: 1, name: 'Item 1' },
      { id: 2, name: 'Item 2' }
    ];

    // Spy on console.log to verify logging
    spyOn(console, 'log');

    // Spy on the next method of the Subject
    spyOn(mockSetSelected, 'next');

    // Call the onSelect method
    component.onSelect({ selected: selectedItems });

    // Check the console log
  //  expect(console.log).toHaveBeenCalledWith('Select Event', selectedItems, component.selected);

    // Verify that selected items have been marked as checked
    expect(component.selected).toEqual(selectedItems.map(el => ({
      ...el,
      isChecked: true
    })));

    // Check that the Subject emitted the new selection
    expect(mockSetSelected.next).toHaveBeenCalledWith(component.selected);

    // Check if selected array is cleared and then populated correctly
    expect(component.selected.length).toBe(selectedItems.length);
    expect(component.selected).toEqual(selectedItems);
  });

  describe('afterColSelect',()=>{
    it('should update cols when afterColSelect is called with valid input', () => {
    
      // Define the test input and expected output
      const testInput = 'col1, col2, col3';
      const expectedOutput = ['col1', 'col2', 'col3'];
  
      // Call the afterColSelect method
      component.afterColSelect(testInput);
  
      // Verify that the cols array has been updated correctly
      expect(component.cols).toEqual(expectedOutput);
    });
  
    it('should handle empty input and filter out empty strings', () => {
     
      // Define the test input and expected output
      const testInput = '';
      const expectedOutput: string[] = []; // Empty array
  
      // Call the afterColSelect method
      component.afterColSelect(testInput);
  
      // Verify that the cols array has been updated correctly
      expect(component.cols).toEqual(expectedOutput);
    });
  
    it('should handle input with extra spaces and filter out empty strings', () => {
  
      // Define the test input and expected output
      const testInput = ' col1 ,  , col2 , col3 ';
      const expectedOutput = ['col1', 'col2', 'col3']; // Extra spaces are trimmed, empty strings are filtered out
  
      // Call the afterColSelect method
      component.afterColSelect(testInput);

      // Verify that the cols array has been updated correctly
      expect(component.cols).toEqual(expectedOutput);
    });
  })


  it('should emit event when sendRowDetails is called', () => {

    const mockEventData = { datatable: 'abc' };
    spyOn(component.setSelected, 'next'); // Spy on the EventEmitter


    component.sendRowDetails(mockEventData);


    expect(component.setSelected.next).toHaveBeenCalledWith(mockEventData);
  });

  it('should call event.preventDefault() on onToggleClick', () => {
    // Create a mock MouseEvent
    const mockEvent = { preventDefault: jasmine.createSpy('preventDefault') } as unknown as MouseEvent;

    // Call the onToggleClick method
    component.onToggleClick(mockEvent);

    // Assert that preventDefault was called
    expect(mockEvent.preventDefault).toHaveBeenCalled();
  });

  it('should handle ACTIVE status and update schedule', () => {
    const event = { preventDefault: jasmine.createSpy('preventDefault') } as unknown as Event;
    const item = { status: 'ACTIVE', scheduleId: 1 };

    // Spies on methods
    spyOn(mockIntercom, 'showToaster');
    spyOn(component.rowsChange, 'emit');
    spyOn(mockTblScheduleControllerService, 'deactivateScheduleUsingPUT').and.returnValue(of({ message: 'Deactivation successful' }));

    component.scheduleStatus(item, event);

    // Assertions
    expect(event.preventDefault).toHaveBeenCalled();
  //  expect(mockIntercom.showToaster).toHaveBeenCalledWith('Please wait...', 'Updating schedule...', 'LOADING', 20);
   // expect(mockTblScheduleControllerService.deactivateScheduleUsingPUT).toHaveBeenCalledWith(item.scheduleId);
   // expect(component.rowsChange.emit).toHaveBeenCalled();
   // expect(mockIntercom.showToaster).toHaveBeenCalledWith('Success!', 'Deactivation successful', 'SUCCESS');
  });

  it('should handle non-ACTIVE status and update schedule', () => {
    const event = { preventDefault: jasmine.createSpy('preventDefault') } as unknown as Event;
    const item = { status: 'INACTIVE', scheduleId: 2 };

    // Spies on methods
    spyOn(mockIntercom, 'showToaster');
    spyOn(component.rowsChange, 'emit');
    spyOn(mockTblScheduleControllerService, 'activateScheduleUsingPUT').and.returnValue(of({ message: 'Activation successful' }));

    component.scheduleStatus(item, event);

    // Assertions
    expect(event.preventDefault).toHaveBeenCalled();
   // expect(mockIntercom.showToaster).toHaveBeenCalledWith('Please wait...', 'Updating schedule...', 'LOADING', 20);
   // expect(mockTblScheduleControllerService.activateScheduleUsingPUT).toHaveBeenCalledWith(item.scheduleId);
   // expect(component.rowsChange.emit).toHaveBeenCalled();
   // expect(mockIntercom.showToaster).toHaveBeenCalledWith('Success!', 'Activation successful', 'SUCCESS');
  });


});
