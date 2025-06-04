import { TestBed } from '@angular/core/testing';

import { ChartDataManipulationService } from './chart-data-manipulation.service';

describe('ChartDataManipulationService', () => {
  let service: ChartDataManipulationService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ChartDataManipulationService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should call getLinearRegressionData', () => {
    let data = [[1, 12], [2, 14], [3, 16], [undefined, undefined], [null, null]];
    service.getLinearRegressionData(data, 2, 0);
  });


});
