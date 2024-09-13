import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { TrackDeviceControllerService } from './trackDeviceController.service';
import { Configuration } from '../configuration';
import { BASE_PATH } from '../variables';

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

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});