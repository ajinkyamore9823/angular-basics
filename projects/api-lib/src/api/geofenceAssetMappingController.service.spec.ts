import { TestBed } from '@angular/core/testing';
import { GeofenceAssetMappingControllerService } from "./geofenceAssetMappingController.service";

describe("GeofenceAssetMappingControllerService", () => {
  let service: GeofenceAssetMappingControllerService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(GeofenceAssetMappingControllerService);
  });

  describe('method1', () => {
    it('should ...', () => {
      expect(service).toBeTruthy();
    });
  });
});
