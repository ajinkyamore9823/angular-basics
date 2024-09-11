import { TestBed } from '@angular/core/testing';
import { GeofenceMasterControllerService } from "./geofenceMasterController.service";

describe("GeofenceMasterControllerService", () => {
  let service: GeofenceMasterControllerService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(GeofenceMasterControllerService);
  });

  describe('method1', () => {
    it('should ...', () => {
      expect(service).toBeTruthy();
    });
  });
});
