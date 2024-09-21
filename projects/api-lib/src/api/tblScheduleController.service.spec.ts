import { TestBed } from '@angular/core/testing';
import { HttpClient } from '@angular/common/http';
import { of } from 'rxjs';
import { TblScheduleControllerService } from './tblScheduleController.service';
import { ScheduleRequestDTO } from '../model/scheduleRequestDTO';
import { ScheduleResponseDTO } from '../model/scheduleResponseDTO';
import { ScheduleDetailDTO } from '../model/scheduleDetailDTO';
import { UpdateScheduleRequestDTO } from '../model/updateScheduleRequestDTO';
import { UpdateScheduleResponseDTO } from '../model/updateScheduleResponseDTO';
import { ActivateDeactivateScheduleResponseDTO } from '../model/activateDeactivateScheduleResponseDTO';
import { RecepientDetailsDTO } from '../model/recepientDetailsDTO';
import { Configuration } from 'api-lib/configuration';
import { HttpTestingController } from '@angular/common/http/testing';

describe('TblScheduleControllerService', () => {
  let service: TblScheduleControllerService;
  let httpClientSpy: jasmine.SpyObj<HttpClient>;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    httpClientSpy = jasmine.createSpyObj('HttpClient', ['get', 'post', 'put', 'delete']);
    
    TestBed.configureTestingModule({
      providers: [
        TblScheduleControllerService,
        { provide: HttpClient, useValue: httpClientSpy },
        { provide: 'BASE_PATH', useValue: 'http://example.com' }
      ]
    });
    service = TestBed.inject(TblScheduleControllerService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should activate a schedule', (done: DoneFn) => {
    const scheduleId = 1;
    const dummyResponse: ActivateDeactivateScheduleResponseDTO = {
      message: 'Schedule activated',
      scheduleId: scheduleId,
      status: 'ACTIVE'
    };
    httpClientSpy.put.and.returnValue(of(dummyResponse));

    service.activateScheduleUsingPUT(scheduleId).subscribe({
      next: response => {
        expect(response).toEqual(dummyResponse);
        done();
      },
      error: done.fail
    });
    expect(httpClientSpy.put.calls.count()).toBe(1);
  });

  it('should create a schedule', (done: DoneFn) => {
    const dummyRequest: ScheduleRequestDTO = {
      frequency: ScheduleRequestDTO.FrequencyEnum.DAILY,
      geofenceId: 1,
      isSetupSMS: false,
      recepients: [{ email: 'test@example.com' } as RecepientDetailsDTO],
      scheduleName: 'Test Schedule',
      timezone: 'UTC',
      startDate: '2023-09-11 00:00:00',
      endDate: '2023-09-12 00:00:00',
      durationHours: 24,
    };
    const dummyResponse: ScheduleResponseDTO = {
      geofenceId: 1,
      message: 'Schedule created',
      scheduleId: 1,
      scheduleName: 'Test Schedule'
    };
    httpClientSpy.post.and.returnValue(of(dummyResponse));

    service.createScheduleUsingPOST(dummyRequest).subscribe({
      next: response => {
        expect(response).toEqual(dummyResponse);
        done();
      },
      error: done.fail
    });
    expect(httpClientSpy.post.calls.count()).toBe(1);
  });

  it('should deactivate a schedule', (done: DoneFn) => {
    const scheduleId = 1;
    const dummyResponse: ActivateDeactivateScheduleResponseDTO = {
      message: 'Schedule deactivated',
      scheduleId: scheduleId,
      status: 'INACTIVE'
    };
    httpClientSpy.put.and.returnValue(of(dummyResponse));

    service.deactivateScheduleUsingPUT(scheduleId).subscribe({
      next: response => {
        expect(response).toEqual(dummyResponse);
        done();
      },
      error: done.fail
    });
    expect(httpClientSpy.put.calls.count()).toBe(1);
  });

  it('should delete a schedule', (done: DoneFn) => {
    const scheduleId = 1;
    const dummyResponse: ActivateDeactivateScheduleResponseDTO = {
      message: 'Schedule deleted',
      scheduleId: scheduleId,
      status: 'DELETED'
    };
    httpClientSpy.delete.and.returnValue(of(dummyResponse));

    service.deleteScheduleUsingDELETE(scheduleId).subscribe({
      next: response => {
        expect(response).toEqual(dummyResponse);
        done();
      },
      error: done.fail
    });
    expect(httpClientSpy.delete.calls.count()).toBe(1);
  });

  it('should get all schedules', (done: DoneFn) => {
    const geofenceId = 1;
    const dummyResponse: ScheduleDetailDTO[] = [
      {
        scheduleId: 1,
        scheduleName: 'Test Schedule 1',
        geofenceId: geofenceId,
        frequency: ScheduleDetailDTO.FrequencyEnum.DAILY
      },
      {
        scheduleId: 2,
        scheduleName: 'Test Schedule 2',
        geofenceId: geofenceId,
        frequency: ScheduleDetailDTO.FrequencyEnum.WEEKLY
      }
    ];
    httpClientSpy.get.and.returnValue(of(dummyResponse));

    service.getAllSchedulesUsingGET(geofenceId).subscribe({
      next: response => {
        expect(response).toEqual(dummyResponse);
        done();
      },
      error: done.fail
    });
    expect(httpClientSpy.get.calls.count()).toBe(1);
  });

  it('should get a schedule by ID', (done: DoneFn) => {
    const scheduleId = 1;
    const dummyResponse: ScheduleDetailDTO = {
      scheduleId: scheduleId,
      scheduleName: 'Test Schedule',
      geofenceId: 1,
      frequency: ScheduleDetailDTO.FrequencyEnum.DAILY
    };
    httpClientSpy.get.and.returnValue(of(dummyResponse));

    service.getScheduleByscheduleIDUsingGET(scheduleId).subscribe({
      next: response => {
        expect(response).toEqual(dummyResponse);
        done();
      },
      error: done.fail
    });
    expect(httpClientSpy.get.calls.count()).toBe(1);
  });

  it('should update a schedule', (done: DoneFn) => {
    const dummyRequest: UpdateScheduleRequestDTO = {
      scheduleId: 1,
      frequency: UpdateScheduleRequestDTO.FrequencyEnum.WEEKLY
    };
    const dummyResponse: UpdateScheduleResponseDTO = {
      geofenceId: 1,
      message: 'Schedule updated',
      scheduleId: 1,
      scheduleName: 'Updated Test Schedule'
    };
    httpClientSpy.put.and.returnValue(of(dummyResponse));

    service.updateScheduleUsingPUT(dummyRequest).subscribe({
      next: response => {
        expect(response).toEqual(dummyResponse);
        done();
      },
      error: done.fail
    });
    expect(httpClientSpy.put.calls.count()).toBe(1);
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
    const testService = new TblScheduleControllerService(httpMock as any, testBasePath, null);
    expect((testService as any).basePath).toBe('http://test.comgeofencing');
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
    const testService = new TblScheduleControllerService(httpMock as any, null, testConfig);
    expect((testService as any).configuration).toEqual(testConfig);
  });
});
