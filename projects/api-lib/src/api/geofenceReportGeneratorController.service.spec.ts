import { TestBed } from '@angular/core/testing';
import { GeofenceReportGeneratorControllerService } from "./geofenceReportGeneratorController.service";

describe("GeofenceReportGeneratorControllerService", () => {
  let service: GeofenceReportGeneratorControllerService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(GeofenceReportGeneratorControllerService);
  });

  describe('method1', () => {
    it('should ...', () => {
      expect(service).toBeTruthy();
    });
  });
});
