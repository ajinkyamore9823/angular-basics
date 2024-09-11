import { TestBed } from '@angular/core/testing';
import { FilterVehiclesResourceService } from "./filterVehiclesResource.service";

describe("FilterVehiclesResourceService", () => {
  let service: FilterVehiclesResourceService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(FilterVehiclesResourceService);
  });

  describe('method1', () => {
    it('should ...', () => {
      expect(service).toBeTruthy();
    });
  });
});
