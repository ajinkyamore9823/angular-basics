import { TestBed } from '@angular/core/testing';
import { HubConnStringControllerService } from "./hubConnStringController.service";

describe("HubConnStringControllerService", () => {
  let service: HubConnStringControllerService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(HubConnStringControllerService);
  });

  describe('method1', () => {
    it('should ...', () => {
      expect(service).toBeTruthy();
    });
  });
});
