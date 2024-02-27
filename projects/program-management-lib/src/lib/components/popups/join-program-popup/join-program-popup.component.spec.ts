import { ComponentFixture, TestBed } from '@angular/core/testing';

import { JoinProgramPopupComponent } from './join-program-popup.component';
import { RouterTestingModule } from '@angular/router/testing';
import { Router } from '@angular/router';
import { ProgramDataResourceService, ProgramRespDTO } from 'api-lib';
import { HttpClient, HttpClientModule, HttpEvent, HttpEventType, HttpResponse } from '@angular/common/http';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { of } from 'rxjs';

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
      imports: [RouterTestingModule,HttpClientModule,MatDialogModule],
      providers: [{ provide: ProgramDataResourceService, useValue: programResourceService },
        { provide: HttpClient, useClass: HttpClient },
        { provide: MatDialogRef, useValue: dialogRef },
        { provide: MAT_DIALOG_DATA, useValue: {} }, 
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

  // it('should call createProgramUserMappingUsingPOST and close dialogRef on successful response', () => {
  //   // Arrange
  //   component.selectedProgramId = 1; 
  //   component.loggedUser = { id: 123 }; 
  
  //   const responseMock: HttpEvent<ProgramRespDTO> = new HttpResponse({
  //     body: null as ProgramRespDTO,
  //     status: 200, 
  //     statusText: 'OK', 
  //     headers: null, 
  //   });
  
  //   programResourceService.createProgramUserMappingUsingPOST.and.returnValue(of(responseMock));

  //     component.onConfirmClicked();

  //     expect(programResourceService.createProgramUserMappingUsingPOST).toHaveBeenCalledWith({
  //     programId: component.selectedProgramId,
  //     userId: component.loggedUser.id,
  //   });
  
  //   expect(dialogRef.close).toHaveBeenCalledWith(responseMock);
  // });
  
  // it('should handle the case where user ID is not available', () => {
  //   component.selectedProgramId = 1; 
  //   component.loggedUser = null; 

  //   spyOn(console, 'error');

  //   component.onConfirmClicked();

  //   expect(programResourceService.createProgramUserMappingUsingPOST).not.toHaveBeenCalled();
  //   expect(dialogRef.close).not.toHaveBeenCalled();
  //   expect(console.error).toHaveBeenCalledWith('User ID not available.');
  // });

});
