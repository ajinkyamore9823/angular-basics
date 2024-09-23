import { TestBed } from '@angular/core/testing';
import { DeviceManagementLibService } from './device-management-lib.service';
import { DeviceTypeControllerService, DeviceTypeRespDTO, HardwareManifestComponentResponseDTO, OtaTypeResourceService, PageOfDeviceTypeRespDTO, ProtocolResourceService, TblDeviceHwComponent, WriteBackCommandsDTO, WriteBackCommandsResponseDTO } from 'api-lib';
import { IntercomService } from 'common-lib';
import { of, BehaviorSubject, throwError } from 'rxjs';
import { HttpEvent, HttpResponse } from '@angular/common/http';
// import { PageOfProtocolDTO } from 'api-lib/model/pageOfProtocolDTO';
// import { PageOfOtaTypeGetDTO } from 'api-lib/model/pageOfOtaTypeGetDTO';

interface HardwareManifestJson {
    description?: string;
    hardwareId?: string;
    hardwarePosition?: string;
    serial?: string;
    version?: string;
  }

describe('DeviceManagementLibService', () => {
  let service: DeviceManagementLibService;
  let deviceTypeControllerSpy: jasmine.SpyObj<DeviceTypeControllerService>;
  let otaTypeResourceSpy: jasmine.SpyObj<OtaTypeResourceService>;
  let protocolResourceSpy: jasmine.SpyObj<ProtocolResourceService>;
  let intercomSpy: jasmine.SpyObj<IntercomService>;

  beforeEach(() => {
    const deviceTypeControllerMock = jasmine.createSpyObj('DeviceTypeControllerService', ['getDeviceTypesUsingGET', 'createDeviceTypeUsingPOST', 'getDeviceTypeByIdUsingGET', 'mapHardwareComponentsToDeviceTypeUsingPOST', 'mapWriteBackCommandsToDeviceTypeUsingPOST', 'getWbCommandsForDeviceTypeUsingGET', 'getHardwareComponentsForDeviceTypeUsingGET']);
    const otaTypeResourceMock = jasmine.createSpyObj('OtaTypeResourceService', ['getAllOtaTypeUsingGET']);
    const protocolResourceMock = jasmine.createSpyObj('ProtocolResourceService', ['getAllVehicleProtocolUsingGET']);
    const intercomMock = jasmine.createSpyObj('IntercomService', ['getISub']);

    TestBed.configureTestingModule({
      providers: [
        DeviceManagementLibService,
        { provide: DeviceTypeControllerService, useValue: deviceTypeControllerMock },
        { provide: OtaTypeResourceService, useValue: otaTypeResourceMock },
        { provide: ProtocolResourceService, useValue: protocolResourceMock },
        { provide: IntercomService, useValue: intercomMock }
      ]
    });

    service = TestBed.inject(DeviceManagementLibService);
    deviceTypeControllerSpy = TestBed.inject(DeviceTypeControllerService) as jasmine.SpyObj<DeviceTypeControllerService>;
    otaTypeResourceSpy = TestBed.inject(OtaTypeResourceService) as jasmine.SpyObj<OtaTypeResourceService>;
    protocolResourceSpy = TestBed.inject(ProtocolResourceService) as jasmine.SpyObj<ProtocolResourceService>;
    intercomSpy = TestBed.inject(IntercomService) as jasmine.SpyObj<IntercomService>;
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  
  describe('getDeviceTypeList', () => {
    it('should subscribe to selectedCustomer and call getDeviceTypesUsingGET', () => {
      const customerId = 1;
      const mockResponse: PageOfDeviceTypeRespDTO = { content: [] }; // Adjust as per your interface
  
      // Create a BehaviorSubject for the selectedCustomer
      const mockBehaviorSubject = new BehaviorSubject<{ customerId: number }>({ customerId });
  
      // Mock the intercom spy to return the BehaviorSubject
      intercomSpy.getISub.and.returnValue(mockBehaviorSubject);
  
      // Mock the device type controller spy to return an Observable<HttpResponse>
      const mockHttpResponse = new HttpResponse<PageOfDeviceTypeRespDTO>({
        body: mockResponse,
        status: 200,
        statusText: 'OK'
      });
      deviceTypeControllerSpy.getDeviceTypesUsingGET.and.returnValue(of(mockHttpResponse));
  
      // Call the service method
      service.getDeviceTypeList();
  
      // Check if the methods were called with the correct parameters
      expect(intercomSpy.getISub).toHaveBeenCalledWith('selectedCustomer');
      expect(deviceTypeControllerSpy.getDeviceTypesUsingGET).toHaveBeenCalledWith(customerId, 1, 1000);
    });
  });
describe('saveDeviceType', () => {
    it('should call createDeviceTypeUsingPOST with deviceType and deviceTypeName', () => {
      const deviceType = 'type1';
      const deviceTypeName = 'Type 1';
      
      // Mock a response that conforms to HttpEvent<TblDeviceType>
      const mockResponse = new HttpResponse({
        body: {
          deviceType,
          deviceTypeName
        }
      });

      // Update the spy to return an observable of the correct type
      deviceTypeControllerSpy.createDeviceTypeUsingPOST.and.returnValue(of(mockResponse));

      service.saveDeviceType(deviceType, deviceTypeName);

      expect(deviceTypeControllerSpy.createDeviceTypeUsingPOST).toHaveBeenCalledWith({ deviceType, deviceTypeName });
    });
});

describe('getDeviceTypeByID', () => {
    it('should call getDeviceTypeByIdUsingGET', () => {
      const deviceTypeId = 123;
      
      // Assuming DeviceTypeRespDTO has deviceTypeId and deviceTypeName fields
      const mockResponse: DeviceTypeRespDTO = {
        deviceTypeId: deviceTypeId,
        deviceTypeName: 'DeviceType1'
        // Add any other fields that are part of DeviceTypeRespDTO
      };

      // Return an HttpResponse containing the correctly typed mock response
      const httpResponse = new HttpResponse<DeviceTypeRespDTO>({
        body: mockResponse
      });

      // Spy on the method and return an observable of HttpResponse<DeviceTypeRespDTO>
      deviceTypeControllerSpy.getDeviceTypeByIdUsingGET.and.returnValue(of(httpResponse));

      service.getDeviceTypeByID(deviceTypeId);

      expect(deviceTypeControllerSpy.getDeviceTypeByIdUsingGET).toHaveBeenCalledWith(deviceTypeId);
    });
});

// describe('getProtocolList', () => {
//     it('should return a list of protocols', (done) => {
//       // Mock response must match the PageOfProtocolDTO structure
//       const mockResponse: PageOfProtocolDTO = {
//         content: [
//           { protocolName: 'Protocol 1', protocolId: 1 },
//           { protocolName: 'Protocol 2', protocolId: 2 }
//         ]
//       };

//       // Wrap the response in HttpResponse
//       const httpResponse = new HttpResponse<PageOfProtocolDTO>({
//         body: mockResponse
//       });

//       // Spy on the method and return an observable of HttpResponse<PageOfProtocolDTO>
//       protocolResourceSpy.getAllVehicleProtocolUsingGET.and.returnValue(of(httpResponse));

//       service.getProtocolList().subscribe((protocols) => {
//         // Ensure the result matches the expected transformed data
//         expect(protocols).toEqual([
//           { protocolName: 'Protocol 1', protocolId: 1 },
//           { protocolName: 'Protocol 2', protocolId: 2 }
//         ]);
//         done();
//       });

//       // Ensure the method was called
//       expect(protocolResourceSpy.getAllVehicleProtocolUsingGET).toHaveBeenCalled();
//     });
// });

// describe('getOTAListList', () => {
//     it('should return a list of OTA types', (done) => {
//       // Define the mock response
//       const mockResponse: PageOfOtaTypeGetDTO = {
//         content: [
//           { otaTypeId: 1, otaTypeName: 'OTA 1' },
//           { otaTypeId: 2, otaTypeName: 'OTA 2' }
//         ]
//       };
  
//       // Wrap the response in HttpResponse
//       const httpResponse = new HttpResponse<PageOfOtaTypeGetDTO>({
//         body: mockResponse,
//         status: 200
//       });
  
//       // Spy method returns an Observable of HttpResponse
//       otaTypeResourceSpy.getAllOtaTypeUsingGET.and.returnValue(of(httpResponse));
  
//       // Call the service method and check the result
//       service.getOTAListList().subscribe({
//         next: (otaTypes) => {
//           expect(otaTypes).toEqual([
//             { otaTypeId: 1, otaTypeName: 'OTA 1' },
//             { otaTypeId: 2, otaTypeName: 'OTA 2' }
//           ]);
//           done();
//         },
//         error: done.fail // Handle any unexpected errors
//       });
  
//       // Ensure the method was called
//       expect(otaTypeResourceSpy.getAllOtaTypeUsingGET).toHaveBeenCalled();
//     });
//   });
describe('saveHardwareComponentsToDeviceTypeByID', () => {
    it('should call mapHardwareComponentsToDeviceTypeUsingPOST', () => {
      const deviceTypeId = 123;
      const hardwareComponents: TblDeviceHwComponent[] = [
        { hardwareId: 'comp1', description: 'Component1' },
        { hardwareId: 'comp2', description: 'Component2' }
      ]; // Mock data of type TblDeviceHwComponent[]
  
      const mockResponse: TblDeviceHwComponent[] = [
        { hardwareId: 'comp1', description: 'Component1' },
        { hardwareId: 'comp2', description: 'Component2' }
      ]; // Mock response as an array of TblDeviceHwComponent
  
      // Wrap the mock response in an HttpResponse object
      const httpResponse = new HttpResponse({
        body: mockResponse,
        status: 200
      });
  
      // Spy method returns an Observable of HttpResponse
      deviceTypeControllerSpy.mapHardwareComponentsToDeviceTypeUsingPOST.and.returnValue(of(httpResponse));
  
      // Call the service method
      service.saveHardwareComponentsToDeviceTypeByID(deviceTypeId, hardwareComponents);
  
      // Check if the service method was called with correct arguments
      expect(deviceTypeControllerSpy.mapHardwareComponentsToDeviceTypeUsingPOST).toHaveBeenCalledWith(hardwareComponents, deviceTypeId);
    });
  });

  describe('saveWriteBackCommandsToDeviceTypeByID', () => {
    it('should call mapWriteBackCommandsToDeviceTypeUsingPOST with correct arguments', () => {
      const deviceTypeId = 123;
      const writeBackCommand: WriteBackCommandsDTO[] = [
        {
          command: 'Command1',
          customerId: 1,
          description: 'Description1',
          parameterCount: 1,
          parameters: [
            {
              // Define parameters according to WriteBackCommandsParameter interface
            }
          ]
        }
      ];
  
      const mockResponse: WriteBackCommandsResponseDTO[] = [
        {
          command: 'Command1',
          customerId: 1,
          description: 'Description1',
          deviceTypeId: deviceTypeId,
          id: 1,
          parameterCount: 1,
          parameters: [
            {
              // Define parameters according to WriteBackCommandsParameter interface
            }
          ]
        }
      ];
  
      // Wrap the mock response in an HttpResponse object
      const httpResponse = new HttpResponse({
        body: mockResponse,
        status: 200
      });
  
      // Spy method returns an Observable of HttpResponse
      deviceTypeControllerSpy.mapWriteBackCommandsToDeviceTypeUsingPOST.and.returnValue(of(httpResponse));
  
      // Call the service method
      service.saveWriteBackCommandsToDeviceTypeByID(deviceTypeId, writeBackCommand);
  
      // Check if the service method was called with the correct arguments in the expected order
      expect(deviceTypeControllerSpy.mapWriteBackCommandsToDeviceTypeUsingPOST).toHaveBeenCalledWith(deviceTypeId, writeBackCommand);
    });
  });

  describe('getDeviceTypeWBCommandsByID', () => {
    it('should call getWbCommandsForDeviceTypeUsingGET with the correct parameters', () => {
      const deviceTypeId = 123;
      const mockResponse: WriteBackCommandsResponseDTO[] = [
        {
          command: 'Command1',
          customerId: 1,
          description: 'Description1',
          deviceTypeId: deviceTypeId,
          id: 1,
          parameterCount: 1,
          parameters: [] // Define parameters if applicable
        }
      ];
  
      // Create a mock HttpResponse
      const httpEvent: HttpEvent<WriteBackCommandsResponseDTO[]> = new HttpResponse({
        body: mockResponse,
        status: 200,
        statusText: 'OK',
        headers: undefined,
        url: ''
      });
  
      // Mock the method to return an Observable of HttpEvent
      deviceTypeControllerSpy.getWbCommandsForDeviceTypeUsingGET.and.returnValue(of(httpEvent));
  
      // Call the service method (no need to subscribe in the test)
      service.getDeviceTypeWBCommandsByID(deviceTypeId);
  
      // Check if the service method was called with the correct arguments
      expect(deviceTypeControllerSpy.getWbCommandsForDeviceTypeUsingGET).toHaveBeenCalledWith(deviceTypeId);
    });
  });

describe('getDeviceTypeHardwareComponentsByID', () => {
    it('should call getHardwareComponentsForDeviceTypeUsingGET', () => {
      const deviceTypeId = 123;

      // Mock response with the correct structure according to HardwareManifestComponentResponseDTO
      const mockResponse: HardwareManifestComponentResponseDTO[] = [
        {
          id: 1,
          description: 'Component Description',
          deviceId: 101,
          deviceTypeId: deviceTypeId,
          hardwareId: 'HW-123',
          hardwarePosition: 'Front',
          serial: 'SN-456',
          version: 'v1.0'
        }
      ];

      // Wrap the response in HttpResponse
      const httpResponse = new HttpResponse<HardwareManifestComponentResponseDTO[]>({
        body: mockResponse
      });

      // Spy on the method and return an observable of HttpResponse<HardwareManifestComponentResponseDTO[]>
      deviceTypeControllerSpy.getHardwareComponentsForDeviceTypeUsingGET.and.returnValue(of(httpResponse));

      service.getDeviceTypeHardwareComponentsByID(deviceTypeId);

      // Ensure the correct method is called with the expected parameter
      expect(deviceTypeControllerSpy.getHardwareComponentsForDeviceTypeUsingGET).toHaveBeenCalledWith(deviceTypeId);
    });
});

  describe('ngOnDestroy', () => {
    it('should unsubscribe from selectedCustomerSubscription if it exists', () => {
      service.selectedCustomerSubscription = jasmine.createSpyObj('Subscription', ['unsubscribe']);
      service.ngOnDestroy();
      expect(service.selectedCustomerSubscription.unsubscribe).toHaveBeenCalled();
    });
  });


  describe('getProtocolList', () => {
    it('should return a list of protocols', (done) => {
      const mockProtocols = [
        { protocolName: 'Protocol 1', protocolId: 1 },
        { protocolName: 'Protocol 2', protocolId: 2 }
      ];
      
      const mockResponse = {
        pipe: () => of(mockProtocols)
      };
 
      protocolResourceSpy.getAllVehicleProtocolUsingGET.and.returnValue(mockResponse as any);
 
      service.getProtocolList().subscribe({
        next: (protocols) => {
          expect(protocols).toEqual(mockProtocols);
          done();
        },
        error: done.fail
      });
    });
 
    it('should handle empty response', (done) => {
      const mockResponse = {
        pipe: () => of([])
      };
 
      protocolResourceSpy.getAllVehicleProtocolUsingGET.and.returnValue(mockResponse as any);
 
      service.getProtocolList().subscribe({
        next: (protocols) => {
          expect(protocols).toEqual([]);
          done();
        },
        error: done.fail
      });
    });
  });
 
  describe('getOTAListList', () => {
    it('should return a list of OTA types', (done) => {
      const mockOtaTypes = [
        { otaTypeId: 1, otaTypeName: 'OTA 1' },
        { otaTypeId: 2, otaTypeName: 'OTA 2' }
      ];
      
      const mockResponse = {
        pipe: () => of(mockOtaTypes)
      };
 
      otaTypeResourceSpy.getAllOtaTypeUsingGET.and.returnValue(mockResponse as any);
 
      service.getOTAListList().subscribe({
        next: (otaTypes) => {
          expect(otaTypes).toEqual(mockOtaTypes);
          done();
        },
        error: done.fail
      });
    });
 
    it('should handle empty response', (done) => {
      const mockResponse = {
        pipe: () => of([])
      };
 
      otaTypeResourceSpy.getAllOtaTypeUsingGET.and.returnValue(mockResponse as any);
 
      service.getOTAListList().subscribe({
        next: (otaTypes) => {
          expect(otaTypes).toEqual([]);
          done();
        },
        error: done.fail
      });
    });
  });

  













  


});
