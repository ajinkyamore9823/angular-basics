import { TestBed } from '@angular/core/testing';

import { MyPackageLibService } from './my-package-lib.service';

describe('MyPackageLibService', () => {
  let service: MyPackageLibService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(MyPackageLibService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
