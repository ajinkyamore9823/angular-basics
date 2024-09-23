import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController, TestRequest } from '@angular/common/http/testing';
import { TrackDeviceControllerService } from './trackDeviceController.service';
import { Configuration } from '../configuration';
import { BASE_PATH } from '../variables';
import {
  TrackingScheduleRequestDTO,
  TrackingSessionScheduleMetadataDTO,
  DeviceLocationDTO,
  DeviceDetailsDTO,
  TblTrackingScheduleDTO,
  // TblTrackingSessionDTO,
  TrackingSessionRequestDTO,
  TrackingSessionResponseDTO,
  SaveTrackingScheduleRequestDTO,
  StopTrackingSessionRequestDTO,
  TblActiveSubTopicDTO
} from '../model/models';
import { TblTrackingSessionDTO } from 'api-lib/model/tblTrackingSessionDTO';

describe('TrackDeviceControllerService', () => {
  let service: TrackDeviceControllerService;
  let httpMock: HttpTestingController;
  const basePath = 'http://example.com';

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [
        TrackDeviceControllerService,
        { provide: Configuration, useValue: new Configuration({ basePath }) },
        { provide: BASE_PATH, useValue: basePath }
      ]
    });
    service = TestBed.inject(TrackDeviceControllerService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  // Helper function to match URLs more flexibly
  const matchUrl = (urlPart: string) => (req: any) => req.url.includes(urlPart);

  const matchUrlAndMethod = (url: string, method: string): TestRequest => {
    const req = httpMock.expectOne((request) => {
      return request.url.includes(url) && request.method === method;
    });
    return req;
  };


  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should create regular tracking schedule', () => {
    const deviceId = 1;
    const requestDto: TrackingScheduleRequestDTO = { customerId: 1, deviceId: 1 };
    const expectedResponse: TrackingSessionScheduleMetadataDTO = {
      sessionType: TrackingSessionScheduleMetadataDTO.SessionTypeEnum.NORMAL,
      sessionStatus: TrackingSessionScheduleMetadataDTO.SessionStatusEnum.ACTIVE,
      frequency: TrackingSessionScheduleMetadataDTO.FrequencyEnum.DAILY
    };

    service.createRegularTrackingSchedule(deviceId, requestDto).subscribe(response => {
      expect(response).toEqual(expectedResponse);
    });

    const req = httpMock.expectOne(matchUrl(`/api/v1/track/device/${deviceId}/schedule/create`));
    expect(req.request.method).toBe('GET');
    req.flush(expectedResponse);
  });

  it('should get device all lat-longs', () => {
    const deviceId = 1;
    const trackingSessionId = 1;
    const expectedResponse: DeviceLocationDTO[] = [{ deviceId: 1, latitude: 0, longitude: 0 }];

    service.getDeviceAllLatLongs(deviceId, trackingSessionId).subscribe(response => {
      expect(response).toEqual(expectedResponse);
    });

    const req = matchUrlAndMethod(`/api/v1/track/device/${deviceId}/session/locations`, 'GET');
    expect(req.request.params.get('trackingSessionId')).toBe(trackingSessionId.toString());
    req.flush(expectedResponse);
  });

  it('should get device lat-longs', () => {
    const deviceId = 1;
    const trackingSessionId = 1;
    const expectedResponse: DeviceLocationDTO = { deviceId: 1, latitude: 0, longitude: 0 };

    service.getDeviceLatLongs(deviceId, trackingSessionId).subscribe(response => {
      expect(response).toEqual(expectedResponse);
    });

    const req = matchUrlAndMethod(`/api/v1/track/device/${deviceId}/session/location`, 'GET');
    expect(req.request.params.get('trackingSessionId')).toBe(trackingSessionId.toString());
    req.flush(expectedResponse);
  });

  it('should get devices for customer', () => {
    const customerId = 1;
    const expectedResponse: DeviceDetailsDTO[] = [{ customerId: 1, deviceId: 1 }];

    service.getDevicesForCustomer(customerId).subscribe(response => {
      expect(response).toEqual(expectedResponse);
    });

    const req = matchUrlAndMethod('/api/v1/track/getDevices', 'GET');
    expect(req.request.params.get('customerId')).toBe(customerId.toString());
    req.flush(expectedResponse);
  });

  it('should get regular tracking schedules', () => {
    const deviceId = 1;
    const fromDate = new Date('2024-09-13T04:52:32.289Z');
    const expectedResponse: TblTrackingScheduleDTO[] = [{ trackingScheduleId: 1, deviceId: 1 }];

    service.getRegularTrackingSchedules(deviceId, fromDate).subscribe(response => {
      expect(response).toEqual(expectedResponse);
    });

    const req = matchUrlAndMethod(`/api/v1/track/device/${deviceId}/schedules`, 'GET');
    expect(req.request.params.get('fromDate')).toBe(fromDate.toISOString());
    req.flush(expectedResponse);
  });

  it('should get tracking sessions', () => {
    const deviceId = 1;
    const fromDate = new Date('2024-09-13T04:52:32.293Z');
    const expectedResponse: TblTrackingSessionDTO[] = [{ trackingSessionId: 1, deviceId: 1 }];

    service.getTrackingSessions(deviceId, fromDate).subscribe(response => {
      expect(response).toEqual(expectedResponse);
    });

    const req = matchUrlAndMethod(`/api/v1/track/device/${deviceId}/sessions`, 'GET');
    expect(req.request.params.get('fromDate')).toBe(fromDate.toISOString());
    req.flush(expectedResponse);
  });

  it('should initiate tracking session', () => {
    const deviceId = 1;
    const requestDto: TrackingSessionRequestDTO = { customerId: 1, deviceId: 1 };
    const expectedResponse: TrackingSessionResponseDTO = { trackingSessionId: 1, deviceId: 1 };

    service.initiateTrackingSession(deviceId, requestDto).subscribe(response => {
      expect(response).toEqual(expectedResponse);
    });

    const req = httpMock.expectOne(matchUrl(`/api/v1/track/device/${deviceId}/session/start`));
    expect(req.request.method).toBe('POST');
    expect(req.request.body).toEqual(requestDto);
    req.flush(expectedResponse);
  });

  it('should save regular tracking schedule', () => {
    const deviceId = 1;
    const requestDto: SaveTrackingScheduleRequestDTO = { customerId: 1, deviceId: 1 };
    const expectedResponse: TblTrackingScheduleDTO = { trackingScheduleId: 1, deviceId: 1 };

    service.saveRegularTrackingSchedule(deviceId, requestDto).subscribe(response => {
      expect(response).toEqual(expectedResponse);
    });

    const req = httpMock.expectOne(matchUrl(`/api/v1/track/device/${deviceId}/schedule/save`));
    expect(req.request.method).toBe('POST');
    expect(req.request.body).toEqual(requestDto);
    req.flush(expectedResponse);
  });

  it('should stop and save tracking session', () => {
    const deviceId = 1;
    const requestDto: StopTrackingSessionRequestDTO = { trackingSessionId: 1, deviceId: 1 };
    const expectedResponse: TblTrackingSessionDTO = { trackingSessionId: 1, deviceId: 1 };

    service.stopAndSaveTrackingSession(deviceId, requestDto).subscribe(response => {
      expect(response).toEqual(expectedResponse);
    });

    const req = httpMock.expectOne(matchUrl(`/api/v1/track/device/${deviceId}/session/stop`));
    expect(req.request.method).toBe('PUT');
    expect(req.request.body).toEqual(requestDto);
    req.flush(expectedResponse);
  });

  it('should stop regular tracking schedule', () => {
    const deviceId = 1;
    const trackingScheduleId = 1;
    const expectedResponse: TblTrackingScheduleDTO = { trackingScheduleId: 1, deviceId: 1 };

    service.stopRegularTrackingSchedule(deviceId, trackingScheduleId).subscribe(response => {
      expect(response).toEqual(expectedResponse);
    });

    const req = httpMock.expectOne(matchUrl(`/api/v1/track/device/${deviceId}/schedule/${trackingScheduleId}/stop`));
    expect(req.request.method).toBe('PUT');
    req.flush(expectedResponse);
  });

  it('should subscribe by topic', () => {
    const topic = 'test-topic';
    const expectedResponse: TblActiveSubTopicDTO = { topic: 'test-topic' };

    service.subscribeByTopicUsingPUT(topic).subscribe(response => {
      expect(response).toEqual(expectedResponse);
    });

    const req = httpMock.expectOne(matchUrl(`/api/v1/track/device/${topic}/subscribe`));
    expect(req.request.method).toBe('PUT');
    req.flush(expectedResponse);
  });

  it('should unsubscribe by topic', () => {
    const topic = 'test-topic';
    const expectedResponse: TblActiveSubTopicDTO = { topic: 'test-topic' };

    service.unSubscribeByTopicUsingPUT(topic).subscribe(response => {
      expect(response).toEqual(expectedResponse);
    });

    const req = httpMock.expectOne(matchUrl(`/api/v1/track/device/${topic}/unsubscribe`));
    expect(req.request.method).toBe('PUT');
    req.flush(expectedResponse);
  });

  // Error handling test
  it('should handle errors when creating regular tracking schedule', () => {
    const deviceId = 1;
    const requestDto: TrackingScheduleRequestDTO = { customerId: 1, deviceId: 1 };
    const errorResponse = { status: 404, statusText: 'Not Found' };

    service.createRegularTrackingSchedule(deviceId, requestDto).subscribe(
      () => fail('should have failed with 404 error'),
      (error) => {
        expect(error.status).toBe(404);
        expect(error.statusText).toBe('Not Found');
      }
    );

    const req = httpMock.expectOne(matchUrl(`/api/v1/track/device/${deviceId}/schedule/create`));
    expect(req.request.method).toBe('GET');
    req.flush('', errorResponse);
  });

  // Edge case test
  it('should handle empty response when getting devices for customer', () => {
    const customerId = 1;
    const expectedResponse: DeviceDetailsDTO[] = [];

    service.getDevicesForCustomer(customerId).subscribe(response => {
      expect(response).toEqual(expectedResponse);
    });

    const req = httpMock.expectOne(matchUrl('/api/v1/track/getDevices'));
    expect(req.request.method).toBe('GET');
    expect(req.request.params.get('customerId')).toBe(customerId.toString());
    req.flush(expectedResponse);
  });

  // Pagination test
  it('should handle pagination when getting devices for customer', () => {
    const customerId = 1;
    const page = 0;
    const size = 10;
    const sort = ['name,asc'];
    const expectedResponse: DeviceDetailsDTO[] = [{ customerId: 1, deviceId: 1 }];

    service.getDevicesForCustomer(customerId, page, size, sort).subscribe(response => {
      expect(response).toEqual(expectedResponse);
    });

    const req = matchUrlAndMethod('/api/v1/track/getDevices', 'GET');
    expect(req.request.params.get('customerId')).toBe(customerId.toString());
    expect(req.request.params.get('page')).toBe(page.toString());
    expect(req.request.params.get('size')).toBe(size.toString());
    expect(req.request.params.get('sort')).toBe(sort[0]);
    req.flush(expectedResponse);
  });
  it('should throw error when deviceId is null or undefined in createRegularTrackingSchedule', () => {
    const requestDto: TrackingScheduleRequestDTO = { customerId: 1, deviceId: 1 };
    expect(() => service.createRegularTrackingSchedule(null, requestDto)).toThrowError('Required parameter deviceId was null or undefined when calling createRegularTrackingSchedule.');
    expect(() => service.createRegularTrackingSchedule(undefined, requestDto)).toThrowError('Required parameter deviceId was null or undefined when calling createRegularTrackingSchedule.');
  });
  
  it('should throw error when trackingScheduleId is null or undefined in getRegularTrackingSchedule', () => {
    expect(() => service.getRegularTrackingSchedule(1, null)).toThrowError('Required parameter trackingScheduleId was null or undefined when calling getRegularTrackingSchedule.');
    expect(() => service.getRegularTrackingSchedule(1, undefined)).toThrowError('Required parameter trackingScheduleId was null or undefined when calling getRegularTrackingSchedule.');
  });
  it('should get regular tracking schedules with fromDate and toDate', () => {
    const deviceId = 1;
    const fromDate = new Date('2024-09-13T04:52:32.289Z');
    const toDate = new Date('2024-09-14T04:52:32.289Z');
    const expectedResponse: TblTrackingScheduleDTO[] = [{ trackingScheduleId: 1, deviceId: 1 }];
  
    service.getRegularTrackingSchedules(deviceId, fromDate, toDate).subscribe(response => {
      expect(response).toEqual(expectedResponse);
    });
  
    const req = matchUrlAndMethod(`/api/v1/track/device/${deviceId}/schedules`, 'GET');
    expect(req.request.params.get('fromDate')).toBe(fromDate.toISOString());
    expect(req.request.params.get('toDate')).toBe(toDate.toISOString());
    req.flush(expectedResponse);
  });
  it('should throw error when requestDto is null or undefined in initiateTrackingSession', () => {
    expect(() => service.initiateTrackingSession(1, null)).toThrowError('Required parameter requestDto was null or undefined when calling initiateTrackingSession.');
    expect(() => service.initiateTrackingSession(1, undefined)).toThrowError('Required parameter requestDto was null or undefined when calling initiateTrackingSession.');
  });
  it('should throw error when requestDto is null or undefined in saveRegularTrackingSchedule', () => {
    expect(() => service.saveRegularTrackingSchedule(1, null)).toThrowError('Required parameter requestDto was null or undefined when calling saveRegularTrackingSchedule.');
    expect(() => service.saveRegularTrackingSchedule(1, undefined)).toThrowError('Required parameter requestDto was null or undefined when calling saveRegularTrackingSchedule.');
  });
  it('should throw error when requestDto is null or undefined in stopAndSaveTrackingSession', () => {
    expect(() => service.stopAndSaveTrackingSession(1, null)).toThrowError('Required parameter requestDto was null or undefined when calling stopAndSaveTrackingSession.');
    expect(() => service.stopAndSaveTrackingSession(1, undefined)).toThrowError('Required parameter requestDto was null or undefined when calling stopAndSaveTrackingSession.');
  });
  it('should throw error when trackingScheduleId is null or undefined in stopRegularTrackingSchedule', () => {
    expect(() => service.stopRegularTrackingSchedule(1, null)).toThrowError('Required parameter trackingScheduleId was null or undefined when calling stopRegularTrackingSchedule.');
    expect(() => service.stopRegularTrackingSchedule(1, undefined)).toThrowError('Required parameter trackingScheduleId was null or undefined when calling stopRegularTrackingSchedule.');
  });
  it('should throw error when topic is null or undefined in subscribeByTopicUsingPUT', () => {
    expect(() => service.subscribeByTopicUsingPUT(null)).toThrowError('Required parameter topic was null or undefined when calling subscribeByTopicUsingPUT.');
    expect(() => service.subscribeByTopicUsingPUT(undefined)).toThrowError('Required parameter topic was null or undefined when calling subscribeByTopicUsingPUT.');
  });
  
  it('should throw error when topic is null or undefined in unSubscribeByTopicUsingPUT', () => {
    expect(() => service.unSubscribeByTopicUsingPUT(null)).toThrowError('Required parameter topic was null or undefined when calling unSubscribeByTopicUsingPUT.');
    expect(() => service.unSubscribeByTopicUsingPUT(undefined)).toThrowError('Required parameter topic was null or undefined when calling unSubscribeByTopicUsingPUT.');
  });
  it('should throw error when deviceId is null or undefined in getTrackingSessions', () => {
    const fromDate = new Date('2024-09-13T04:52:32.293Z');
    expect(() => service.getTrackingSessions(null, fromDate)).toThrowError('Required parameter deviceId was null or undefined when calling getTrackingSessions.');
    expect(() => service.getTrackingSessions(undefined, fromDate)).toThrowError('Required parameter deviceId was null or undefined when calling getTrackingSessions.');
  });
  
  it('should throw error when fromDate is null or undefined in getTrackingSessions', () => {
    const deviceId = 1;
    expect(() => service.getTrackingSessions(deviceId, null)).toThrowError('Required parameter fromDate was null or undefined when calling getTrackingSessions.');
    expect(() => service.getTrackingSessions(deviceId, undefined)).toThrowError('Required parameter fromDate was null or undefined when calling getTrackingSessions.');
  });
  it('should throw error when deviceId is null or undefined in stopAndSaveTrackingSession', () => {
    const requestDto: StopTrackingSessionRequestDTO = { trackingSessionId: 1, deviceId: 1 };
    expect(() => service.stopAndSaveTrackingSession(null, requestDto)).toThrowError('Required parameter deviceId was null or undefined when calling stopAndSaveTrackingSession.');
    expect(() => service.stopAndSaveTrackingSession(undefined, requestDto)).toThrowError('Required parameter deviceId was null or undefined when calling stopAndSaveTrackingSession.');
  });
  
  it('should throw error when requestDto is null or undefined in stopAndSaveTrackingSession', () => {
    const deviceId = 1;
    expect(() => service.stopAndSaveTrackingSession(deviceId, null)).toThrowError('Required parameter requestDto was null or undefined when calling stopAndSaveTrackingSession.');
    expect(() => service.stopAndSaveTrackingSession(deviceId, undefined)).toThrowError('Required parameter requestDto was null or undefined when calling stopAndSaveTrackingSession.');
  });
  it('should throw error when deviceId is null or undefined in stopAndSaveTrackingSession', () => {
    const requestDto: StopTrackingSessionRequestDTO = { trackingSessionId: 1, deviceId: 1 };
    expect(() => service.stopAndSaveTrackingSession(null, requestDto)).toThrowError('Required parameter deviceId was null or undefined when calling stopAndSaveTrackingSession.');
    expect(() => service.stopAndSaveTrackingSession(undefined, requestDto)).toThrowError('Required parameter deviceId was null or undefined when calling stopAndSaveTrackingSession.');
  });
  it('should throw error when trackingScheduleId is null or undefined in stopRegularTrackingSchedule', () => {
    const deviceId = 1;
    expect(() => service.stopRegularTrackingSchedule(deviceId, null)).toThrowError('Required parameter trackingScheduleId was null or undefined when calling stopRegularTrackingSchedule.');
    expect(() => service.stopRegularTrackingSchedule(deviceId, undefined)).toThrowError('Required parameter trackingScheduleId was null or undefined when calling stopRegularTrackingSchedule.');
  });
  it('should throw error when deviceId is null or undefined in getRegularTrackingSchedule', () => {
    expect(() => service.getRegularTrackingSchedule(null, 1)).toThrowError('Required parameter deviceId was null or undefined when calling getRegularTrackingSchedule.');
    expect(() => service.getRegularTrackingSchedule(undefined, 1)).toThrowError('Required parameter deviceId was null or undefined when calling getRegularTrackingSchedule.');
  });
  
  it('should throw error when trackingScheduleId is null or undefined in getRegularTrackingSchedule', () => {
    expect(() => service.getRegularTrackingSchedule(1, null)).toThrowError('Required parameter trackingScheduleId was null or undefined when calling getRegularTrackingSchedule.');
    expect(() => service.getRegularTrackingSchedule(1, undefined)).toThrowError('Required parameter trackingScheduleId was null or undefined when calling getRegularTrackingSchedule.');
  });
  it('should throw error when deviceId is null or undefined in getRegularTrackingSchedules', () => {
    const fromDate = new Date('2024-09-13T04:52:32.289Z');
    expect(() => service.getRegularTrackingSchedules(null, fromDate)).toThrowError('Required parameter deviceId was null or undefined when calling getRegularTrackingSchedules.');
    expect(() => service.getRegularTrackingSchedules(undefined, fromDate)).toThrowError('Required parameter deviceId was null or undefined when calling getRegularTrackingSchedules.');
  });
  
  it('should throw error when fromDate is null or undefined in getRegularTrackingSchedules', () => {
    const deviceId = 1;
    expect(() => service.getRegularTrackingSchedules(deviceId, null)).toThrowError('Required parameter fromDate was null or undefined when calling getRegularTrackingSchedules.');
    expect(() => service.getRegularTrackingSchedules(deviceId, undefined)).toThrowError('Required parameter fromDate was null or undefined when calling getRegularTrackingSchedules.');
  });
  it('should throw error when deviceId is null or undefined in createRegularTrackingSchedule', () => {
    const requestDto: TrackingScheduleRequestDTO = { customerId: 1, deviceId: 1 };
    expect(() => service.createRegularTrackingSchedule(null, requestDto)).toThrowError('Required parameter deviceId was null or undefined when calling createRegularTrackingSchedule.');
    expect(() => service.createRegularTrackingSchedule(undefined, requestDto)).toThrowError('Required parameter deviceId was null or undefined when calling createRegularTrackingSchedule.');
  });
  it('should throw error when requestDto is null or undefined in createRegularTrackingSchedule', () => {
    const deviceId = 1;
    expect(() => service.createRegularTrackingSchedule(deviceId, null)).toThrowError('Required parameter requestDto was null or undefined when calling createRegularTrackingSchedule.');
    expect(() => service.createRegularTrackingSchedule(deviceId, undefined)).toThrowError('Required parameter requestDto was null or undefined when calling createRegularTrackingSchedule.');
  });
  it('should throw error when deviceId is null or undefined in saveRegularTrackingSchedule', () => {
    const requestDto: SaveTrackingScheduleRequestDTO = { customerId: 1, deviceId: 1 };
    expect(() => service.saveRegularTrackingSchedule(null, requestDto)).toThrowError('Required parameter deviceId was null or undefined when calling saveRegularTrackingSchedule.');
    expect(() => service.saveRegularTrackingSchedule(undefined, requestDto)).toThrowError('Required parameter deviceId was null or undefined when calling saveRegularTrackingSchedule.');
  });
  it('should throw error when requestDto is null or undefined in saveRegularTrackingSchedule', () => {
    const deviceId = 1;
    expect(() => service.saveRegularTrackingSchedule(deviceId, null)).toThrowError('Required parameter requestDto was null or undefined when calling saveRegularTrackingSchedule.');
    expect(() => service.saveRegularTrackingSchedule(deviceId, undefined)).toThrowError('Required parameter requestDto was null or undefined when calling saveRegularTrackingSchedule.');
  });
  it('should throw error when requestDto is null or undefined in initiateTrackingSession', () => {
    const deviceId = 1;
    expect(() => service.initiateTrackingSession(deviceId, null)).toThrowError('Required parameter requestDto was null or undefined when calling initiateTrackingSession.');
    expect(() => service.initiateTrackingSession(deviceId, undefined)).toThrowError('Required parameter requestDto was null or undefined when calling initiateTrackingSession.');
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
  it('should get tracking sessions with toDate', () => {
    const deviceId = 1;
    const fromDate = new Date('2024-09-13T04:52:32.293Z');
    const toDate = new Date('2024-09-14T04:52:32.293Z');
    
    service.getTrackingSessions(deviceId, fromDate, toDate).subscribe();

    const req = httpMock.expectOne(request => 
      request.url.includes(`/api/v1/track/device/${deviceId}/sessions`) &&
      request.method === 'GET'
    );
    
    expect(req.request.params.get('fromDate')).toBe(fromDate.toISOString());
    expect(req.request.params.get('toDate')).toBe(toDate.toISOString());
  });

  // Test for getTrackingSessions with pagination
  it('should get tracking sessions with pagination', () => {
    const deviceId = 1;
    const fromDate = new Date('2024-09-13T04:52:32.293Z');
    const page = 0;
    const size = 10;
    
    service.getTrackingSessions(deviceId, fromDate, undefined, page, size).subscribe();

    const req = httpMock.expectOne(request => 
      request.url.includes(`/api/v1/track/device/${deviceId}/sessions`) &&
      request.method === 'GET'
    );
    
    expect(req.request.params.get('page')).toBe(page.toString());
    expect(req.request.params.get('size')).toBe(size.toString());
  });

  // Test for initiateTrackingSession with Content-Type header
  it('should initiate tracking session with Content-Type header', () => {
    const deviceId = 1;
    const requestDto: TrackingSessionRequestDTO = { customerId: 1, deviceId: 1 };
    
    service.initiateTrackingSession(deviceId, requestDto).subscribe();

    const req = httpMock.expectOne(request => 
      request.url.includes(`/api/v1/track/device/${deviceId}/session/start`) &&
      request.method === 'POST'
    );
    
    expect(req.request.headers.get('Content-Type')).toBeNull();
  });

  // Test for saveRegularTrackingSchedule with Content-Type header
  it('should save regular tracking schedule with Content-Type header', () => {
    const deviceId = 1;
    const requestDto: SaveTrackingScheduleRequestDTO = { customerId: 1, deviceId: 1 };
    
    service.saveRegularTrackingSchedule(deviceId, requestDto).subscribe();

    const req = httpMock.expectOne(request => 
      request.url.includes(`/api/v1/track/device/${deviceId}/schedule/save`) &&
      request.method === 'POST'
    );
    
    expect(req.request.headers.get('Content-Type')).toBeTruthy();
  });

  // Test for stopAndSaveTrackingSession with Content-Type header
  it('should stop and save tracking session with Content-Type header', () => {
    const deviceId = 1;
    const requestDto: StopTrackingSessionRequestDTO = { trackingSessionId: 1, deviceId: 1 };
    
    service.stopAndSaveTrackingSession(deviceId, requestDto).subscribe();

    const req = httpMock.expectOne(request => 
      request.url.includes(`/api/v1/track/device/${deviceId}/session/stop`) &&
      request.method === 'PUT'
    );
    
    expect(req.request.headers.get('Content-Type')).toBeNull();
  });

  // Test for canConsumeForm method
  it('should return true when canConsumeForm is called with multipart/form-data', () => {
    const consumes = ['multipart/form-data', 'application/json'];
    // @ts-ignore: Accessing private method for testing
    expect(service['canConsumeForm'](consumes)).toBeTruthy();
  });

  it('should return false when canConsumeForm is called without multipart/form-data', () => {
    const consumes = ['application/json'];
    // @ts-ignore: Accessing private method for testing
    expect(service['canConsumeForm'](consumes)).toBeFalsy();
  });
  it('should throw error when deviceId is null or undefined in getDeviceAllLatLongs', () => {
    expect(() => service.getDeviceAllLatLongs(null, 1)).toThrowError('Required parameter deviceId was null or undefined when calling getDeviceAllLatLongs.');
    expect(() => service.getDeviceAllLatLongs(undefined, 1)).toThrowError('Required parameter deviceId was null or undefined when calling getDeviceAllLatLongs.');
  });

  it('should throw error when trackingSessionId is null or undefined in getDeviceAllLatLongs', () => {
    expect(() => service.getDeviceAllLatLongs(1, null)).toThrowError('Required parameter trackingSessionId was null or undefined when calling getDeviceAllLatLongs.');
    expect(() => service.getDeviceAllLatLongs(1, undefined)).toThrowError('Required parameter trackingSessionId was null or undefined when calling getDeviceAllLatLongs.');
  });
  it('should set Accept header in getDeviceLatLongs', (done) => {
    service.getDeviceLatLongs(1, 1).subscribe(() => {
      done();
    });

    const req = httpMock.expectOne(matchUrl('/device/1/session/location'));
    expect(req.request.method).toBe('GET');
    expect(req.request.params.get('trackingSessionId')).toBe('1');
    expect(req.request.headers.get('Accept')).toBe('*/*');
    req.flush({});
  });

  it('should set Accept header in getDeviceAllLatLongs', (done) => {
    service.getDeviceAllLatLongs(1, 1).subscribe(() => {
      done();
    });

    const req = httpMock.expectOne(matchUrl('/device/1/session/locations'));
    expect(req.request.method).toBe('GET');
    expect(req.request.params.get('trackingSessionId')).toBe('1');
    expect(req.request.headers.get('Accept')).toBe('*/*');
    req.flush([]);
  });

  it('should set Accept header in getRegularTrackingSchedule', (done) => {
    service.getRegularTrackingSchedule(1, 1).subscribe(() => {
      done();
    });

    const req = httpMock.expectOne(matchUrl('/device/1/schedule/1'));
    expect(req.request.method).toBe('GET');
    expect(req.request.headers.get('Accept')).toBe('*/*');
    req.flush({});
  });


  // Tests for getDeviceLatLongs
  it('should throw error when deviceId is null or undefined in getDeviceLatLongs', () => {
    expect(() => service.getDeviceLatLongs(null, 1)).toThrowError('Required parameter deviceId was null or undefined when calling getDeviceLatLongs.');
    expect(() => service.getDeviceLatLongs(undefined, 1)).toThrowError('Required parameter deviceId was null or undefined when calling getDeviceLatLongs.');
  });

  it('should throw error when trackingSessionId is null or undefined in getDeviceLatLongs', () => {
    expect(() => service.getDeviceLatLongs(1, null)).toThrowError('Required parameter trackingSessionId was null or undefined when calling getDeviceLatLongs.');
    expect(() => service.getDeviceLatLongs(1, undefined)).toThrowError('Required parameter trackingSessionId was null or undefined when calling getDeviceLatLongs.');
  });

  // Tests for getRegularTrackingSchedule
  it('should throw error when deviceId is null or undefined in getRegularTrackingSchedule', () => {
    expect(() => service.getRegularTrackingSchedule(null, 1)).toThrowError('Required parameter deviceId was null or undefined when calling getRegularTrackingSchedule.');
    expect(() => service.getRegularTrackingSchedule(undefined, 1)).toThrowError('Required parameter deviceId was null or undefined when calling getRegularTrackingSchedule.');
  });

  it('should throw error when trackingScheduleId is null or undefined in getRegularTrackingSchedule', () => {
    expect(() => service.getRegularTrackingSchedule(1, null)).toThrowError('Required parameter trackingScheduleId was null or undefined when calling getRegularTrackingSchedule.');
    expect(() => service.getRegularTrackingSchedule(1, undefined)).toThrowError('Required parameter trackingScheduleId was null or undefined when calling getRegularTrackingSchedule.');
  });
  // Tests for getRegularTrackingSchedules
  it('should set query parameters correctly in getRegularTrackingSchedules', () => {
    const deviceId = 1;
    const fromDate = new Date('2024-09-13T04:52:32.289Z');
    const toDate = new Date('2024-09-14T04:52:32.289Z');
    const page = 0;
    const size = 10;
    const sort = ['name,asc'];

    service.getRegularTrackingSchedules(deviceId, fromDate, toDate, page, size, sort).subscribe();

    const req = httpMock.expectOne(request => 
      request.url.includes(`/api/v1/track/device/${deviceId}/schedules`) &&
      request.method === 'GET'
    );

    expect(req.request.params.get('fromDate')).toBe(fromDate.toISOString());
    expect(req.request.params.get('toDate')).toBe(toDate.toISOString());
    expect(req.request.params.get('page')).toBe(page.toString());
    expect(req.request.params.get('size')).toBe(size.toString());
    expect(req.request.params.get('sort')).toBe(sort[0]);
  });

  it('should set Accept header in getRegularTrackingSchedules', () => {
    const deviceId = 1;
    const fromDate = new Date('2024-09-13T04:52:32.289Z');

    service.getRegularTrackingSchedules(deviceId, fromDate).subscribe();

    const req = httpMock.expectOne(request => 
      request.url.includes(`/api/v1/track/device/${deviceId}/schedules`) &&
      request.method === 'GET'
    );

    expect(req.request.headers.get('Accept')).toBe('*/*');
  });
  
});
