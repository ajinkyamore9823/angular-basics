import { TestBed } from '@angular/core/testing';
import { GeofenceUserMappingControllerService } from "./geofenceUserMappingController.service";

describe("GeofenceUserMappingControllerService", () => {
  let service: GeofenceUserMappingControllerService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(GeofenceUserMappingControllerService);
  });

  describe('method1', () => {
    it('should ...', () => {
      expect(service).toBeTruthy();
    });
  });
});
