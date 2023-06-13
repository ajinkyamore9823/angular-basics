import { TestBed } from '@angular/core/testing';

import { SnackBarService } from './snack-bar.service';
import { SharedMaterialLibModule } from 'shared-material-lib';

describe('SnackBarService', () => {
  beforeEach(() => TestBed.configureTestingModule({
    imports: [SharedMaterialLibModule]
  }));

  it('should be created', () => {
    const service: SnackBarService = TestBed.get(SnackBarService);
    expect(service).toBeTruthy();
  });

  // it('openSnackBar', () => {
  //   const service: SnackBarService = TestBed.get(SnackBarService);
  //   spyOn(service, 'openSnackBar').and.callThrough();
  //   service.openSnackBar();
  //   expect(service.openSnackBar).toBeTruthy();
  // });
});
