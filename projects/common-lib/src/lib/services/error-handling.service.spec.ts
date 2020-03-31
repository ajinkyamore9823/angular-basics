import { TestBed } from '@angular/core/testing';

import { ErrorHandlingService } from './error-handling.service';
import { SharedMaterialLibModule } from 'shared-material-lib';
import { RouterTestingModule } from '@angular/router/testing';

describe('ErrorHandlingService', () => {
  beforeEach(() => TestBed.configureTestingModule({
    imports: [SharedMaterialLibModule, RouterTestingModule]
  }));

  it('should be created', () => {
    const service: ErrorHandlingService = TestBed.get(ErrorHandlingService);
    expect(service).toBeTruthy();
  });
});
