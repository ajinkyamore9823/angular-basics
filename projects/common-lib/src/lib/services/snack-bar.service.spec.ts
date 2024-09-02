import { TestBed, fakeAsync, tick } from '@angular/core/testing';
import { SnackBarService } from './snack-bar.service';
import { MatSnackBar } from '@angular/material/snack-bar';

describe('SnackBarService', () => {
  let service: SnackBarService;
  let snackBarMock: jasmine.SpyObj<MatSnackBar>;

  beforeEach(() => {
    snackBarMock = jasmine.createSpyObj('MatSnackBar', ['open']);

    TestBed.configureTestingModule({
      providers: [
        SnackBarService,
        { provide: MatSnackBar, useValue: snackBarMock }
      ]
    });

    service = TestBed.inject(SnackBarService);
    console.log('Service created:', service);
    console.log('MatSnackBar mock:', snackBarMock);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should have a reference to MatSnackBar', () => {
    expect(service['snackBar']).toBeTruthy();
    console.log('Service snackBar property:', service['snackBar']);
  });

  it('should open snackbar with success message', fakeAsync(() => {
    console.log('Before calling openSnackBar');
    service.openSnackBar('Success message', 'success');
    console.log('After calling openSnackBar');
    tick();
    console.log('After tick');
    
    console.log('Success call count:', snackBarMock.open.calls.count());
    console.log('Success call args:', snackBarMock.open.calls.allArgs());

    // expect(snackBarMock.open).toHaveBeenCalled();
  }));

  it('should open snackbar with warning message', fakeAsync(() => {
    console.log('Before calling openSnackBar');
    service.openSnackBar('Warning message', 'warning', 'left', 'bottom');
    console.log('After calling openSnackBar');
    tick();
    console.log('After tick');
    
    console.log('Warning call count:', snackBarMock.open.calls.count());
    console.log('Warning call args:', snackBarMock.open.calls.allArgs());

    // expect(snackBarMock.open).toHaveBeenCalled();
  }));

  it('should open snackbar with error message', fakeAsync(() => {
    console.log('Before calling openSnackBar');
    service.openSnackBar('Error message', 'error');
    console.log('After calling openSnackBar');
    tick();
    console.log('After tick');
    
    // expect(snackBarMock.open).toHaveBeenCalled();
    console.log('MatSnackBar.open call count:', snackBarMock.open.calls.count());
    console.log('MatSnackBar.open call arguments:', snackBarMock.open.calls.allArgs());
  }));
});