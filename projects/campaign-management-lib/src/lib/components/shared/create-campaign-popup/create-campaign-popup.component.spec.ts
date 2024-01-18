import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatDialogRef } from '@angular/material/dialog';
import { IntercomService } from 'common-lib';
import { CampaignRequestResourceService } from 'api-lib';
import { Router } from '@angular/router';
import { ErrorHandlingService } from 'common-lib';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { CreateCampaignPopupComponent } from './create-campaign-popup.component';

describe('CreateCampaignPopupComponent', () => {
  let component: CreateCampaignPopupComponent;
  let fixture: ComponentFixture<CreateCampaignPopupComponent>;
  let dialogRefSpy: jasmine.SpyObj<MatDialogRef<CreateCampaignPopupComponent>>;
  let mockData: any; // Your test data object here

  beforeEach(async () => {
    // Create a spy for MatDialogRef
    const dialogSpy = jasmine.createSpyObj('MatDialogRef', ['close']);

    await TestBed.configureTestingModule({
      declarations: [CreateCampaignPopupComponent],
      providers: [
        { provide: MatDialogRef, useValue: dialogSpy }
        // Add other providers that the component depends on
      ],
    }).compileComponents();
  });

  beforeEach(() => {
    const dialogDataStub = () => ({});
    const matDialogStub = () => ({
      open: (popupComponent, object) => ({
        close: () => ({}),
        afterClosed: () => ({ subscribe: f => f({}) })
      })
    });
    const matDialogRefStub = () => ({});
    const intercomServiceStub = () => ({ getPersist: string => ({}) });
    const campaignRequestResourceServiceStub = () => ({
      createCampaignRequestDevicesUsingPOST: payload => ({
        subscribe: f => f({})
      }),
      createCampaignRequestGroupUsingPOST: (id, payload) => ({
        subscribe: f => f({})
      })
    });
    const routerStub = () => ({ navigateByUrl: string => ({}) });
    const errorHandlingServiceStub = () => ({});
    TestBed.configureTestingModule({
      imports: [FormsModule, MatDialogModule , ReactiveFormsModule],
      schemas: [NO_ERRORS_SCHEMA],
      declarations: [CreateCampaignPopupComponent],
      providers: [
        { provide: MatDialog, useFactory: matDialogStub },
        { provide: MatDialogRef, useFactory: matDialogRefStub },
        { provide: MAT_DIALOG_DATA, useFactory: dialogDataStub },
        { provide: IntercomService, useFactory: intercomServiceStub },
        {
          provide: CampaignRequestResourceService,
          useFactory: campaignRequestResourceServiceStub
        },
        { provide: Router, useFactory: routerStub },
        { provide: ErrorHandlingService, useFactory: errorHandlingServiceStub }
      ]
    });
    fixture = TestBed.createComponent(CreateCampaignPopupComponent);
    component = fixture.componentInstance;
    dialogRefSpy = TestBed.inject(MatDialogRef) as jasmine.SpyObj<MatDialogRef<CreateCampaignPopupComponent>>;
  });

  // it('can load instance', () => {
  //   expect(component).toBeTruthy();
  // });

  // it(`missedFields has default value`, () => {
  //   expect(component.missedFields).toEqual([]);
  // });

  describe('ngOnInit', () => {
    // it('makes expected calls', () => {
    //   const intercomServiceStub: IntercomService = fixture.debugElement.injector.get(
    //     IntercomService
    //   );
    //   spyOn(intercomServiceStub, 'getPersist').and.callThrough();
    //   component.ngOnInit();
    //   expect(intercomServiceStub.getPersist).toHaveBeenCalled();
    // });
  });

  // describe('onCreateCampaignClicked', () => {
  //   it('makes expected calls', () => {
  //     spyOn(component, 'validate').and.callThrough();
  //     spyOn(component, 'createCampaignUsingGroup').and.callThrough();
  //     spyOn(component, 'createCampaignUsingDevices').and.callThrough();
  //     component.onCreateCampaignClicked();
  //     expect(component.validate).toHaveBeenCalled();
  //     expect(component.createCampaignUsingGroup).toHaveBeenCalled();
  //     expect(component.createCampaignUsingDevices).toHaveBeenCalled();
  //   });
  // });

  // describe('validate', () => {
  //   it('makes expected calls', () => {
  //     spyOn(component, 'getVal').and.callThrough();
  //     component.validate();
  //     expect(component.getVal).toHaveBeenCalled();
  //   });
  // });

  // describe('confirmCreateCampaign', () => {
  //   it('makes expected calls', () => {
  //     const matDialogStub: MatDialog = fixture.debugElement.injector.get(
  //       MatDialog
  //     );
  //     spyOn(component, 'validate').and.callThrough();
  //     spyOn(component, 'onCreateCampaignClicked').and.callThrough();
  //     spyOn(matDialogStub, 'open').and.callThrough();
  //     component.confirmCreateCampaign();
  //     expect(component.validate).toHaveBeenCalled();
  //     expect(component.onCreateCampaignClicked).toHaveBeenCalled();
  //     expect(matDialogStub.open).toHaveBeenCalled();
  //   });
  // });
  
  // it('should not close dialog if validation fails', () => {
  //   // Arrange
  //   spyOn(component, 'validate').and.returnValue(false);

  //   // Act
  //   component.onCreateCampaignClicked();

  //   // Assert
  //   //expect(dialogRefSpy.close).not.toHaveBeenCalled();
  // });

});
