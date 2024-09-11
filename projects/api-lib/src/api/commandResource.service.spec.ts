import { TestBed } from '@angular/core/testing';
import { CommandResourceService } from "./commandResource.service";

describe("CommandResourceService", () => {
  let service: CommandResourceService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CommandResourceService);
  });

  describe('method1', () => {
    it('should ...', () => {
      expect(service).toBeTruthy();
    });
  });
});
