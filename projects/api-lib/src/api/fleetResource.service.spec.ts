import { TestBed } from '@angular/core/testing';
import { FleetResourceService } from "./fleetResource.service";

describe("FleetResourceService", () => {
  let service: FleetResourceService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(FleetResourceService);
  });

  describe('method1', () => {
    it('should ...', () => {
      expect(service).toBeTruthy();
    });
  });
});
