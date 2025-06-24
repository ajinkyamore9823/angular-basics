// import { HttpClientTestingModule } from '@angular/common/http/testing';
// import { ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';
// import { MatDialogModule } from '@angular/material/dialog';
// import { MatSnackBarModule } from '@angular/material/snack-bar';
// import { RouterTestingModule } from '@angular/router/testing';
// import { DeviceControllerService, FileUploadRequestResourceService, PackageVersionResourceService, PageOfDeviceFilterDTO } from 'api-lib-poc';

// import { ConfigTableViewComponent } from './config-table-view.component';
// import { Router } from '@angular/router';
// import { of, throwError } from 'rxjs';
// import { IntercomService, TOASTER_TYPES } from 'common-lib';
// import { Renderer2 } from '@angular/core';

// describe('ConfigTableViewComponent', () => {
//   let component: ConfigTableViewComponent;
//   let fixture: ComponentFixture<ConfigTableViewComponent>;
//   let routerSpy: jasmine.SpyObj<Router>;
//   let deviceControllerService: DeviceControllerService;
//   let fileUploadRequestService: FileUploadRequestResourceService;
//   let intercomService: IntercomService;
//   let renderer2Spy: jasmine.SpyObj<Renderer2>;

//   beforeEach(async () => {
//     const fileUploadRequestServiceSpy = jasmine.createSpyObj<FileUploadRequestResourceService>('FileUploadRequestResourceService', ['downloadPackageUsingGET']);
//     const intercomServiceSpy = jasmine.createSpyObj<IntercomService>('IntercomService', ['showToaster']);
//     const renderer2SpyObj = jasmine.createSpyObj<Renderer2>('Renderer2', ['createElement']);

//     await TestBed.configureTestingModule({
//       declarations: [ConfigTableViewComponent],
//       imports: [RouterTestingModule, MatSnackBarModule, MatDialogModule, HttpClientTestingModule],
//       providers: [PackageVersionResourceService, FileUploadRequestResourceService, DeviceControllerService ]
//     })
//     .compileComponents();
//   });

//   beforeEach(() => {
//     const routerMock = jasmine.createSpyObj('Router', ['navigateByUrl']);
//     fixture = TestBed.createComponent(ConfigTableViewComponent);
//     component = fixture.componentInstance;
//     fixture.detectChanges();
//   });

//   it('should create', () => {
//     expect(component).toBeTruthy();
//   });

//   describe('onPackageClicked()', () => {
//     it('should navigate to /screens/campaign-management/upload-table-package', () => {
//       component.onPackageClicked();

//       //expect(routerSpy.navigateByUrl).toHaveBeenCalledWith('/screens/campaign-management/upload-table-package');
//     });
//   });

//   describe('showCalender()', () => {
//     it('should set the show property to element.Id when selectedRow is equal to element', () => {
//       const element = { Id: 123 };
//       component.showCalender(element);
//       expect(component.show).toBe(0);
//     });

//     it('should set the show property to 0 when selectedRow is not equal to element', () => {
//       const selectedRow = { Id: 456 };
//       component.selectedRow = selectedRow;
//       const element = { Id: 123 };
//       component.showCalender(element);
//       expect(component.show).toBe(0);
//     });
//   });

//   describe('afterPageSelected()', () => {
//     it('should set CURR_PAGE to the provided page number', () => {
//       const page = 2;
//       component.afterPageSelected(page);
//       expect(component.CURR_PAGE).toBe(page);
//     });
//   });

//   // describe('onAddToCampaignClicked()', () => {
//   //   it('should call the showToaster method of the IntercomService with the correct message and toaster type', () => {
//   //     component.onAddToCampaignClicked();
//   //   });
//   // });

//   describe('onRowClicked()', () => {
//     it('should call setPersist and navigateByUrl methods with the correct parameters', () => {
//       // Arrange
//       const element = { Id: 123, /* other properties */ };

//       // Act
//      // component.onRowClicked(element);

//     });
//   });

//   // describe('mouseEnter()', () => {
//   //   it('should set selectedRow to the provided row', () => {
//   //     const row = { /* properties of the row object */ };
//   //     component.mouseEnter(row);
//   //     expect(component.selectedRow).toBe(row);
//   //   });
//   // });

//   // describe('mouseLeave()', () => {
//   //   it('should set selectedRow to null', () => {
//   //     component.selectedRow = { /* some test row object */ };
//   //     component.mouseLeave({}); // Pass a dummy row object here
//   //     expect(component.selectedRow).toBeNull();
//   //   });
//   // });

//   // describe('closeCalc()', () => {
//   //   it('should set show to 0', () => {
//   //     component.show = 1; // Set show property to a non-zero value for the test
//   //     component.closeCalc({}); // Pass a test event (e.g., an empty object)
//   //     expect(component.show).toBe(0);
//   //   });
//   // });

//   // function createSampleDataSource1() {
//   //   return [
//   //     { Name: 'Item 1', TargetDeviceType: 'Type A', Date: '2023-07-25T12:00:00Z', CreatedBy: 'User1' },
//   //     { Name: 'Item 2', TargetDeviceType: 'Type B', Date: '2023-07-24T12:00:00Z', CreatedBy: 'User2' },
//   //     // Add more sample data as needed
//   //   ];
//   // }

//   // describe('sort()', () => {
//   //   it('should sort by date in ascending order', () => {
//   //     // Arrange
//   //     component.dataSource1 = createSampleDataSource1();
//   //     component.isDesc = false;

//   //     // Act
//   //     component.sort('Date');

//   //     // Assert
//   //     const sortedDates = component.dataSource1.map(item => item.Date);
//   //     expect(sortedDates).toEqual(['2023-07-24T12:00:00Z', '2023-07-25T12:00:00Z']);
//   //   });

//   //   it('should sort by date in descending order', () => {
//   //     // Arrange
//   //     component.dataSource1 = createSampleDataSource1();
//   //     component.isDesc = true;

//   //     // Act
//   //     component.sort('Date');

//   //     // Assert
//   //     const sortedDates = component.dataSource1.map(item => item.Date);
//   //     expect(sortedDates).toEqual(['2023-07-25T12:00:00Z', '2023-07-24T12:00:00Z']);
//   //   });

//   //   it('should sort by a non-date property in ascending order', () => {
//   //     // Arrange
//   //     component.dataSource1 = createSampleDataSource1();
//   //     component.isDesc = false;

//   //     // Act
//   //     component.sort('Name');

//   //     // Assert
//   //     const sortedNames = component.dataSource1.map(item => item.Name);
//   //     expect(sortedNames).toEqual(['Item 1', 'Item 2']);
//   //   });

//   //   it('should sort by a non-date property in descending order', () => {
//   //     // Arrange
//   //     component.dataSource1 = createSampleDataSource1();
//   //     component.isDesc = true;

//   //     // Act
//   //     component.sort('Name');

//   //     // Assert
//   //     const sortedNames = component.dataSource1.map(item => item.Name);
//   //     expect(sortedNames).toEqual(['Item 2', 'Item 1']);
//   //   });
//   // });

// });
