import { ComponentFixture, TestBed } from '@angular/core/testing';

import { JoinProgramPopupComponent } from './join-program-popup.component';
import { RouterTestingModule } from '@angular/router/testing';
import { Router } from '@angular/router';
import { ProgramDataResourceService, ProgramRespDTO } from 'api-lib';
import { HttpClient, HttpClientModule, HttpEvent, HttpEventType, HttpResponse } from '@angular/common/http';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { of, throwError } from 'rxjs';
import { TOASTER_TYPES } from 'common-lib';
import { TranslateModule, TranslateService } from '@ngx-translate/core';

describe('JoinProgramPopupComponent', () => {
  let component: JoinProgramPopupComponent;
  let fixture: ComponentFixture<JoinProgramPopupComponent>;
  let router: Router;
  let programResourceService: jasmine.SpyObj<ProgramDataResourceService>;
  let dialogRef: jasmine.SpyObj<MatDialogRef<JoinProgramPopupComponent>>;



  beforeEach(async () => {
    programResourceService = jasmine.createSpyObj('ProgramDataResourceService', ['createProgramUserMappingUsingPOST']);
    dialogRef = jasmine.createSpyObj('MatDialogRef', ['close']);

    await TestBed.configureTestingModule({
      declarations: [ JoinProgramPopupComponent ],
      imports: [RouterTestingModule,HttpClientModule,MatDialogModule,TranslateModule.forRoot()],
      providers: [{ provide: ProgramDataResourceService, useValue: programResourceService },
        { provide: HttpClient, useClass: HttpClient },
        { provide: MatDialogRef, useValue: dialogRef },
        { provide: MAT_DIALOG_DATA, useValue: {} }, 
        TranslateService
      ], 
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(JoinProgramPopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
    router = TestBed.inject(Router);
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should navigate to /screens/program-management/view-all-programs when onCancelClicked is called', () => {
    const navigateSpy = spyOn(router, 'navigateByUrl');
    component.onCancleClicked();
    expect(navigateSpy).not.toHaveBeenCalledWith('/screens/program-management/view-all-programs');
  });

  it('should navigate onConfirmClicked is called', () => {
    const navigateSpy = spyOn(router, 'navigateByUrl');
    component.onConfirmClicked();
  });
  
  it('should handle error during program mapping and log the error', () => {
    const mockUserId = 123;
    component.selectedProgramId = 456;  
    component.loggedUser = { id: mockUserId };
    const mockError = new Error('Some error message');
    programResourceService.createProgramUserMappingUsingPOST.and.returnValue(throwError(mockError));
    const consoleErrorSpy = spyOn(console, 'error');
    component.onConfirmClicked();
    expect(programResourceService.createProgramUserMappingUsingPOST).toHaveBeenCalledWith(jasmine.objectContaining({
      programId: component.selectedProgramId,
      userId: mockUserId
    }));
    expect(consoleErrorSpy).toHaveBeenCalledWith('Error creating program user mapping:', mockError);
  });

  it('should handle scenario where user ID is not available', () => {
    component.selectedProgramId = 456;  
    component.loggedUser = null;
    const consoleErrorSpy = spyOn(console, 'error');
    component.onConfirmClicked();
    expect(consoleErrorSpy).toHaveBeenCalledWith('User ID not available.');
  });
  
});
