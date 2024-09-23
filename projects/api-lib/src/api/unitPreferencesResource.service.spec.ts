import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { UnitPreferencesResourceService } from './unitPreferencesResource.service';
import { UnitsPreferancesRespDTO } from '../model/unitsPreferancesRespDTO';
import { UserUnitPreferencesRespDTO } from '../model/userUnitPreferencesRespDTO';
import { UnitsPreferanceResquestDTO } from '../model/unitsPreferanceResquestDTO';
import { APIResponseDTO } from '../model/aPIResponseDTO';
import { Configuration } from 'api-lib/configuration';

describe('UnitPreferencesResourceService', () => {
  let service: UnitPreferencesResourceService;
  let httpMock: HttpTestingController;
  let basePath: string;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [UnitPreferencesResourceService]
    });
    service = TestBed.inject(UnitPreferencesResourceService);
    httpMock = TestBed.inject(HttpTestingController);
    basePath = (service as any).basePath;
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  describe('getAllDefaultUnitPreferencesUsingGET', () => {
    it('should get all default unit preferences', () => {
      const mockResponse: UnitsPreferancesRespDTO = {
        systemUnitConfig: []
      };

      service.getAllDefaultUnitPreferencesUsingGET().subscribe(response => {
        expect(response).toEqual(mockResponse);
      });

      const req = httpMock.expectOne(`${basePath}/api/v1/profile/system/units/config`);
      expect(req.request.method).toBe('GET');
      req.flush(mockResponse);
    });
  });

  describe('getAllSystemUnitPreferencesUsingGET', () => {
    it('should get all system unit preferences for a user', () => {
      const userId = 1;
      const mockResponse: UserUnitPreferencesRespDTO = {
        userId,
        systemUnitConfig: [],
        userPrefs: []  
      };

      service.getAllSystemUnitPreferencesUsingGET(userId).subscribe(response => {
        expect(response).toEqual(mockResponse);  
      });

      const req = httpMock.expectOne(`${basePath}/api/v1/profile/user/units/preferences?userId=${userId}`);
      expect(req.request.method).toBe('GET');
      req.flush(mockResponse);
    });
  });

  describe('saveUserUnitPreferencesUsingPOST', () => {
    it('should save user unit preferences', () => {
      const unitsPreferanceResquestDTO: UnitsPreferanceResquestDTO = {
        userId: 1,
        userPrefs: []
      };
      const mockResponse: APIResponseDTO = {
        message: 'Preferences saved successfully'  
      };

      service.saveUserUnitPreferencesUsingPOST(unitsPreferanceResquestDTO).subscribe(response => {
        expect(response).toEqual(mockResponse);
      });

      const req = httpMock.expectOne(`${basePath}/api/v1/profile/unit/preferances`);
      expect(req.request.method).toBe('POST');
      expect(req.request.body).toEqual(unitsPreferanceResquestDTO);
      req.flush(mockResponse);  
    });
  });

  describe('deleteUserPreferencesUsingDELETE', () => {
    it('should delete user preferences', () => {
      const userId = 1;
      const mockResponse: APIResponseDTO = {
        message: 'Preferences deleted successfully'
      };

      service.deleteUserPreferencesUsingDELETE(userId).subscribe(response => {
        expect(response).toEqual(mockResponse);  
      });

      const req = httpMock.expectOne(`${basePath}/api/v1/profile/unit/preferences/${userId}`);  
      expect(req.request.method).toBe('DELETE');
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
  it('should set basePath correctly when provided', () => {
    const testBasePath = 'http://test.com';
    const testService = new UnitPreferencesResourceService(httpMock as any, testBasePath, null);
    expect((testService as any).basePath).toBe('http://test.comprofileservice');
  });

  it('should set configuration correctly when provided', () => {
    const testConfig: Configuration = {
      apiKeys: { test: 'key' },
      username: 'testuser',
      password: 'testpass',
      accessToken: 'testtoken',
      basePath: 'http://test.com',
      withCredentials: true,
      selectHeaderContentType: (contentTypes: string[]) => contentTypes[0],
      selectHeaderAccept: (accepts: string[]) => accepts[0],
      isJsonMime: (mime: string) => /^application\/json/.test(mime)
    };
    const testService = new UnitPreferencesResourceService(httpMock as any, null, testConfig);
    expect((testService as any).configuration).toEqual(testConfig);
  });
});
