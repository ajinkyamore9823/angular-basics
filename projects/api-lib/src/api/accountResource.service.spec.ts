import { TestBed } from '@angular/core/testing';
import { AccountResourceService } from "./accountResource.service";

describe("AccountResourceService", () => {
  let service: AccountResourceService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(AccountResourceService);
  });

  describe('method1', () => {
    it('should ...', () => {
      expect(service).toBeTruthy();
    });
  });
});
