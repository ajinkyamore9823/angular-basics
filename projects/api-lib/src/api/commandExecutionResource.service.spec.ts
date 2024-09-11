import { TestBed } from '@angular/core/testing';
import { CommandExecutionResourceService } from "./commandExecutionResource.service";

describe("CommandExecutionResourceService", () => {
  let service: CommandExecutionResourceService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CommandExecutionResourceService);
  });

  describe('method1', () => {
    it('should ...', () => {
      expect(service).toBeTruthy();
    });
  });
});
