import { TestBed } from '@angular/core/testing';
import { SnackBarService } from './snack-bar.service';
import { Router } from '@angular/router';
import { ErrorType } from '../kpit-component/models/error-config.model';
import { AbstractControl } from '@angular/forms';
import { ErrorHandlingService } from './error-handling.service';

describe('ErrorHandlingService', () => {
  let service: ErrorHandlingService;

  beforeEach(() => {
    const snackBarServiceStub = () => ({
      openSnackBar: (message, string) => ({})
    });
    const routerStub = () => ({ navigate: (array, object) => ({}) });
    TestBed.configureTestingModule({
      providers: [
        ErrorHandlingService,
        { provide: SnackBarService, useFactory: snackBarServiceStub },
        { provide: Router, useFactory: routerStub }
      ]
    });
    service = TestBed.get(ErrorHandlingService);
  });

  it('can load instance', () => {
    expect(service).toBeTruthy();
  });

  // it('goToErrorPage', () => {
  //   spyOn(service, 'goToErrorPage').and.callThrough();
  //   service.goToErrorPage('','');
  //   expect(service.goToErrorPage).toHaveBeenCalled();
  // });
});
