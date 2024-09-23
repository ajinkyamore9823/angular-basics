import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { VehicleUpdateResourceService } from './vehicleUpdateResource.service';
import { LocalStorageService, CryptoServiceService } from 'common-lib';
import { Configuration } from '../configuration';
import { TagsResponseDTO } from '../model/tagsResponseDTO';

describe('VehicleUpdateResourceService', () => {
  let service: VehicleUpdateResourceService;
  let httpMock: HttpTestingController;
  let localStorageServiceMock: jasmine.SpyObj<LocalStorageService>;
  let cryptoServiceMock: jasmine.SpyObj<CryptoServiceService>;

  beforeEach(() => {
    localStorageServiceMock = jasmine.createSpyObj('LocalStorageService', ['getItem']);
    cryptoServiceMock = jasmine.createSpyObj('CryptoServiceService', ['decryptData']);

    const mockConfig = { otaServiceBasePath: 'http://mock-base-path' };
    localStorageServiceMock.getItem.and.returnValue('mockEncryptedConfig');
    cryptoServiceMock.decryptData.and.returnValue(mockConfig);

    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [
        VehicleUpdateResourceService,
        { provide: LocalStorageService, useValue: localStorageServiceMock },
        { provide: CryptoServiceService, useValue: cryptoServiceMock },
        { provide: Configuration, useValue: new Configuration() }
      ]
    });

    service = TestBed.inject(VehicleUpdateResourceService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  describe('getTagsOfVehicleUpdatesUsingGET', () => {
    it('should send a GET request with correct parameters', () => {
      const mockResponse: TagsResponseDTO[] = [
        { tag: 'Tag1', tagKey: 'Key1', tagValue: 'Value1' }
      ];
      const tagsType = 'mockTagsType';
      const page = 1;
      const size = 10;
      const sort = ['tag,asc'];

      service.getTagsOfVehicleUpdatesUsingGET(tagsType, page, size, sort).subscribe(response => {
        expect(response).toEqual(mockResponse);
      });

      const req = httpMock.expectOne(request => 
        request.method === 'GET' && 
        request.url === 'http://mock-base-path/updates/vehicles/tags'
      );

      expect(req.request.params.get('tagsType')).toBe(tagsType);
      expect(req.request.params.get('page')).toBe(page.toString());
      expect(req.request.params.get('size')).toBe(size.toString());
      expect(req.request.params.get('sort')).toBe(sort[0]);

      req.flush(mockResponse);
    });
  });
  describe('canConsumeForm', () => {
    it('should return true if consumes contains "multipart/form-data"', () => {
      const consumes = ['multipart/form-data', 'application/json'];
      expect(service['canConsumeForm'](consumes)).toBeTruthy();
    });

    it('should return false if consumes does not contain "multipart/form-data"', () => {
      const consumes = ['application/json'];
      expect(service['canConsumeForm'](consumes)).toBeFalsy();
    });
  });
});
