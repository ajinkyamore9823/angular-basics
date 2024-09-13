import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { TrackVehicleControllerService } from './trackVehicleController.service';
import { Configuration } from '../configuration';
import { BASE_PATH } from '../variables';


describe('TrackVehicleControllerService', () => {
  let service: TrackVehicleControllerService;
  let httpMock: HttpTestingController;
  const basePath = 'http://example.com';

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [
        TrackVehicleControllerService,
        { provide: Configuration, useValue: new Configuration({ basePath }) },
        { provide: BASE_PATH, useValue: basePath }
      ]
    });
    service = TestBed.inject(TrackVehicleControllerService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});