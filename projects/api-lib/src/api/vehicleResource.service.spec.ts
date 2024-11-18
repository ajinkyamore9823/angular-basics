import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { VehicleResourceService } from './vehicleResource.service';
import { Configuration } from '../configuration';
// import { VehicleDTO, TblVehicle, VehicleResponseDTO, TblVehicleType, VehicleUpdateDTO, PageOfVehicleFaultStatus, VehicleFilterResponseDTO, VehicleComponentStatusDTO, Resource } from '../model/models';
import { VehicleDTO } from '../model/vehicleDTO';
import { TblVehicle } from '../model/tblVehicle';
import { VehicleResponseDTO } from '../model/vehicleResponseDTO';
import { TblVehicleType } from '../model/tblVehicleType';
import { VehicleUpdateDTO } from 'api-lib/model/vehicleUpdateDTO';
import { PageOfVehicleFaultStatus } from '../model/pageOfVehicleFaultStatus';
import { VehicleFilterResponseDTO } from '../model/vehicleFilterResponseDTO';
import { VehicleComponentStatusDTO } from '../model/vehicleComponentStatusDTO';
import { Resource } from '../model/resource';

describe('VehicleResourceService', () => {
  let service: VehicleResourceService;
  let httpMock: HttpTestingController;
  let configMock: jasmine.SpyObj<Configuration>;

  beforeEach(() => {
    configMock = jasmine.createSpyObj('Configuration', ['selectHeaderAccept', 'selectHeaderContentType']);
    configMock.basePath = 'http://example.com/vehicles-services';

    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [
        VehicleResourceService,
        { provide: Configuration, useValue: configMock },

      ]
    });
    service = TestBed.inject(VehicleResourceService);
    httpMock = TestBed.inject(HttpTestingController);

    (service as any).configuration = configMock;
    (service as any).basePath = configMock.basePath;
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  describe('createVehicleUsingPOST', () => {
    it('should send a POST request with correct parameters', () => {
      const mockVehicleDTO: VehicleDTO = { vehicleId: 1, registrationNo: 'ABC123' };
      const mockResponse: TblVehicle = { vehicleId: 1, registrationNo: 'ABC123' };

      service.createVehicleUsingPOST(mockVehicleDTO).subscribe(response => {
        expect(response).toEqual(mockResponse);
      });

      const req = httpMock.expectOne(request => 
        request.method === 'POST' && 
        request.url.includes('/api/v1/vehicle/')
      );
      expect(req.request.body).toEqual(mockVehicleDTO);
      req.flush(mockResponse);
    });
  });

  describe('deleteUsingDELETE', () => {
    it('should send a DELETE request with correct parameters', () => {
      const mockRegistrationNo = 'ABC123';
      const mockResponse: VehicleResponseDTO = { vehicleId: 1 };

      service.deleteUsingDELETE(mockRegistrationNo).subscribe(response => {
        expect(response).toEqual(mockResponse);
      });

      const req = httpMock.expectOne(request => 
        request.method === 'DELETE' && 
        request.url.includes(`/api/v1/vehicle/vehicleRegistrationNo/${mockRegistrationNo}`)
      );
      req.flush(mockResponse);
    });
  });

  describe('getActiveVehiclesByVehicleIdListUsingGET', () => {
    it('should send a GET request with correct parameters', (done) => {
      const mockVehicleIdList = '1,2,3';
      const mockResponse: VehicleResponseDTO[] = [{ vehicleId: 1 }, { vehicleId: 2 }, { vehicleId: 3 }];
  
      service.getActiveVehiclesByVehicleIdListUsingGET(mockVehicleIdList).subscribe(
        response => {
          expect(response).toEqual(mockResponse);
          done();
        },
        error => {
          done.fail(error);
        }
      );
  
      const requests = httpMock.match((req) => 
        req.method === 'GET' && 
        req.url.endsWith(`/api/v1/vehicle/vehicleIdList/${encodeURIComponent(mockVehicleIdList)}`)
      );
  
      expect(requests.length).toBe(1, 'Expected one request');
      if (requests.length === 1) {
        const req = requests[0];
        expect(req.request.method).toBe('GET');
        req.flush(mockResponse);
      } else {
        done.fail('No matching request found');
      }
    });
  });

  describe('getActiveVehiclesByRegNumberUsingGET', () => {
    it('should send a GET request with correct parameters', () => {
      const mockRegistrationNo = 'ABC123';
      const mockResponse: VehicleResponseDTO = { vehicleId: 1 };

      service.getActiveVehiclesByRegNumberUsingGET(mockRegistrationNo).subscribe(response => {
        expect(response).toEqual(mockResponse);
      });

      const req = httpMock.expectOne(request => 
        request.method === 'GET' && 
        request.url.includes(`/api/v1/vehicle/vehicleRegistrationNo/${mockRegistrationNo}`)
      );
      req.flush(mockResponse);
    });
  });

  describe('getAllActiveVehiclesUsingGET', () => {
    it('should send a GET request with correct parameters', () => {
      const mockResponse: VehicleResponseDTO[] = [{ vehicleId: 1 }, { vehicleId: 2 }];

      service.getAllActiveVehiclesUsingGET().subscribe(response => {
        expect(response).toEqual(mockResponse);
      });

      const req = httpMock.expectOne(request => 
        request.method === 'GET' && 
        request.url.includes('/api/v1/vehicle/activeVehicles')
      );
      req.flush(mockResponse);
    });
  });

  describe('getAllVehicleTypesUsingGET', () => {
    it('should send a GET request with correct parameters', () => {
      const mockResponse: TblVehicleType[] = [{ vehicleTypeId: 1, vehicleType: 'Car' }];

      service.getAllVehicleTypesUsingGET().subscribe(response => {
        expect(response).toEqual(mockResponse);
      });

      const req = httpMock.expectOne(request => 
        request.method === 'GET' && 
        request.url.includes('/api/v1/vehicle/vehicleTypes/')
      );
      req.flush(mockResponse);
    });
  });

  describe('getAllVehiclesUsingGET', () => {
    it('should send a GET request with correct parameters', () => {
      const mockResponse: VehicleResponseDTO[] = [{ vehicleId: 1 }, { vehicleId: 2 }];

      service.getAllVehiclesUsingGET().subscribe(response => {
        expect(response).toEqual(mockResponse);
      });

      const req = httpMock.expectOne(request => 
        request.method === 'GET' && 
        request.url.includes('/api/v1/vehicle/old/')
      );
      req.flush(mockResponse);
    });
  });

  describe('getAllVehiclesViewsUsingGET', () => {
    it('should send a GET request with correct parameters', () => {
      const mockResponse: VehicleResponseDTO[] = [{ vehicleId: 1 }, { vehicleId: 2 }];

      service.getAllVehiclesViewsUsingGET().subscribe(response => {
        expect(response).toEqual(mockResponse);
      });

      const req = httpMock.expectOne(request => 
        request.method === 'GET' && 
        request.url.includes('/api/v1/vehicle/')
      );
      req.flush(mockResponse);
    });
  });

  // describe('getVehicleUsingGET', () => {
  //   it('should send a GET request with correct parameters', () => {
  //     const mockResponse: TblVehicle[] = [{ vehicleId: 1, registrationNo: 'ABC123' }];

  //     service.getVehicleUsingGET().subscribe(response => {
  //       expect(response).toEqual(mockResponse);
  //     });

  //     const req = httpMock.expectOne(request => 
  //       request.method === 'GET' && 
  //       request.url.includes('/api/v1/vehicle/get') &&
  //       request.params.get('sortByFaultStatus') === 'desc'
  //     );
  //     req.flush(mockResponse);
  //   });
  // });

  describe('getVehicleViewDTOUsingGET', () => {
    it('should send a GET request with correct parameters', () => {
      const mockResponse: VehicleResponseDTO[] = [{ vehicleId: 1 }, { vehicleId: 2 }];

      service.getVehicleViewDTOUsingGET().subscribe(response => {
        expect(response).toEqual(mockResponse);
      });

      const req = httpMock.expectOne(request => 
        request.method === 'GET' && 
        request.url.includes('/api/v1/vehicle/view/')
      );
      req.flush(mockResponse);
    });
  });

  describe('getVehicleViewUsingGET', () => {
    it('should send a GET request with correct parameters', () => {
      const mockResponse: any[] = [{ vehicleId: 1, registrationNo: 'ABC123' }];

      service.getVehicleViewUsingGET().subscribe(response => {
        expect(response).toEqual(mockResponse);
      });

      const req = httpMock.expectOne(request => 
        request.method === 'GET' && 
        request.url.includes('/api/v1/vehicle/vehicleView/')
      );
      req.flush(mockResponse);
    });
  });

  describe('getVehiclesByCustomFilterUsingGET', () => {
    it('should send a GET request with correct parameters', () => {
      const mockResponse: VehicleResponseDTO[] = [{ vehicleId: 1 }, { vehicleId: 2 }];

      service.getVehiclesByCustomFilterUsingGET().subscribe(response => {
        expect(response).toEqual(mockResponse);
      });

      const req = httpMock.expectOne(request => 
        request.method === 'GET' && 
        request.url.includes('/api/v1/vehicle/getVehiclesByCustomFilter')
      );
      req.flush(mockResponse);
    });
  });

  describe('getVehiclesByVehicleTypeIdUsingGET', () => {
    it('should send a GET request with correct parameters', () => {
      const mockVehicleTypeId = 1;
      const mockResponse: VehicleResponseDTO[] = [{ vehicleId: 1 }, { vehicleId: 2 }];

      service.getVehiclesByVehicleTypeIdUsingGET(mockVehicleTypeId).subscribe(response => {
        expect(response).toEqual(mockResponse);
      });

      const req = httpMock.expectOne(request => 
        request.method === 'GET' && 
        request.url.includes(`/api/v1/vehicle/vehicleTypes/${mockVehicleTypeId}`)
      );
      req.flush(mockResponse);
    });
  });

  describe('getVehiclesByVinUsingGET', () => {
    it('should send a GET request with correct parameters', () => {
      const mockVin = 'ABC123456789';
      const mockResponse: VehicleResponseDTO = { vehicleId: 1 };

      service.getVehiclesByVinUsingGET(mockVin).subscribe(response => {
        expect(response).toEqual(mockResponse);
      });

      const req = httpMock.expectOne(request => 
        request.method === 'GET' && 
        request.url.includes(`/api/v1/vehicle/vin/${mockVin}`)
      );
      req.flush(mockResponse);
    });
  });

  describe('getVehiclesbyMakeandModelUsingGET', () => {
    it('should send a GET request with correct parameters', () => {
      const mockMake = 'Toyota';
      const mockModel = 'Corolla';
      const mockResponse: VehicleResponseDTO[] = [{ vehicleId: 1 }, { vehicleId: 2 }];

      service.getVehiclesbyMakeandModelUsingGET(mockMake, mockModel).subscribe(response => {
        expect(response).toEqual(mockResponse);
      });

      const req = httpMock.expectOne(request => 
        request.method === 'GET' && 
        request.url.includes('/api/v1/vehicle/getVehiclesbyMakeandModel') &&
        request.params.get('make') === mockMake &&
        request.params.get('model') === mockModel
      );
      req.flush(mockResponse);
    });
  });

  describe('updateVehicleUsingPUT', () => {
    it('should send a PUT request with correct parameters', () => {
      const mockImage = new Blob(['test'], { type: 'image/jpeg' });
      const mockVehicleId = 1;
      const mockResponse: TblVehicle = { vehicleId: 1, registrationNo: 'ABC123' };

      service.updateVehicleUsingPUT(mockImage, mockVehicleId).subscribe(response => {
        expect(response).toEqual(mockResponse);
      });

      const req = httpMock.expectOne(request => 
        request.method === 'PUT' && 
        request.url.includes(`/api/v1/vehicle/UpdateAssetImages/${mockVehicleId}`)
      );
      expect(req.request.body instanceof FormData).toBeTruthy();
      req.flush(mockResponse);
    });
  });

  describe('updateVehicleUsingPUT1', () => {
    it('should send a PUT request with correct parameters', () => {
      const mockVehicleUpdateDTO: VehicleUpdateDTO = {
        vehicleId: 1,
        vin: 'ABC123',
        registrationNo: 'XYZ789',
        vehicleType: 'Car',
        vehicleMake: 'Toyota',
        vehicleModel: 'Corolla',
        vehicleMfrName: 'Toyota',
        packageId: 1,
        currentTitle: 'Current',
        currentVersion: '1.0',
        availableTitle: 'Available',
        availableVersion: '2.0',
        updateStatus: 'Pending',
        expiryOn: new Date()
      };
      const mockVehicleId = 1;
      const mockResponse: TblVehicle = { vehicleId: 1, registrationNo: 'XYZ789' };

      service.updateVehicleUsingPUT1(mockVehicleUpdateDTO, mockVehicleId).subscribe(response => {
        expect(response).toEqual(mockResponse);
      });

      const req = httpMock.expectOne(request => 
        request.method === 'PUT' && 
        request.url.includes(`/api/v1/vehicle/${mockVehicleId}`)
      );
      expect(req.request.body).toEqual(mockVehicleUpdateDTO);
      req.flush(mockResponse);
    });
  });
  describe('getAllVehicleDetailsUsingGET', () => {
    it('should send a GET request with correct parameters', () => {
      const mockCustomerId = 1;
      const mockResponse: PageOfVehicleFaultStatus = {
        content: [],
        totalElements: 0,
        totalPages: 0,
        size: 10,
        number: 0
      };
  
      service.getAllVehicleDetailsUsingGET(mockCustomerId).subscribe(response => {
        expect(response).toEqual(mockResponse);
      });
  
      const req = httpMock.expectOne(request => 
        request.method === 'GET' && 
        request.url.includes('/api/v1/vehicle/getAllVehicles') &&
        request.params.get('customerId') === mockCustomerId.toString()
      );
      req.flush(mockResponse);
    });
  
    it('should include optional parameters in the request', () => {
      const mockCustomerId = 1;
      const mockBrandNames = ['Toyota', 'Honda'];
      const mockFleetId = 2;
      const mockFuelTypeName = 'Gasoline';
      const mockPage = 0;
      const mockSearch = 'test';
      const mockSize = 10;
      const mockSort = ['id,asc'];
      const mockVehicleType = 'Car';
  
      service.getAllVehicleDetailsUsingGET(
        mockCustomerId,
        mockBrandNames,
        mockFleetId,
        mockFuelTypeName,
        mockPage,
        mockSearch,
        mockSize,
        mockSort,
        mockVehicleType
      ).subscribe();
  
      const req = httpMock.expectOne(request => {
        return request.method === 'GET' && 
               request.url.includes('/api/v1/vehicle/getAllVehicles') &&
               request.params.get('customerId') === mockCustomerId.toString() &&
               request.params.getAll('brandNames').join(',') === mockBrandNames.join(',') &&
               request.params.get('fleetId') === mockFleetId.toString() &&
               request.params.get('fuelTypeName') === mockFuelTypeName &&
               request.params.get('page') === mockPage.toString() &&
               request.params.get('search') === mockSearch &&
               request.params.get('size') === mockSize.toString() &&
               request.params.getAll('sort').join(',') === mockSort.join(',') &&
               request.params.get('vehicleType') === mockVehicleType;
      });
  
      expect(req.request.method).toBe('GET');
      req.flush({});
    });
  });

  describe('getFilteredDropdownDataUsingGET', () => {
    it('should send a GET request with correct parameters', () => {
      const mockCustomerId = 1;
      const mockResponse: VehicleFilterResponseDTO = {
        brands: ['Toyota', 'Honda'],
        fuelTypes: ['Gasoline', 'Diesel'],
        vehicleTypes: ['Car', 'Truck']
      };

      service.getFilteredDropdownDataUsingGET(mockCustomerId).subscribe(response => {
        expect(response).toEqual(mockResponse);
      });

      const req = httpMock.expectOne(request => 
        request.method === 'GET' && 
        request.url.includes(`/api/v1/vehicle/filter-dropdown/${mockCustomerId}`)
      );
      req.flush(mockResponse);
    });

    it('should include optional parameters in the request', () => {
      const mockCustomerId = 1;
      const mockBrands = 'Toyota,Honda';
      const mockFuelType = 'Gasoline';
      const mockVehicleType = 'Car';

      service.getFilteredDropdownDataUsingGET(mockCustomerId, mockBrands, mockFuelType, mockVehicleType).subscribe();

      const req = httpMock.expectOne(request => 
        request.method === 'GET' && 
        request.url.includes(`/api/v1/vehicle/filter-dropdown/${mockCustomerId}`) &&
        request.params.get('brands') === mockBrands &&
        request.params.get('fuelType') === mockFuelType &&
        request.params.get('vehicleType') === mockVehicleType
      );
      req.flush({});
    });
  });

  describe('getVehicleComponentsByVehicleIdUsingGET', () => {
    it('should send a GET request with correct parameters', () => {
      const mockCustomerId = 1;
      const mockVehicleId = 2;
      const mockResponse: VehicleComponentStatusDTO = {
        badComponentsCount: 1,
        criticalComponentsCount: 0,
        goodComponentsCount: 5,
        okComponentsCount: 2,
        componentDetailsDTO: []
      };

      service.getVehicleComponentsByVehicleIdUsingGET(mockCustomerId, mockVehicleId).subscribe(response => {
        expect(response).toEqual(mockResponse);
      });

      const req = httpMock.expectOne(request => 
        request.method === 'GET' && 
        request.url.includes(`/api/v1/vehicle/${mockVehicleId}/components`) &&
        request.params.get('customerId') === mockCustomerId.toString()
      );
      req.flush(mockResponse);
    });

    it('should include optional parameters in the request', () => {
      const mockCustomerId = 1;
      const mockVehicleId = 2;
      const mockLimit = 10;
      const mockSortType = 'ASC';
      const mockStatusFilter = 'GOOD';

      service.getVehicleComponentsByVehicleIdUsingGET(
        mockCustomerId,
        mockVehicleId,
        mockLimit,
        mockSortType,
        mockStatusFilter
      ).subscribe();

      const req = httpMock.expectOne(request => 
        request.method === 'GET' && 
        request.url.includes(`/api/v1/vehicle/${mockVehicleId}/components`) &&
        request.params.get('customerId') === mockCustomerId.toString() &&
        request.params.get('limit') === mockLimit.toString() &&
        request.params.get('sortType') === mockSortType &&
        request.params.get('statusFilter') === mockStatusFilter
      );
      req.flush({});
    });
  });

  describe('downloadVehicleComponentsUsingGET', () => {
    it('should send a GET request with correct parameters', (done) => {
      const mockCustomerId = 1;
      const mockBlob = new Blob(['mock excel data'], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
  
      service.downloadVehicleComponentsUsingGET(mockCustomerId).subscribe(
        response => {
          expect(response instanceof Blob).toBeTruthy();
          done();
        },
        error => {
          done.fail(error);
        }
      );
  
      const req = httpMock.expectOne((request) => {
        return request.method === 'GET' &&
               request.url.includes('/api/v1/vehicle/components/download') &&
               request.params.get('customerId') === mockCustomerId.toString();
      });
      
      expect(req.request.responseType).toBe('blob');
      req.flush(mockBlob);
    });
  
    it('should include optional parameters in the request', (done) => {
      const mockCustomerId = 1;
      const mockBrandNames = ['Toyota', 'Honda'];
      const mockFleetId = 2;
      const mockFormat = 'excel';
      const mockFuelTypeName = 'Gasoline';
      const mockSearch = 'test';
      const mockSortType = 'ASC';
      const mockStatusFilter = 'GOOD';
      const mockVehicleId = 3;
      const mockVehicleType = 'Car';
      const mockBlob = new Blob(['mock excel data'], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
  
      service.downloadVehicleComponentsUsingGET(
        mockCustomerId,
        mockBrandNames,
        mockFleetId,
        mockFormat,
        mockFuelTypeName,
        mockSearch,
        mockSortType,
        mockStatusFilter,
        mockVehicleId,
        mockVehicleType
      ).subscribe(
        response => {
          expect(response instanceof Blob).toBeTruthy();
          done();
        },
        error => {
          done.fail(error);
        }
      );
  
      const req = httpMock.expectOne((request) => {
        return request.method === 'GET' &&
               request.url.includes('/api/v1/vehicle/components/download') &&
               request.params.get('customerId') === mockCustomerId.toString() &&
               request.params.getAll('brandNames').join(',') === mockBrandNames.join(',') &&
               request.params.get('fleetId') === mockFleetId.toString() &&
               request.params.get('format') === mockFormat &&
               request.params.get('fuelTypeName') === mockFuelTypeName &&
               request.params.get('search') === mockSearch &&
               request.params.get('sortType') === mockSortType &&
               request.params.get('statusFilter') === mockStatusFilter &&
               request.params.get('vehicleId') === mockVehicleId.toString() &&
               request.params.get('vehicleType') === mockVehicleType;
      });
      
      expect(req.request.responseType).toBe('blob');
      req.flush(mockBlob);
    });
  });
  describe('updateVehicleUsingPUT', () => {
    it('should throw an error if image is null or undefined', () => {
      expect(() => service.updateVehicleUsingPUT(null, 1)).toThrowError('Required parameter image was null or undefined when calling updateVehicleUsingPUT.');
    });

    it('should throw an error if vehicleId is null or undefined', () => {
      const mockImage = new Blob(['test'], { type: 'image/jpeg' });
      expect(() => service.updateVehicleUsingPUT(mockImage, null)).toThrowError('Required parameter vehicleId was null or undefined when calling updateVehicleUsingPUT.');
    });

    it('should set Accept header if httpHeaderAcceptSelected is defined', () => {
      const mockImage = new Blob(['test'], { type: 'image/jpeg' });
      const mockVehicleId = 1;
      
      // Reset the spy and set a new return value
      configMock.selectHeaderAccept.calls.reset();
      configMock.selectHeaderAccept.and.returnValue('application/json');

      service.updateVehicleUsingPUT(mockImage, mockVehicleId).subscribe();

      const req = httpMock.expectOne(request => request.url.includes(`/api/v1/vehicle/UpdateAssetImages/${mockVehicleId}`));
      expect(req.request.headers.get('Accept')).toBe('application/json');
      expect(configMock.selectHeaderAccept).toHaveBeenCalled();
    });
  });

  describe('updateVehicleUsingPUT1', () => {
    it('should throw an error if vehicleDTO is null or undefined', () => {
      expect(() => service.updateVehicleUsingPUT1(null, 1)).toThrowError('Required parameter vehicleDTO was null or undefined when calling updateVehicleUsingPUT1.');
    });

    it('should throw an error if vehicleId is null or undefined', () => {
      const mockVehicleDTO: VehicleUpdateDTO = {
        vehicleId: 1, vin: 'ABC123',
        registrationNo: '',
        vehicleType: '',
        vehicleMake: '',
        vehicleModel: '',
        vehicleMfrName: '',
        packageId: 0,
        currentTitle: '',
        currentVersion: '',
        availableTitle: '',
        availableVersion: '',
        updateStatus: '',
        expiryOn: undefined
      };
      expect(() => service.updateVehicleUsingPUT1(mockVehicleDTO, null)).toThrowError('Required parameter vehicleId was null or undefined when calling updateVehicleUsingPUT1.');
    });

    it('should set Content-Type header if httpContentTypeSelected is defined', () => {
      const mockVehicleDTO: VehicleUpdateDTO = {
        vehicleId: 1, vin: 'ABC123',
        registrationNo: '',
        vehicleType: '',
        vehicleMake: '',
        vehicleModel: '',
        vehicleMfrName: '',
        packageId: 0,
        currentTitle: '',
        currentVersion: '',
        availableTitle: '',
        availableVersion: '',
        updateStatus: '',
        expiryOn: undefined
      };
      const mockVehicleId = 1;
      
      // Reset the spy and set a new return value
      configMock.selectHeaderContentType.calls.reset();
      configMock.selectHeaderContentType.and.returnValue('application/json');

      service.updateVehicleUsingPUT1(mockVehicleDTO, mockVehicleId).subscribe();

      const req = httpMock.expectOne(request => request.url.includes(`/api/v1/vehicle/${mockVehicleId}`));
      expect(req.request.headers.get('Content-Type')).toBe('application/json');
      expect(configMock.selectHeaderContentType).toHaveBeenCalled();
    });
  });

  describe('getVehicleComponentsByVehicleIdUsingGET', () => {
    it('should throw an error if customerId is null or undefined', () => {
      expect(() => service.getVehicleComponentsByVehicleIdUsingGET(null, 1)).toThrowError('Required parameter customerId was null or undefined when calling getVehicleComponentsByVehicleIdUsingGET.');
    });

    it('should throw an error if vehicleId is null or undefined', () => {
      expect(() => service.getVehicleComponentsByVehicleIdUsingGET(1, null)).toThrowError('Required parameter vehicleId was null or undefined when calling getVehicleComponentsByVehicleIdUsingGET.');
    });

    it('should include optional parameters in the request', () => {
      const mockCustomerId = 1;
      const mockVehicleId = 2;
      const mockLimit = 10;
      const mockSortType = 'ASC';
      const mockStatusFilter = 'GOOD';

      service.getVehicleComponentsByVehicleIdUsingGET(
        mockCustomerId,
        mockVehicleId,
        mockLimit,
        mockSortType,
        mockStatusFilter
      ).subscribe();

      const req = httpMock.expectOne(request => 
        request.method === 'GET' && 
        request.url.includes(`/api/v1/vehicle/${mockVehicleId}/components`) &&
        request.params.get('customerId') === mockCustomerId.toString() &&
        request.params.get('limit') === mockLimit.toString() &&
        request.params.get('sortType') === mockSortType &&
        request.params.get('statusFilter') === mockStatusFilter
      );
      expect(req.request.method).toBe('GET');
    });
  });
  describe('getVehiclesByCustomFilterUsingGET', () => {
    it('should include all optional parameters in the request', () => {
      const fromMfgDate = '2022-01-01';
      const isBetaAsset = 'true';
      const make = 'Toyota';
      const mfgBatch = 'Batch1';
      const model = 'Corolla';
      const noOfAxle = 2;
      const page = 0;
      const size = 10;
      const sort = ['id,asc'];
      const toMfgDate = '2023-01-01';

      service.getVehiclesByCustomFilterUsingGET(
        fromMfgDate, isBetaAsset, make, mfgBatch, model, noOfAxle, page, size, sort, toMfgDate
      ).subscribe();

      const req = httpMock.expectOne(request => 
        request.method === 'GET' && 
        request.url.includes('/api/v1/vehicle/getVehiclesByCustomFilter')
      );

      expect(req.request.params.get('fromMfgDate')).toBe(fromMfgDate);
      expect(req.request.params.get('isBetaAsset')).toBe(isBetaAsset);
      expect(req.request.params.get('make')).toBe(make);
      expect(req.request.params.get('mfgBatch')).toBe(mfgBatch);
      expect(req.request.params.get('model')).toBe(model);
      expect(req.request.params.get('noOfAxle')).toBe(noOfAxle.toString());
      expect(req.request.params.get('page')).toBe(page.toString());
      expect(req.request.params.get('size')).toBe(size.toString());
      expect(req.request.params.getAll('sort')).toEqual(sort);
      expect(req.request.params.get('toMfgDate')).toBe(toMfgDate);
    });

    it('should set Accept header if httpHeaderAcceptSelected is defined', () => {
      configMock.selectHeaderAccept.and.returnValue('application/json');

      service.getVehiclesByCustomFilterUsingGET().subscribe();

      const req = httpMock.expectOne(request => 
        request.method === 'GET' && 
        request.url.includes('/api/v1/vehicle/getVehiclesByCustomFilter')
      );

      expect(req.request.headers.get('Accept')).toBe('application/json');
    });
  });

  describe('getVehiclesByVehicleTypeIdUsingGET', () => {
    it('should throw an error if vehicleTypeId is null or undefined', () => {
      expect(() => service.getVehiclesByVehicleTypeIdUsingGET(null)).toThrowError('Required parameter vehicleTypeId was null or undefined when calling getVehiclesByVehicleTypeIdUsingGET.');
    });

    it('should include optional parameters in the request', () => {
      const vehicleTypeId = 1;
      const page = 0;
      const size = 10;
      const sort = ['id,asc'];

      service.getVehiclesByVehicleTypeIdUsingGET(vehicleTypeId, page, size, sort).subscribe();

      const req = httpMock.expectOne(request => 
        request.method === 'GET' && 
        request.url.includes(`/api/v1/vehicle/vehicleTypes/${vehicleTypeId}`)
      );

      expect(req.request.params.get('page')).toBe(page.toString());
      expect(req.request.params.get('size')).toBe(size.toString());
      expect(req.request.params.getAll('sort')).toEqual(sort);
    });
  });

  describe('getVehiclesbyMakeandModelUsingGET', () => {
    it('should throw an error if make is null or undefined', () => {
      expect(() => service.getVehiclesbyMakeandModelUsingGET(null, 'Model')).toThrowError('Required parameter make was null or undefined when calling getVehiclesbyMakeandModelUsingGET.');
    });

    it('should throw an error if model is null or undefined', () => {
      expect(() => service.getVehiclesbyMakeandModelUsingGET('Make', null)).toThrowError('Required parameter model was null or undefined when calling getVehiclesbyMakeandModelUsingGET.');
    });

    it('should include optional parameters in the request', () => {
      const make = 'Toyota';
      const model = 'Corolla';
      const page = 0;
      const size = 10;
      const sort = ['id,asc'];

      service.getVehiclesbyMakeandModelUsingGET(make, model, page, size, sort).subscribe();

      const req = httpMock.expectOne(request => 
        request.method === 'GET' && 
        request.url.includes('/api/v1/vehicle/getVehiclesbyMakeandModel')
      );

      expect(req.request.params.get('make')).toBe(make);
      expect(req.request.params.get('model')).toBe(model);
      expect(req.request.params.get('page')).toBe(page.toString());
      expect(req.request.params.get('size')).toBe(size.toString());
      expect(req.request.params.getAll('sort')).toEqual(sort);
    });
  });

  describe('getVehicleViewDTOUsingGET', () => {
    it('should include optional parameters in the request', () => {
      const assetIdList = '1,2,3';
      const page = 0;
      const size = 10;
      const sort = ['id,asc'];

      service.getVehicleViewDTOUsingGET(assetIdList, page, size, sort).subscribe();

      const req = httpMock.expectOne(request => 
        request.method === 'GET' && 
        request.url.includes('/api/v1/vehicle/view/')
      );

      expect(req.request.params.get('assetIdList')).toBe(assetIdList);
      expect(req.request.params.get('page')).toBe(page.toString());
      expect(req.request.params.get('size')).toBe(size.toString());
      expect(req.request.params.getAll('sort')).toEqual(sort);
    });

    it('should set Accept header if httpHeaderAcceptSelected is defined', () => {
      configMock.selectHeaderAccept.and.returnValue('application/json');

      service.getVehicleViewDTOUsingGET().subscribe();

      const req = httpMock.expectOne(request => 
        request.method === 'GET' && 
        request.url.includes('/api/v1/vehicle/view/')
      );

      expect(req.request.headers.get('Accept')).toBe('application/json');
    });
  });

  describe('getVehicleViewUsingGET', () => {
    it('should include optional parameters in the request', () => {
      const assetIdList = '1,2,3';
      const page = 0;
      const size = 10;
      const sort = ['id,asc'];

      service.getVehicleViewUsingGET(assetIdList, page, size, sort).subscribe();

      const req = httpMock.expectOne(request => 
        request.method === 'GET' && 
        request.url.includes('/api/v1/vehicle/vehicleView/')
      );

      expect(req.request.params.get('assetIdList')).toBe(assetIdList);
      expect(req.request.params.get('page')).toBe(page.toString());
      expect(req.request.params.get('size')).toBe(size.toString());
      expect(req.request.params.getAll('sort')).toEqual(sort);
    });

    it('should set Accept header if httpHeaderAcceptSelected is defined', () => {
      configMock.selectHeaderAccept.and.returnValue('application/json');

      service.getVehicleViewUsingGET().subscribe();

      const req = httpMock.expectOne(request => 
        request.method === 'GET' && 
        request.url.includes('/api/v1/vehicle/vehicleView/')
      );

      expect(req.request.headers.get('Accept')).toBe('application/json');
    });
  });

  describe('getActiveVehiclesByVehicleIdListUsingGET', () => {
    it('should throw an error if vehicleIdList is null or undefined', () => {
      expect(() => service.getActiveVehiclesByVehicleIdListUsingGET(null)).toThrowError('Required parameter vehicleIdList was null or undefined when calling getActiveVehiclesByVehicleIdListUsingGET.');
    });

    it('should set Accept header if httpHeaderAcceptSelected is defined', () => {
      configMock.selectHeaderAccept.and.returnValue('application/json');
      
      service.getActiveVehiclesByVehicleIdListUsingGET('1,2,3').subscribe();

      const req = httpMock.expectOne(request => request.url.includes('/api/v1/vehicle/vehicleIdList/'));
      expect(req.request.headers.get('Accept')).toBe('application/json');
    });
  });

  describe('getAllActiveVehiclesUsingGET', () => {
    it('should include optional parameters in the request', () => {
      const page = 0;
      const size = 10;
      const sort = ['id,asc'];

      service.getAllActiveVehiclesUsingGET(page, size, sort).subscribe();

      const req = httpMock.expectOne(request => 
        request.method === 'GET' && 
        request.url.includes('/api/v1/vehicle/activeVehicles')
      );

      expect(req.request.params.get('page')).toBe(page.toString());
      expect(req.request.params.get('size')).toBe(size.toString());
      expect(req.request.params.getAll('sort')).toEqual(sort);
    });

    it('should set Accept header if httpHeaderAcceptSelected is defined', () => {
      configMock.selectHeaderAccept.and.returnValue('application/json');
      
      service.getAllActiveVehiclesUsingGET().subscribe();

      const req = httpMock.expectOne(request => request.url.includes('/api/v1/vehicle/activeVehicles'));
      expect(req.request.headers.get('Accept')).toBe('application/json');
    });
  });

  describe('getAllVehiclesUsingGET', () => {
    it('should include optional parameters in the request', () => {
      const page = 0;
      const size = 10;
      const sort = ['id,asc'];

      service.getAllVehiclesUsingGET(page, size, sort).subscribe();

      const req = httpMock.expectOne(request => 
        request.method === 'GET' && 
        request.url.includes('/api/v1/vehicle/old/')
      );

      expect(req.request.params.get('page')).toBe(page.toString());
      expect(req.request.params.get('size')).toBe(size.toString());
      expect(req.request.params.getAll('sort')).toEqual(sort);
    });

    it('should set Accept header if httpHeaderAcceptSelected is defined', () => {
      configMock.selectHeaderAccept.and.returnValue('application/json');
      
      service.getAllVehiclesUsingGET().subscribe();

      const req = httpMock.expectOne(request => request.url.includes('/api/v1/vehicle/old/'));
      expect(req.request.headers.get('Accept')).toBe('application/json');
    });
  });

  describe('getAllVehiclesViewsUsingGET', () => {
    it('should include optional parameters in the request', () => {
      const page = 0;
      const size = 10;
      const sort = ['id,asc'];

      service.getAllVehiclesViewsUsingGET(page, size, sort).subscribe();

      const req = httpMock.expectOne(request => 
        request.method === 'GET' && 
        request.url.includes('/api/v1/vehicle/')
      );

      expect(req.request.params.get('page')).toBe(page.toString());
      expect(req.request.params.get('size')).toBe(size.toString());
      expect(req.request.params.getAll('sort')).toEqual(sort);
    });

    it('should set Accept header if httpHeaderAcceptSelected is defined', () => {
      configMock.selectHeaderAccept.and.returnValue('application/json');
      
      service.getAllVehiclesViewsUsingGET().subscribe();

      const req = httpMock.expectOne(request => request.url.includes('/api/v1/vehicle/'));
      expect(req.request.headers.get('Accept')).toBe('application/json');
    });
  });

  describe('getVehicleUsingGET', () => {
    it('should include all optional parameters in the request', () => {
      const assetIdList = '1,2,3';
      const customerId = 1;
      const fleetId = 2;
      const page = 0;
      const size = 10;
      const sort = ['id,asc'];
      const sortByFaultStatus = 'desc';

      service.getVehicleUsingGET(assetIdList, customerId, fleetId, page, size, sort, sortByFaultStatus).subscribe();

      const req = httpMock.expectOne(request => 
        request.method === 'GET' && 
        request.url.includes('/api/v1/vehicle/get')
      );

      expect(req.request.params.get('assetIdList')).toBe(assetIdList);
      expect(req.request.params.get('customerId')).toBe(customerId.toString());
      expect(req.request.params.get('fleetId')).toBe(fleetId.toString());
      expect(req.request.params.get('page')).toBe(page.toString());
      expect(req.request.params.get('size')).toBe(size.toString());
      expect(req.request.params.getAll('sort')).toEqual(sort);
      expect(req.request.params.get('sortByFaultStatus')).toBe(sortByFaultStatus);
    });

    it('should set Accept header if httpHeaderAcceptSelected is defined', () => {
      configMock.selectHeaderAccept.and.returnValue('application/json');
      
      service.getVehicleUsingGET().subscribe();

      const req = httpMock.expectOne(request => request.url.includes('/api/v1/vehicle/get'));
      expect(req.request.headers.get('Accept')).toBe('application/json');
    });
  });
  describe('createVehicleUsingPOST', () => {
    it('should throw an error if vehicleDTO is null or undefined', () => {
      expect(() => service.createVehicleUsingPOST(null)).toThrowError('Required parameter vehicleDTO was null or undefined when calling createVehicleUsingPOST.');
    });

    it('should set Accept and Content-Type headers', () => {
      const vehicleDTO: VehicleDTO = { /* mock properties */ };
      configMock.selectHeaderAccept.and.returnValue('application/json');
      configMock.selectHeaderContentType.and.returnValue('application/json');

      service.createVehicleUsingPOST(vehicleDTO).subscribe();

      const req = httpMock.expectOne(`${configMock.basePath}/api/v1/vehicle/`);
      expect(req.request.headers.get('Accept')).toBe('application/json');
      expect(req.request.headers.get('Content-Type')).toBe('application/json');
      req.flush({});
    });
  });

  describe('deleteUsingDELETE', () => {
    it('should throw an error if registrationNo is null or undefined', () => {
      expect(() => service.deleteUsingDELETE(null)).toThrowError('Required parameter registrationNo was null or undefined when calling deleteUsingDELETE.');
    });

    it('should set Accept header', () => {
      const registrationNo = 'ABC123';
      configMock.selectHeaderAccept.and.returnValue('application/json');

      service.deleteUsingDELETE(registrationNo).subscribe();

      const req = httpMock.expectOne(`${configMock.basePath}/api/v1/vehicle/vehicleRegistrationNo/${registrationNo}`);
      expect(req.request.headers.get('Accept')).toBe('application/json');
      req.flush({});
    });
  });

  describe('getActiveVehicleIdByRegNumberUsingGET', () => {
    it('should throw an error if registrationNo is null or undefined', () => {
      expect(() => service.getActiveVehicleIdByRegNumberUsingGET(null)).toThrowError('Required parameter registrationNo was null or undefined when calling getActiveVehicleIdByRegNumberUsingGET.');
    });

    it('should set Accept header', () => {
      const registrationNo = 'ABC123';
      configMock.selectHeaderAccept.and.returnValue('application/json');

      service.getActiveVehicleIdByRegNumberUsingGET(registrationNo).subscribe();

      const req = httpMock.expectOne(`${configMock.basePath}/api/v1/vehicle/getVehicleIdByRegistrationNo/${registrationNo}`);
      expect(req.request.headers.get('Accept')).toBe('application/json');
      req.flush({});
    });
  });

  describe('getActiveVehiclesByRegNumberUsingGET', () => {
    it('should throw an error if registrationNo is null or undefined', () => {
      expect(() => service.getActiveVehiclesByRegNumberUsingGET(null)).toThrowError('Required parameter registrationNo was null or undefined when calling getActiveVehiclesByRegNumberUsingGET.');
    });

    it('should set Accept header', () => {
      const registrationNo = 'ABC123';
      configMock.selectHeaderAccept.and.returnValue('application/json');

      service.getActiveVehiclesByRegNumberUsingGET(registrationNo).subscribe();

      const req = httpMock.expectOne(`${configMock.basePath}/api/v1/vehicle/vehicleRegistrationNo/${registrationNo}`);
      expect(req.request.headers.get('Accept')).toBe('application/json');
      req.flush({});
    });
  });

  describe('getActiveVehiclesByVehicleIdListUsingGET', () => {
    it('should throw an error if vehicleIdList is null or undefined', () => {
      expect(() => service.getActiveVehiclesByVehicleIdListUsingGET(null)).toThrowError('Required parameter vehicleIdList was null or undefined when calling getActiveVehiclesByVehicleIdListUsingGET.');
    });

    it('should include optional parameters and set Accept header', () => {
      const vehicleIdList = '1,2,3';
      const page = 0;
      const size = 10;
      const sort = ['id,asc'];
      configMock.selectHeaderAccept.and.returnValue('application/json');

      service.getActiveVehiclesByVehicleIdListUsingGET(vehicleIdList, page, size, sort).subscribe();

      const req = httpMock.expectOne((request) => 
        request.method === 'GET' && 
        request.url === `${configMock.basePath}/api/v1/vehicle/vehicleIdList/${encodeURIComponent(vehicleIdList)}`
      );

      expect(req.request.params.get('page')).toBe(page.toString());
      expect(req.request.params.get('size')).toBe(size.toString());
      expect(req.request.params.getAll('sort')).toEqual(sort);
      expect(req.request.headers.get('Accept')).toBe('application/json');
      req.flush([]);
    });
  });


  describe('getVehicleVinListUsingGET', () => {
    it('should throw an error if customerId is null or undefined', () => {
      expect(() => service.getVehicleVinListUsingGET(null)).toThrowError('Required parameter customerId was null or undefined when calling getVehicleVinListUsingGET.');
    });

    it('should set Accept header', () => {
      const customerId = 6
      const brandNames = ['KPIT']
      const fleetId = 10
      const fuelTypeName = 'Petrol'
      const search = '10'
      const vehicleType = 'Car'
 
      configMock.selectHeaderAccept.and.returnValue('application/json');

      service.getVehicleVinListUsingGET(customerId,brandNames,fleetId,fuelTypeName,search,vehicleType).subscribe();

      const req = httpMock.expectOne((request) => 
        request.method === 'GET' && 
        request.url === `${configMock.basePath}/api/v1/vehicle/vehicleVinList`
      );

      expect(req.request.headers.get('Accept')).toBe('application/json');
      req.flush({});
    });
  });


  describe('getLatestServiceHistoriesByVehicleIdUsingGET', () => {
    it('should throw an error if customerId is null or undefined', () => {
      expect(() => service.getLatestServiceHistoriesByVehicleIdUsingGET(null,10)).toThrowError('Required parameter customerId was null or undefined when calling getLatestServiceHistoriesByVehicleIdUsingGET.');
    });

    it('should throw an error if vehicleId is null or undefined', () => {
      expect(() => service.getLatestServiceHistoriesByVehicleIdUsingGET(10,null)).toThrowError('Required parameter vehicleId was null or undefined when calling getLatestServiceHistoriesByVehicleIdUsingGET.');
    });

    it('should set Accept header', () => {
      const customerId = 6
      const vehicleId = 10
      const page = 10
      const size = 100
      const sort = ['asc']

      configMock.selectHeaderAccept.and.returnValue('application/json');

      service.getLatestServiceHistoriesByVehicleIdUsingGET(customerId,vehicleId,page,size,sort).subscribe();

      const req = httpMock.expectOne((request) => 
        request.method === 'GET' && 
        request.url === `${configMock.basePath}/api/v1/vehicle/${encodeURIComponent(String(vehicleId))}/service-history`
      );

      expect(req.request.headers.get('Accept')).toBe('application/json');
      req.flush({});
    });
  });

});
