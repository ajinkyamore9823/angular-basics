import { ComponentFixture, TestBed, fakeAsync, tick} from '@angular/core/testing';
import { CreateSoftwareCampaignComponent } from './create-software-campaign.component';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import { Router, ActivatedRoute } from '@angular/router';
import { IntercomService, ErrorHandlingService } from 'common-lib';
import { CampaignDataResourceService, CampaignRequestResourceService } from 'api-lib';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { of, throwError } from 'rxjs';
import { TOASTER_TYPES } from 'common-lib';
import { CreateCampaignPopupComponent } from '../../../shared/create-campaign-popup/create-campaign-popup.component';
import { SimpleChange } from '@angular/core';
import { HttpResponse, HttpErrorResponse } from '@angular/common/http';
import { CampApplyRespDTO } from 'api-lib';

describe('CreateSoftwareCampaignComponent', () => {
  let component: CreateSoftwareCampaignComponent;
  let fixture: ComponentFixture<CreateSoftwareCampaignComponent>;
  let formBuilder: FormBuilder;
  let mockRouter: jasmine.SpyObj<Router>;
  let mockTranslateService: jasmine.SpyObj<TranslateService>;
  let mockDialog: jasmine.SpyObj<MatDialog>;
  let mockCampaignResourceService: jasmine.SpyObj<CampaignRequestResourceService>;

  beforeEach(async () => {
    mockDialog = jasmine.createSpyObj('MatDialog', ['open']);
    mockCampaignResourceService = jasmine.createSpyObj('CampaignRequestResourceService', ['createCampaignRequestUsingPOST']);
    mockRouter = jasmine.createSpyObj('Router', ['navigateByUrl']);
    mockTranslateService = jasmine.createSpyObj('TranslateService', ['instant']);

    const mockMatDialog = jasmine.createSpyObj('MatDialog', ['open']);
    const mockMatDialogRef = jasmine.createSpyObj('MatDialogRef', ['close']);
    // const mockRouter = jasmine.createSpyObj('Router', ['navigateByUrl']);
    const mockActivatedRoute = {};
    const mockIntercomService = jasmine.createSpyObj('IntercomService', ['getPersist', 'showToaster']);
    const mockErrorHandlingService = jasmine.createSpyObj('ErrorHandlingService', ['getErrorMsgsForFields']);
    const mockCampaignDataResourceService = jasmine.createSpyObj('CampaignDataResourceService', ['checkCampaignSummaryByDeviceTypeUsingPOST']);
    const mockCampaignRequestResourceService = jasmine.createSpyObj('CampaignRequestResourceService', ['createCampaignRequestUsingPOST', 'createCampaignRequestGroupUsingPOST']);
    // const mockTranslateService = jasmine.createSpyObj('TranslateService', ['instant']);
    mockTranslateService.instant.and.callFake((key) => key);

    await TestBed.configureTestingModule({
      declarations: [ CreateSoftwareCampaignComponent ],
      imports: [ 
        ReactiveFormsModule,
        TranslateModule.forRoot()
      ],
      providers: [
        FormBuilder,
        { provide: MatDialog, useValue: mockMatDialog },
        { provide: MatDialogRef, useValue: mockMatDialogRef },
        { provide: Router, useValue: mockRouter },
        { provide: ActivatedRoute, useValue: mockActivatedRoute },
        { provide: IntercomService, useValue: mockIntercomService },
        { provide: ErrorHandlingService, useValue: mockErrorHandlingService },
        { provide: CampaignDataResourceService, useValue: mockCampaignDataResourceService },
        { provide: CampaignRequestResourceService, useValue: mockCampaignRequestResourceService },
        { provide: TranslateService, useValue: mockTranslateService }
      ]
    }).compileComponents();

    formBuilder = TestBed.inject(FormBuilder);
  });

  beforeEach(() => {
    try {
      fixture = TestBed.createComponent(CreateSoftwareCampaignComponent);
      component = fixture.componentInstance;
      component.data = { packageVersionId: '123', activationTime: new Date(), version: '1.0' };
      component.selectedDeviceIds = [{ deviceId: 'device1', deviceType: 'type1', deviceTypeId: 'typeId1' }];
      component.newCampaignForm = formBuilder.group({
        campaignNamePrefix: ['Test'],
        campaignName: ['Campaign'],
        selectedOrchestrationType: [false],
        batchOrchestrationType: ['automatic'],
        deviceCount: [{ value: null, disabled: true }],
        batchExecutionPercentage: [{ value: null, disabled: true }]
      });
      fixture.detectChanges();
    } catch (error) {
      console.error('Error during component initialization:', error);
    }
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('toggleFormControls', () => {
    it('should disable form controls when selectedOrchestrationType is true', () => {
      component.toggleFormControls(true);

      expect(component.newCampaignForm.get('batchOrchestrationType').disabled).toBeTruthy();
      expect(component.newCampaignForm.get('deviceCount').disabled).toBeTruthy();
      expect(component.newCampaignForm.get('batchExecutionPercentage').disabled).toBeTruthy();
      expect(component.helpBoxOpen).toBeFalsy();
    });

    it('should enable form controls when selectedOrchestrationType is false', () => {
      component.toggleFormControls(false);

      expect(component.newCampaignForm.get('batchOrchestrationType').enabled).toBeTruthy();
      expect(component.newCampaignForm.get('deviceCount').enabled).toBeTruthy();
      expect(component.newCampaignForm.get('batchExecutionPercentage').enabled).toBeTruthy();
      expect(component.orchestrationSelectedType).toBe('AUTOMATIC');
      expect(component.helpBoxOpen).toBeFalsy();
    });
  });

  describe('onOrchestrationTypeChange', () => {
    it('should set batchOrchestrationType to manual when manual is selected', () => {
      const event = { target: { value: 'manual' } } as any;
      component.onOrchestrationTypeChange(event);

      expect(component.batchOrchestrationType).toBe('manual');
      expect(component.orchestrationSelectedType).toBe('MANUAL');
      expect(component.isBatchOrchestration).toBeFalsy();
    });

    it('should set batchOrchestrationType to automatic when automatic is selected', () => {
      const event = { target: { value: 'automatic' } } as any;
      component.onOrchestrationTypeChange(event);

      expect(component.batchOrchestrationType).toBe('automatic');
      expect(component.orchestrationSelectedType).toBe('AUTOMATIC');
      expect(component.isBatchOrchestration).toBeFalsy();
    });

    it('should set isBatchOrchestration to false when selectedOrchestrationType is false', () => {
      component.newCampaignForm.patchValue({ selectedOrchestrationType: false });
      const event = { target: { value: 'manual' } } as any;
      component.onOrchestrationTypeChange(event);

      expect(component.isBatchOrchestration).toBeFalsy();
    });
  });
  describe('handleButtonClick', () => {
    it('should toggle buttonClicked and helpBoxOpen', () => {
      component.buttonClicked = false;
      component.helpBoxOpen = false;

      component.handleButtonClick();

      expect(component.buttonClicked).toBeTruthy();
      expect(component.helpBoxOpen).toBeTruthy();

      component.handleButtonClick();

      expect(component.buttonClicked).toBeTruthy();
      expect(component.helpBoxOpen).toBeFalsy();
    });
  });

  describe('afterSelectingPriorityType', () => {
    it('should set selectedPriority', () => {
      const priority = 'HIGH';

      component.afterSelectingPriorityType(priority);

      expect(component.selectedPriority).toBe(priority);
    });
  });

  describe('onCampaignNameChange', () => {
    it('should update campaignName when input contains prefix', () => {
      const event = {
        target: {
          value: 'Test - NewCampaign'
        }
      } as any;

      component.onCampaignNameChange(event);

      expect(component.newCampaignForm.get('campaignName').value).toBe('NewCampaign');
    });

    it('should update input value when input does not contain prefix', () => {
      const event = {
        target: {
          value: 'InvalidInput'
        }
      } as any;

      component.onCampaignNameChange(event);

      expect(event.target.value).toBe('Test - Campaign');
    });
  });

  describe('ngOnChanges', () => {
    it('should call createForm', () => {
      spyOn(component, 'createForm');

      const changes = {
        someProperty: new SimpleChange(null, 'newValue', true)
      };

      component.ngOnChanges(changes);

      expect(component.createForm).toHaveBeenCalled();
    });

    it('should not call onCreateCampaignClicked when data is present', () => {
      spyOn(component, 'onCreateCampaignClicked');
      component.data = { someData: 'value' };

      const changes = {
        someProperty: new SimpleChange(null, 'newValue', true)
      };

      component.ngOnChanges(changes);

      expect(component.onCreateCampaignClicked).not.toHaveBeenCalled();
    });
  });
  describe('goBack', () => {
    it('should navigate to software list', () => {
      component.goBack();
      expect(component['router'].navigateByUrl).toHaveBeenCalledWith('/screens/campaign-management/software-list');
    });
  });

  describe('validate', () => {
    it('should return true for valid form', () => {
      component.newCampaignForm.setErrors(null);
      expect(component.validate()).toBeTruthy();
    });

    it('should return false for invalid form', () => {
      component.newCampaignForm.setErrors({ 'invalid': true });
      expect(component.validate()).toBeFalsy();
    });
  });

  describe('getVal', () => {
    it('should return form control value', () => {
      component.newCampaignForm.get('campaignName').setValue('Test Campaign');
      expect(component.getVal('campaignName')).toBe('Test Campaign');
    });

    it('should return empty string for non-existent control', () => {
      expect(component.getVal('nonExistentControl')).toBe('');
    });
  });
  describe('showExistingCampaignsPopup', () => {

    it('should call createCampaignUsingDevices directly when no campaigns exist', () => {
      spyOn(component, 'createCampaignUsingDevices');

      component.showExistingCampaignsPopup(null);

      expect(mockDialog.open).not.toHaveBeenCalled();
      expect(component.createCampaignUsingDevices).toHaveBeenCalled();
    });

    it('should handle empty campaignResponseDTOList', () => {
      const mockCampaignList = {
        campaignResponseDTOList: []
      };

      spyOn(component, 'createCampaignUsingDevices');

      component.showExistingCampaignsPopup(mockCampaignList);

      expect(mockDialog.open).not.toHaveBeenCalled();
      expect(component.createCampaignUsingDevices).toHaveBeenCalled();
    });

    it('should handle undefined campaignList', () => {
      spyOn(component, 'createCampaignUsingDevices');

      component.showExistingCampaignsPopup(undefined);

      expect(mockDialog.open).not.toHaveBeenCalled();
      expect(component.createCampaignUsingDevices).toHaveBeenCalled();
    });
  });
  describe('createCampaignUsingDevices', () => {
    let mockDialog: jasmine.SpyObj<MatDialog>;
    let mockCampaignResourceService: jasmine.SpyObj<CampaignRequestResourceService>;
    let mockRouter: jasmine.SpyObj<Router>;
    let mockTranslateService: jasmine.SpyObj<TranslateService>;

    beforeEach(() => {
      mockDialog = jasmine.createSpyObj('MatDialog', ['open']);
      mockCampaignResourceService = jasmine.createSpyObj('CampaignRequestResourceService', ['createCampaignRequestUsingPOST']);
      mockRouter = jasmine.createSpyObj('Router', ['navigateByUrl']);
      mockTranslateService = jasmine.createSpyObj('TranslateService', ['instant']);

      component['dialog'] = mockDialog;
      component['campaignResourceService'] = mockCampaignResourceService;
      component['router'] = mockRouter;
      component['translateService'] = mockTranslateService;
    });

    it('should handle error in campaign creation', fakeAsync(() => {
      const mockPayload = { title: 'Test Campaign' };
      const mockDialogRef = { close: jasmine.createSpy('close') };
      mockDialog.open.and.returnValue(mockDialogRef as any);
      mockCampaignResourceService.createCampaignRequestUsingPOST.and.returnValue(throwError({ status: 403 }));
      mockTranslateService.instant.and.returnValue('Translated Error');

      component.createCampaignUsingDevices(mockPayload);
      tick(600);

      expect(mockDialog.open).toHaveBeenCalledTimes(2);
      expect(mockDialogRef.close).toHaveBeenCalled();
      expect(mockTranslateService.instant).toHaveBeenCalledWith(component.ACCESS_DENIED);
      expect(mockTranslateService.instant).toHaveBeenCalledWith(component.NOT_HAVE_PERMISSION);
    }));
  });
});