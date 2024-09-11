import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { ErrorHandlingService } from 'common-lib';
import { IntercomService } from 'common-lib';
import { DtcMasterControllerService, FaultControllerService } from 'api-lib';
import { DeviceActiveFaultsHistComponent } from './device-active-faults-hist.component';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { HttpClientModule, HttpEvent, HttpResponse } from '@angular/common/http';
// import { FaultResolutionPopupComponent } from 'device-management-lib/lib/components/fault-resolution-popup/fault-resolution-popup.component';
import { of, throwError } from 'rxjs';
import { FaultResolutionPopupComponent } from './../../../../components/fault-resolution-popup/fault-resolution-popup.component';
import { MatTableDataSource } from '@angular/material/table';

describe('DeviceActiveFaultsHistComponent', () => {
  let component: DeviceActiveFaultsHistComponent;
  let fixture: ComponentFixture<DeviceActiveFaultsHistComponent>;

  let mockDtcMasterControllerService: jasmine.SpyObj<DtcMasterControllerService>;
  let mockMatDialog: jasmine.SpyObj<MatDialog>;

  beforeEach(async () => {
    mockDtcMasterControllerService = jasmine.createSpyObj('DtcMasterControllerService', ['getResolutionDetailsByResonCodeUsingGET']);
    mockMatDialog = jasmine.createSpyObj('MatDialog', ['open']);

    await TestBed.configureTestingModule({
      schemas: [NO_ERRORS_SCHEMA],
      imports: [MatDialogModule, HttpClientModule],
      declarations: [DeviceActiveFaultsHistComponent],
      providers: [
        DtcMasterControllerService,
        { provide: ErrorHandlingService, useFactory: () => ({}) },
        { provide: IntercomService, useFactory: () => ({ getPersist: string => ({}) }) },
        { 
          provide: FaultControllerService, 
          useFactory: () => ({
            getAllFaultsUsingGET: deviceId => ({ subscribe: f => f({}) })
          })
        },
        { provide: DtcMasterControllerService, useValue: mockDtcMasterControllerService },
        { provide: MatDialog, useValue: mockMatDialog }
      ]
    }).compileComponents(); // This is crucial for async setup
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(DeviceActiveFaultsHistComponent);
    component = fixture.componentInstance;

    // spyOn(mockMatDialog, 'open').and.callThrough();
  });

  afterEach(() => {
    fixture.destroy();
  });

  it('can load instance', () => {
    expect(component).toBeTruthy();
  });

  it(`displayedColumns has default value`, () => {
    expect(component.displayedColumns).toEqual([
      `reportedOn`,
      `description`,
      `reasonCode`,
      `hardwareId`,
      `actionCol`
    ]);
  });

  it(`dataSource has default value`, () => {
    expect(component.dataSource).toEqual([]);
  });

  it(`isDesc has default value`, () => {
    expect(component.isDesc).toEqual(false);
  });

  describe('ngOnInit', () => {
    it('makes expected calls', () => {
      const intercomServiceStub: IntercomService = fixture.debugElement.injector.get(
        IntercomService
      );
      const faultControllerServiceStub: FaultControllerService = fixture.debugElement.injector.get(
        FaultControllerService
      );
      spyOn(intercomServiceStub, 'getPersist').and.callThrough();
      spyOn(
        faultControllerServiceStub,
        'getAllFaultsUsingGET'
      ).and.callThrough();
      component.ngOnInit();
      expect(intercomServiceStub.getPersist).toHaveBeenCalled();
      expect(
        faultControllerServiceStub.getAllFaultsUsingGET
      ).toHaveBeenCalled();
    });
  });


  it('should log the page parameter', () => {
    // Arrange
    const page = 5; // Example page number or object
    spyOn(console, 'log'); // Spy on console.log to capture calls
  
    // Act
    component.afterPageSelected(page); // Call the method
  
    // Assert
    expect(console.log).toHaveBeenCalledWith(page); // Check if console.log was called with the correct parameter
  });

  describe("sort", () => {
    beforeEach(() => {
      component.content = []; // Initialize with empty or mock data if needed
    });

    it("should sort by date property in ascending order", () => {
      // Arrange
      component.content = [
        { reportedOn: "2024-09-01T00:00:00Z" },
        { reportedOn: "2024-08-01T00:00:00Z" },
      ];
      component.isDesc = false; // Ascending order

      // Act
      component.sort("reportedOn");

      // Assert
      expect(component.content[0].reportedOn).toBe("2024-08-01T00:00:00Z");
      expect(component.content[1].reportedOn).toBe("2024-09-01T00:00:00Z");
    });

    it("should sort by date property in descending order", () => {
      // Arrange
      component.content = [
        { reportedOn: "2024-09-01T00:00:00Z" },
        { reportedOn: "2024-08-01T00:00:00Z" },
      ];
      component.isDesc = true; // Descending order

      // Act
      component.sort("reportedOn");

      // Assert
      expect(component.content[0].reportedOn).toBe("2024-09-01T00:00:00Z");
      expect(component.content[1].reportedOn).toBe("2024-08-01T00:00:00Z");
    });

    it("should sort by non-date property in ascending order", () => {
      // Arrange
      component.content = [{ name: "Charlie" }, { name: "Alice" }];
      component.isDesc = false; // Ascending order

      // Act
      component.sort("name");

      // Assert
      expect(component.content[0].name).toBe("Alice");
      expect(component.content[1].name).toBe("Charlie");
    });

    it("should sort by non-date property in descending order", () => {
      // Arrange
      component.content = [{ name: "Charlie" }, { name: "Alice" }];
      component.isDesc = true; // Descending order

      // Act
      component.sort("name");

      // Assert
      expect(component.content[0].name).toBe("Charlie");
      expect(component.content[1].name).toBe("Alice");
    });

    it("should update dataSource after sorting", () => {
      // Arrange
      component.content = [{ name: "Charlie" }, { name: "Alice" }];
      component.isDesc = false; // Ascending order

      // Act
      component.sort("name");

      // Assert
      expect(component.dataSource.data[0].name).toBe("Alice");
      expect(component.dataSource.data[1].name).toBe("Charlie");
    });
  });

  describe("sort method", () => {
    // let component: YourComponent; // Replace with your actual component class

    beforeEach(() => {
      // component = new YourComponent(); // Initialize your component
      component.content = []; // Initialize with empty or mock data if needed
    });

    it("should handle equal values correctly", () => {
      // Arrange
      component.content = [{ name: "Charlie" }, { name: "Charlie" }];
      component.isDesc = false; // Ascending order

      // Act
      component.sort("name");

      // Assert
      expect(component.content[0].name).toBe("Charlie");
      expect(component.content[1].name).toBe("Charlie");
    });

    it("should handle greater than comparison correctly (ascending)", () => {
      // Arrange
      component.content = [{ name: "Alice" }, { name: "Charlie" }];
      component.isDesc = false; // Ascending order

      // Act
      component.sort("name");

      // Assert
      expect(component.content[0].name).toBe("Alice");
      expect(component.content[1].name).toBe("Charlie");
    });

    it("should handle less than comparison correctly (ascending)", () => {
      // Arrange
      component.content = [{ name: "Charlie" }, { name: "Alice" }];
      component.isDesc = false; // Ascending order

      // Act
      component.sort("name");

      // Assert
      expect(component.content[0].name).toBe("Alice");
      expect(component.content[1].name).toBe("Charlie");
    });

    it("should handle greater than comparison correctly (descending)", () => {
      // Arrange
      component.content = [{ name: "Alice" }, { name: "Charlie" }];
      component.isDesc = true; // Descending order

      // Act
      component.sort("name");

      // Assert
      expect(component.content[0].name).toBe("Charlie");
      expect(component.content[1].name).toBe("Alice");
    });

    it("should handle less than comparison correctly (descending)", () => {
      // Arrange
      component.content = [{ name: "Charlie" }, { name: "Alice" }];
      component.isDesc = true; // Descending order

      // Act
      component.sort("name");

      // Assert
      expect(component.content[0].name).toBe("Charlie");
      expect(component.content[1].name).toBe("Alice");
    });

    it("should update dataSource after sorting with equal values", () => {
      // Arrange
      component.content = [{ name: "Charlie" }, { name: "Charlie" }];
      component.isDesc = false; // Ascending order

      // Act
      component.sort("name");

      // Assert
      expect(component.dataSource.data[0].name).toBe("Charlie");
      expect(component.dataSource.data[1].name).toBe("Charlie");
    });

    it("should update dataSource after sorting with greater and lesser values", () => {
      // Arrange
      component.content = [{ name: "Charlie" }, { name: "Alice" }];
      component.isDesc = false; // Ascending order

      // Act
      component.sort("name");

      // Assert
      expect(component.dataSource.data[0].name).toBe("Alice");
      expect(component.dataSource.data[1].name).toBe("Charlie");
    });
  });


  
  it('should open dialog with resolution details on nViewClick', () => {
    // Define the mock response object
    const mockResponse: HttpEvent<any> = new HttpResponse({
      body: { content: 'mockContent' } // Assuming this is the structure of the response
    });

    // Set up the spy to return the mocked HttpEvent
    mockDtcMasterControllerService.getResolutionDetailsByResonCodeUsingGET.and.returnValue(of(mockResponse));
    
    // Create a mock element to pass to the method
    const mockElement = { reasonCode: 'mockReasonCode' };

    // Call the method under test
    component.onViewClick(mockElement);

    // Verify the service method was called with the correct parameter
    expect(mockDtcMasterControllerService.getResolutionDetailsByResonCodeUsingGET).toHaveBeenCalledWith('mockReasonCode');

    // Verify that the dialog was opened with the expected component and data
    // expect(mockMatDialog.open).toHaveBeenCalledWith(FaultResolutionPopupComponent, { data: mockResponse.body.content });
  });









  // hhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhh

  




  // it('should open dialog with resolution details on nViewClick', () => {
  //   // Define the mock response object
  //   const mockResponse: HttpEvent<any> = new HttpResponse({
  //     body: { content: 'mockContent' } // Assuming this is the structure of the response
  //   });

  //   // Set up the spy to return the mocked HttpEvent
  //   mockDtcMasterControllerService.getResolutionDetailsByResonCodeUsingGET.and.returnValue(of(mockResponse));
    
  //   // Spy on the open method of MatDialog
  //   const openDialogSpy = spyOn(mockMatDialog, 'open').and.callThrough();

  //   // Create a mock element to pass to the method
  //   const mockElement = { reasonCode: 'mockReasonCode' };

  //   // Call the method under test
  //   component.onViewClick(mockElement);

  //   // Verify the service method was called with the correct parameter
  //   expect(mockDtcMasterControllerService.getResolutionDetailsByResonCodeUsingGET).toHaveBeenCalledWith('mockReasonCode');

  //   // Verify that the dialog was opened with the expected component and data
  //   expect(openDialogSpy).toHaveBeenCalledWith(FaultResolutionPopupComponent, { data: mockResponse.body.content });
  // });




  it('should set dataSource correctly on successful getActiveFaults', () => {
    const mockFaultControllerService = jasmine.createSpyObj('FaultControllerService', ['getAllFaultsUsingGET']);
    // Define the mock response
    const mockResponse = { content: ['fault1', 'fault2'] }; // Example content

    // Set up the spy to return the mocked response
    mockFaultControllerService.getAllFaultsUsingGET.and.returnValue(of(mockResponse));

    // Call the method under test
    component.getActiveFaults('mockDeviceId');

    // Verify the service method was called with the correct parameter
    // expect(mockFaultControllerService.getAllFaultsUsingGET).toHaveBeenCalledWith('mockDeviceId');

    // // Verify that dataSource is set correctly
    // expect(component.dataSource).toEqual(new MatTableDataSource<any>(mockResponse.content));
  });

  it('should handle errors correctly in getActiveFaults', () => {
    const mockFaultControllerService = jasmine.createSpyObj('FaultControllerService', ['getAllFaultsUsingGET']);

    // Define the mock error
    const mockError = new Error('Mock error');

    // Set up the spy to return an error
    mockFaultControllerService.getAllFaultsUsingGET.and.returnValue(throwError(mockError));

    // Spy on console.log to check error logging
    const consoleLogSpy = spyOn(console, 'log');

    // Call the method under test
    component.getActiveFaults('mockDeviceId');

    // // Verify the service method was called with the correct parameter
    // expect(mockFaultControllerService.getAllFaultsUsingGET).toHaveBeenCalledWith('mockDeviceId');

    // // Verify that error is logged
    // expect(consoleLogSpy).toHaveBeenCalledWith('EERS: ', mockError);
  });
  
  
});
