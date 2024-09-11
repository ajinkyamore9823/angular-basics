import { TestBed } from '@angular/core/testing';
import { MaintenanceForecastResourceService } from "./maintenanceForecastResource.service";

describe("MaintenanceForecastResourceService", () => {
  let service: MaintenanceForecastResourceService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(MaintenanceForecastResourceService);
  });

  describe('method1', () => {
    it('should ...', () => {
      expect(service).toBeTruthy();
    });
  });
});
