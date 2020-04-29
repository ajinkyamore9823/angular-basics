import { TestBed } from '@angular/core/testing';

import { DataTableConfigService } from './data-table-config.service';

describe('DataTableConfigService', () => {
  beforeEach(() => TestBed.configureTestingModule({}));

  it('should be created', () => {
    const service: DataTableConfigService = TestBed.get(DataTableConfigService);
    expect(service).toBeTruthy();
  });
});
