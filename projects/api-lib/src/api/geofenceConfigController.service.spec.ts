import { TestBed } from '@angular/core/testing';
import { GeofenceConfigControllerService } from "./geofenceConfigController.service";

describe("GeofenceConfigControllerService", () => {
  let service: GeofenceConfigControllerService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(GeofenceConfigControllerService);
  });

  describe('method1', () => {
    it('should ...', () => {
      expect(service).toBeTruthy();
    });
  });
});
