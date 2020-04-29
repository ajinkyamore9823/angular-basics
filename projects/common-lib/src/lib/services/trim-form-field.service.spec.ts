import { TestBed } from '@angular/core/testing';

import { TrimFormFieldService } from './trim-form-field.service';

describe('TrimFormFieldService', () => {
  beforeEach(() => TestBed.configureTestingModule({}));

  it('should be created', () => {
    const service: TrimFormFieldService = TestBed.get(TrimFormFieldService);
    expect(service).toBeTruthy();
  });
});
