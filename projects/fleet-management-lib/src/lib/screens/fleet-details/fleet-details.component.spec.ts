// import { ComponentFixture, TestBed } from '@angular/core/testing';
// import { HttpClientTestingModule } from '@angular/common/http/testing'; // Import HttpClientTestingModule
// import { FleetDetailsComponent } from './fleet-details.component';
// import { MatDialog, MatDialogRef } from '@angular/material/dialog';
// import { DeviceControllerService } from 'api-lib';
// import { IntercomService } from 'common-lib';
// import { of } from 'rxjs';
// import { RouterTestingModule } from '@angular/router/testing';
// import { ConfirmationPopupComponent } from '../../components/confirmation-popup/confirmation-popup.component';
// import { SuccessPopupComponent } from '../../components/success-popup/success-popup.component';
// import { ChangeDetectorRef } from '@angular/core';
// import * as Atlas from 'azure-maps-control';

// describe('FleetDetailsComponent', () => {
//   let component: FleetDetailsComponent;
//   let fixture: ComponentFixture<FleetDetailsComponent>;
//  // let dialog: MatDialog;
//   // let dialogRefSpy: jasmine.SpyObj<any>; // Spy for dialog reference
//   // let dialogRef: jasmine.SpyObj<MatDialogRef<ConfirmationPopupComponent>>;
//   let dialog: jasmine.SpyObj<MatDialog>;
//   let dialogRef: jasmine.SpyObj<MatDialogRef<ConfirmationPopupComponent>>;
//   let changeDetectorRef: jasmine.SpyObj<ChangeDetectorRef>;
//   let mapMock: jasmine.SpyObj<Atlas.Map>;


//   beforeEach(async () => {
//     const dialogSpy = jasmine.createSpyObj('MatDialog', ['open']);
//     const changeDetectorRefSpy = jasmine.createSpyObj('ChangeDetectorRef', ['detectChanges']);

//     // Create mock objects
//     const eventsMock = jasmine.createSpyObj('events', ['add']);
//     const imageSpriteMock = jasmine.createSpyObj('imageSprite', ['add']);
//     const controlsMock = jasmine.createSpyObj('controls', ['getControls', 'remove', 'add']);
//     controlsMock.getControls.and.returnValue([]);
//     controlsMock.add.and.callFake(() => {});

//     mapMock = jasmine.createSpyObj('Atlas.Map', ['events', 'imageSprite', 'controls']);
//     // mapMock.events = eventsMock;
//     // mapMock.imageSprite = imageSpriteMock;
//     // mapMock.controls = controlsMock;


//     await TestBed.configureTestingModule({
//       declarations: [FleetDetailsComponent],
//       imports: [HttpClientTestingModule,RouterTestingModule,], 
//       providers: [
//         DeviceControllerService,IntercomService,
//         { provide: MatDialog, useValue: { open: jasmine.createSpy('open') } },
//         { provide: MatDialog, useValue: dialogSpy },
//         { provide: ChangeDetectorRef, useValue: changeDetectorRefSpy },
//         { provide: Atlas.Map, useValue: mapMock }
//       ]
//     }).compileComponents();
//     //dialog = TestBed.inject(MatDialog);
//   });

//   beforeEach(() => {
//     fixture = TestBed.createComponent(FleetDetailsComponent);
//     component = fixture.componentInstance;

//     // Configure the dialog to return the dialogRefSpy
//   //  (dialog as jasmine.SpyObj<MatDialog>).open.and.returnValue(dialogRefSpy);
//     fixture.detectChanges();
//     dialog = TestBed.inject(MatDialog) as jasmine.SpyObj<MatDialog>;
//     // dialogRef = jasmine.createSpyObj('MatDialogRef', ['afterClosed', 'close']);
//     // Create a spy for MatDialogRef
//     dialogRef = jasmine.createSpyObj('MatDialogRef', ['afterClosed', 'close']);
//     changeDetectorRef = TestBed.inject(ChangeDetectorRef) as jasmine.SpyObj<ChangeDetectorRef>;
//     spyOn(component, 'addMarker').and.callThrough();
//   });

//   beforeEach(() => {
//     // Ensure the dialog open spy returns the mock dialogRef
//     (dialog.open as jasmine.Spy).and.returnValue(dialogRef);
    
//   });

//   afterEach(() => {
//     fixture.destroy();
//   });


//   it('should create', () => {
//     expect(component).toBeTruthy();
//   });

  
//   it('should open SuccessPopupComponent with correct data', () => {
//     // Act: Call the method under test
//     component.showSuccessStart();

//     // Assert: Check that dialog.open was called with SuccessPopupComponent and the correct data
//     expect(dialog.open).toHaveBeenCalledWith(SuccessPopupComponent, {
//       data: {
//         message: 'Tracking started successfully'
//       }
//     });
//   });

//   it('should open SuccessPopupComponent with correct data when showSuccessStop is called', () => {
//     // Act: Call the method under test
//     component.showSuccessStop();

//     // Assert: Check that dialog.open was called with SuccessPopupComponent and the correct data
//     expect(dialog.open).toHaveBeenCalledWith(SuccessPopupComponent, {
//       data: {
//         message: 'Tracking stopped successfully'
//       }
//     });
//   });

//   describe('startTracking', () => {
//     it('should call openConfirmPopup and set trackingStarted to true when type is start', () => {
//       spyOn(component, 'openConfirmPopup'); // Spy on openConfirmPopup

//       component.startTracking({}, 'start');

//       expect(component.openConfirmPopup).toHaveBeenCalled();
//       expect(component.trackingStarted).toBe(true);
//     });

//     it('should call openStopConfirmPopup and set trackingStarted to false when type is stop', () => {
//       spyOn(component, 'openStopConfirmPopup'); // Spy on openStopConfirmPopup

//       component.startTracking({}, 'stop');

//       expect(component.openStopConfirmPopup).toHaveBeenCalled();
//       expect(component.trackingStarted).toBe(false);
//     });
//   });


//   describe('openConfirmPopup', () => {
//     it('should open the confirmation dialog and handle response correctly', () => {
//       // Arrange
//       dialogRef.afterClosed.and.returnValue(of({ popupType: 'start' }));
//       const showSuccessStartSpy = spyOn(component, 'showSuccessStart').and.callThrough();
//       const showSuccessStopSpy = spyOn(component, 'showSuccessStop').and.callThrough();
  
//       // Act
//       component.openConfirmPopup();
  
//       // Assert
//       expect(dialog.open).toHaveBeenCalledWith(ConfirmationPopupComponent, {
//         data: {
//           title: 'Start Tracking',
//           message: 'Do you want to track the selected device? Please click yes to proceed.',
//           subText: 'Tracking will be stopped after 12 hours.',
//           popupType: 'start'
//         }
//       });
  
//       expect(showSuccessStartSpy).toHaveBeenCalled();
//       expect(showSuccessStopSpy).not.toHaveBeenCalled();
//     });
  
//     it('should handle dialog result "stop" correctly', () => {
//       // Arrange
//       dialogRef.afterClosed.and.returnValue(of({ popupType: 'stop' }));
//       const showSuccessStartSpy = spyOn(component, 'showSuccessStart').and.callThrough();
//       const showSuccessStopSpy = spyOn(component, 'showSuccessStop').and.callThrough();
//       //const closeSpy = spyOn(dialogRef, 'close').and.callThrough();
  
//       // Act
//       component.openConfirmPopup();
  
//       // Assert
//       expect(dialog.open).toHaveBeenCalledWith(ConfirmationPopupComponent, {
//         data: {
//           title: 'Start Tracking',
//           message: 'Do you want to track the selected device? Please click yes to proceed.',
//           subText: 'Tracking will be stopped after 12 hours.',
//           popupType: 'start'
//         }
//       });
  
//       expect(showSuccessStopSpy).toHaveBeenCalled();
//       expect(showSuccessStartSpy).not.toHaveBeenCalled();
//       //expect(closeSpy).toHaveBeenCalled();
//     });

//   });

//   describe('openStopConfirmPopup',()=>{

//   it('should open the confirmation popup and handle response correctly', () => {
//     const mockResponse = { popupType: 'stop' };

//     // Set up the afterClosed spy to return the mock response
//     dialogRef.afterClosed.and.returnValue(of(mockResponse));

//     spyOn(component, 'showSuccessStop'); // Spy on showSuccessStop

//     // Call the method
//     component.openStopConfirmPopup();

//     // Verify the dialog is opened with the correct configuration
//     expect(dialog.open).toHaveBeenCalledWith(ConfirmationPopupComponent, {
//       data: {
//         title: 'Stop Tracking',
//         message: 'Do you want to stop the tracking? Please click yes to proceed.',
//         popupType: 'stop'
//       }
//     });

//     // Verify that afterClosed was called
//     expect(dialogRef.afterClosed).toHaveBeenCalled();

//     // Verify the showSuccessStop method is called
//     expect(component.showSuccessStop).toHaveBeenCalled();

//     // Verify that popup and dialog references are closed
//     expect(dialogRef.close).toHaveBeenCalled();
//     expect(dialogRef.close).toHaveBeenCalled();
//     expect(dialogRef.close).toHaveBeenCalled();
//   });

//   it('should handle response with popupType "start"', () => {
//     const mockResponse = { popupType: 'start' };

//     // Set up the afterClosed spy to return the mock response
//     dialogRef.afterClosed.and.returnValue(of(mockResponse));

//     spyOn(component, 'showSuccessStart'); // Spy on showSuccessStart

//     // Call the method
//     component.openStopConfirmPopup();

//     // Verify the dialog is opened with the correct configuration
//     expect(dialog.open).toHaveBeenCalledWith(ConfirmationPopupComponent, {
//       data: {
//         title: 'Stop Tracking',
//         message: 'Do you want to stop the tracking? Please click yes to proceed.',
//         popupType: 'stop'
//       }
//     });

//     // Verify that afterClosed was called
//     expect(dialogRef.afterClosed).toHaveBeenCalled();

//     // Verify the showSuccessStart method is called
//     expect(component.showSuccessStart).toHaveBeenCalled();
//     // Verify that other methods are not called
//     //expect(dialogRef.close).not.toHaveBeenCalled();
//     //expect(dialogRef.close).not.toHaveBeenCalled();
//     //expect(dialogRef.close).not.toHaveBeenCalled();
//   });

//   })
  


// });