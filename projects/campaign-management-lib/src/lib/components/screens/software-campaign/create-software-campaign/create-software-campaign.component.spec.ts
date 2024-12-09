import { ComponentFixture, TestBed, fakeAsync, tick} from '@angular/core/testing';
import { CreateSoftwareCampaignComponent } from './create-software-campaign.component';
import { FormBuilder, ReactiveFormsModule, ValidatorFn, Validators } from '@angular/forms';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import { Router, ActivatedRoute } from '@angular/router';
import { IntercomService, ErrorHandlingService } from 'common-lib';
import { CampaignDataResourceService, CampaignRequestResourceService } from 'api-lib';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { of, throwError } from 'rxjs';
import { TOASTER_TYPES } from 'common-lib';
import { PopupComponent } from 'common-lib';
import { FormControl, FormGroup } from '@angular/forms';
import { CreateCampaignPopupComponent } from '../../../shared/create-campaign-popup/create-campaign-popup.component';
import { SimpleChange } from '@angular/core';
import { HttpResponse, HttpErrorResponse } from '@angular/common/http';
import { CampApplyRespDTO } from 'api-lib';
import { NO_ERRORS_SCHEMA } from '@angular/core';

describe('CreateSoftwareCampaignComponent', () => {
  let component: CreateSoftwareCampaignComponent;
  let fixture: ComponentFixture<CreateSoftwareCampaignComponent>;
  let formBuilder: FormBuilder;
  let mockRouter: jasmine.SpyObj<Router>;
  let mockTranslateService: jasmine.SpyObj<TranslateService>;
  let mockDialog: jasmine.SpyObj<MatDialog>;
  let mockMatDialog: jasmine.SpyObj<MatDialog>;
  let mockCampaignResourceService: jasmine.SpyObj<CampaignRequestResourceService>;
  const mockCampaignSummary = {
    campaignResponseDTOList: [{title:'Mock Campaign',priority:1,deviceCount:1,campaignId:1,targetType:'type1'}]
  }

  beforeEach(async () => {
    // mockMatDialog = jasmine.createSpyObj('MatDialog', ['open']);
    // mockDialog = jasmine.createSpyObj('MatDialog', ['open']);
    mockRouter = jasmine.createSpyObj('Router', ['navigateByUrl']);
    mockTranslateService = jasmine.createSpyObj('TranslateService', ['instant']);

    // const mockMatDialog = jasmine.createSpyObj('MatDialog', ['open']);
    const mockMatDialogRef = jasmine.createSpyObj('MatDialogRef', ['close','afterClosed']);
    // const mockRouter = jasmine.createSpyObj('Router', ['navigateByUrl']);
    const mockActivatedRoute = {};
    const mockIntercomService = jasmine.createSpyObj('IntercomService', ['getPersist', 'showToaster']);
    const mockErrorHandlingService = jasmine.createSpyObj('ErrorHandlingService', ['getErrorMsgsForFields']);

    const campaignDataResourceServiceStub = ()=>({
      checkCampaignSummaryByDeviceTypeUsingPOST:(campaignSummaryReqDTO)=>({subscribe: (callback) => callback(mockCampaignSummary)})
    });

    const campaignRequestResourceServiceStub = ()=>({
      createCampaignRequestUsingPOST:(payload)=>({subscribe: (callback) => callback({})}),
      createCampaignRequestGroupUsingPOST:(id, payload)=>({subscribe: (callback) => callback({})}),
    });
    // const mockTranslateService = jasmine.createSpyObj('TranslateService', ['instant']);
    mockTranslateService.instant.and.callFake((key) => key);

    const matDialogStub = () => ({
      open: (popupComponent, object) => ({
        close: () => ({}),
        afterClosed: () => ({ subscribe: f => f({data :'success'}) })
      })
    });

    await TestBed.configureTestingModule({
      declarations: [ CreateSoftwareCampaignComponent ],
      imports: [ 
        ReactiveFormsModule,
        TranslateModule.forRoot()
      ],
      providers: [
        FormBuilder,
        { provide: MatDialog, useFactory: matDialogStub },
        // { provide: MatDialog, useValue: mockMatDialog },
        { provide: MatDialogRef, useValue: mockMatDialogRef },
        { provide: Router, useValue: mockRouter },
        // { provide: MatDialog, useValue: mockMatDialog },
        { provide: ActivatedRoute, useValue: mockActivatedRoute },
        { provide: IntercomService, useValue: mockIntercomService },
        { provide: ErrorHandlingService, useValue: mockErrorHandlingService },
        { provide: CampaignDataResourceService, useFactory: campaignDataResourceServiceStub },
        { provide: CampaignRequestResourceService, useFactory: campaignRequestResourceServiceStub },
        { provide: TranslateService, useValue: mockTranslateService }
      ],
      schemas: [NO_ERRORS_SCHEMA]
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

  it('fetchExistingCampaigns method error handling',()=>{
    const campaignDataResourceService:CampaignDataResourceService = fixture.debugElement.injector.get(CampaignDataResourceService);
    spyOn(campaignDataResourceService,'checkCampaignSummaryByDeviceTypeUsingPOST').and.returnValue(throwError('Error'));
    component.fetchExistingCampaigns();
  })

  it('createCampaignUsingDevices method call-1',fakeAsync(()=>{
    component.createCampaignPayload.contentType = "CONFIG";
    component.createCampaignUsingDevices({})
    tick(600);
  }));

  it('createCampaignUsingDevices method call-2',fakeAsync(()=>{
    component.createCampaignPayload.contentType = "SOFTWARE"
    component.createCampaignUsingDevices({})
    tick(600);
  }));

  it('onOrchestrationTypeChange method call',()=>{
    const event2 = new Event('input', {
      bubbles: true,
      cancelable: false
    });
    const mockEvent = Object.assign({}, event2, { target: { value: 'manual' } });
    // event2.target = { value: 'manual' } as never;
    component.newCampaignForm.get('selectedOrchestrationType').setValue('batch');
    component.onOrchestrationTypeChange(mockEvent);
  })

  it('ngOnInit method call',()=>{
    component.data={};
    component.formFieldsTouched=true;
    component.ngOnInit();
  })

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
      expect(component['router'].navigateByUrl).toHaveBeenCalledWith('/screens/remote-software-management/software-list');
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
      const dialog:MatDialog = fixture.debugElement.injector.get(MatDialog);
      spyOn(dialog,'open').and.callThrough();

      spyOn(component, 'createCampaignUsingDevices');

      component.showExistingCampaignsPopup(null);

      expect(dialog.open).not.toHaveBeenCalled();
      expect(component.createCampaignUsingDevices).toHaveBeenCalled();
    });

    it('should handle empty campaignResponseDTOList', () => {
      const mockCampaignList = {
        campaignResponseDTOList: []
      };

      const dialog:MatDialog = fixture.debugElement.injector.get(MatDialog);
      spyOn(dialog,'open').and.callThrough();

      spyOn(component, 'createCampaignUsingDevices');

      component.showExistingCampaignsPopup(mockCampaignList);

      expect(dialog.open).not.toHaveBeenCalled();
      expect(component.createCampaignUsingDevices).toHaveBeenCalled();
    });

    it('should handle undefined campaignList', () => {
      const dialog:MatDialog = fixture.debugElement.injector.get(MatDialog);
      spyOn(dialog,'open').and.callThrough();
      spyOn(component, 'createCampaignUsingDevices');

      component.showExistingCampaignsPopup(undefined);

      expect(dialog.open).not.toHaveBeenCalled();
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
  
  describe('showExistingCampaignsPopup', () => {
    it('should open confirmation dialog when campaigns exist', () => {
      const mockCampaignList = {
        campaignResponseDTOList: [
          { title: 'Campaign 1', priority: 'HIGH', deviceCount: 10, targetType: 'Device Type 1', campaignId: 'id1' },
          { title: 'Campaign 2', priority: 'LOW', deviceCount: 20, targetType: 'Device Type 1', campaignId: 'id2' }
        ]
      };
  
      spyOn(component, 'openConfirmationDialog');
  
      component.showExistingCampaignsPopup(mockCampaignList);
  
      expect(component.campaignsList).toEqual([
        { title: 'Campaign 1', index: 0, priority: 'HIGH', deviceCount: 10 },
        { title: 'Campaign 2', index: 1, priority: 'LOW', deviceCount: 20 }
      ]);
  
      expect(component.campaignIds).toEqual(['id1', 'id2']);
  
      expect(component.openConfirmationDialog).toHaveBeenCalledWith(
        'Existing Campaigns Found',
        'Existing campaigns found for the selected device type: Device Type 1 \n\n',
        mockCampaignList,
        component.campaignsList,
        'Do you still want to create a new campaign?'
      );
    });
  
    it('should create campaign using devices when no campaigns exist', () => {
      spyOn(component, 'createCampaignUsingDevices');
  
      component.showExistingCampaignsPopup(null);
  
      expect(component.createCampaignUsingDevices).toHaveBeenCalledWith(component.createCampaignPayload);
    });
  });
  
  describe('goBack', () => {
    it('should navigate to software list', () => {
      component.goBack();
      expect(mockRouter.navigateByUrl).toHaveBeenCalledWith('/screens/remote-software-management/software-list');
    });
  });
  describe('onCreateCampaignClicked', () => {
    beforeEach(() => {
      component.selectedDeviceIds = [
        { deviceId: 'device1', connectionState: 'connected', deviceType: 'type1', deviceTypeId: 'typeId1' },
        { deviceId: 'device2', connectionState: 'disconnected', deviceType: 'type1', deviceTypeId: 'typeId1' }
      ];
      component.data = { 
        activationTime: new Date(),
        packageVersionId: 'package1',
        version: '1.0'
      };
      component.selectedCustomer = { customerId: 'customer1' };
      component.newCampaignForm = new FormGroup({
        campaignNamePrefix: new FormControl('Prefix'),
        campaignName: new FormControl('Name'),
        campaignDescription: new FormControl('Description'),
        numberOfRetries: new FormControl(3),
        selectedOrchestrationType: new FormControl(true),
        deviceCount: new FormControl(10),
        batchExecutionPercentage: new FormControl(50)
      });
      component.selectedPriority = 'HIGH';
      spyOn(component, 'validate').and.returnValue(true);
      spyOn(component, 'fetchExistingCampaigns');
    });

    it('onCreateCampaignClicked if part',()=>{
      component.selectedOrchestrationType = true;
      component.onCreateCampaignClicked();
    })
  
    it('should set up createCampaignPayload correctly', () => {
      component.onCreateCampaignClicked();
  
      expect(component.createCampaignPayload).toEqual({
        activationTime: component.data.activationTime,
        assetSelectionStrategy: 'NO_SELECTION',
        batchCount: 1,
        batchExecutionThreshold: 100,
        campaignPriority: 'HIGH',
        contentType: "SOFTWARE",
        customerId: 'customer1',
        description: 'Description',
        deviceDTOList: [
          { connectionState: 'connected', deviceId: 'device1' },
          { connectionState: 'disconnected', deviceId: 'device2' }
        ],
        deviceGroupId: null,
        filterCriteria: `{"device_id":{"$in":["device1","device2"]}}`,
        orchestrationStrategy: 'NO_SELECTION',
        orchestrationType: 'AUTOMATIC',
        otaCampaignType: "devices",
        packageId: ['package1'],
        retryCount: 3,
        targetType: 'type1',
        targetTypeId: 'typeId1',
        title: 'Prefix - Name',
        version: '1.0'
      });
  
      expect(component.fetchExistingCampaigns).toHaveBeenCalled();
    });
  });
  describe('createCampaignUsingGroup', () => {
    let mockCampaignResourceService: jasmine.SpyObj<CampaignRequestResourceService>;
    let mockDialog: jasmine.SpyObj<MatDialog>;
    let mockRouter: jasmine.SpyObj<Router>;
    let mockTranslateService: jasmine.SpyObj<TranslateService>;
  
    beforeEach(() => {
      mockCampaignResourceService = jasmine.createSpyObj('CampaignRequestResourceService', ['createCampaignRequestGroupUsingPOST']);
      mockDialog = jasmine.createSpyObj('MatDialog', ['open']);
      mockRouter = jasmine.createSpyObj('Router', ['navigateByUrl']);
      mockTranslateService = jasmine.createSpyObj('TranslateService', ['instant']);
  
      component['campaignResourceService'] = mockCampaignResourceService;
      component['dialog'] = mockDialog;
      component['router'] = mockRouter;
      component['translateService'] = mockTranslateService;
  
      // Set up spy for localStorage
      spyOn(localStorage, 'removeItem');
    });
  
    it('should handle successful campaign creation for CONFIG content type', fakeAsync(() => {
      const mockId = 'testId';
      const mockPayload = { contentType: 'CONFIG' };
      const mockResponse: CampApplyRespDTO = { 
        campaignId: 123,
        // status: CampApplyRespDTO.StatusEnum.Success,
        title: 'Test Campaign',
        // campaignType: CampApplyRespDTO.CampaignTypeEnum.CONFIG,
        active: true,
        createdBy: 'testUser',
        createdOn: new Date(),
        startOn: new Date(),
        targetType: 'CONFIG'
      };
  
      mockCampaignResourceService.createCampaignRequestGroupUsingPOST.and.returnValue(
        of(new HttpResponse<CampApplyRespDTO>({ body: mockResponse }))
      );
      mockDialog.open.and.returnValue({ close: jasmine.createSpy('close') } as any);
  
      component.createCampaignPayload = mockPayload;
      component.createCampaignUsingGroup(mockId, mockPayload);
  
      tick(600);
  
      expect(localStorage.removeItem).toHaveBeenCalledWith('selectedPackageVersionId');
      expect(mockRouter.navigateByUrl).toHaveBeenCalledWith('screens/remote-software-management/list');
    }));
  
    it('should handle successful campaign creation for SOFTWARE content type', fakeAsync(() => {
      const mockId = 'testId';
      const mockPayload = { contentType: 'SOFTWARE' };
      const mockResponse: CampApplyRespDTO = { 
        campaignId: 456,
        // status: CampApplyRespDTO.StatusEnum.Success,
        title: 'Test Software Campaign',
        // campaignType: CampApplyRespDTO.CampaignTypeEnum.Software,
        active: true,
        createdBy: 'testUser',
        createdOn: new Date(),
        startOn: new Date(),
        targetType: 'SOFTWARE'
      };
  
      mockCampaignResourceService.createCampaignRequestGroupUsingPOST.and.returnValue(
        of(new HttpResponse<CampApplyRespDTO>({ body: mockResponse }))
      );
      mockDialog.open.and.returnValue({ close: jasmine.createSpy('close') } as any);
  
      component.createCampaignPayload = mockPayload;
      component.createCampaignUsingGroup(mockId, mockPayload);
  
      tick(600);
  
      expect(localStorage.removeItem).toHaveBeenCalledWith('selectedPackageVersionId');
      expect(mockRouter.navigateByUrl).toHaveBeenCalledWith('screens/remote-software-management/software-list');
    }));
  
    it('should handle error when creating campaign', fakeAsync(() => {
      const mockId = 'testId';
      const mockPayload = { contentType: 'SOFTWARE' };
      const mockError = new HttpErrorResponse({ error: 'Test error', status: 403 });
  
      mockCampaignResourceService.createCampaignRequestGroupUsingPOST.and.returnValue(throwError(mockError));
      mockTranslateService.instant.and.returnValue('Translated Error');
  
      component.createCampaignUsingGroup(mockId, mockPayload);
  
      tick();
  
      expect(mockTranslateService.instant).toHaveBeenCalledWith(component.ACCESS_DENIED);
      expect(mockTranslateService.instant).toHaveBeenCalledWith(component.NOT_HAVE_PERMISSION);
      expect(mockDialog.open).toHaveBeenCalledWith(PopupComponent, {
        data: {
          title: 'Translated Error',
          description: 'Translated Error',
          type: TOASTER_TYPES.ERROR
        }
      });
    }));
  });
  describe('confirmCreateCampaign', () => {
    let mockDialog: jasmine.SpyObj<MatDialog>;
    let validateSpy: jasmine.Spy;
  
    beforeEach(() => {
      mockDialog = jasmine.createSpyObj('MatDialog', ['open']);
      component['dialog'] = mockDialog;
      validateSpy = spyOn(component, 'validate');
      spyOn(component, 'onCreateCampaignClicked');
    });
  
    it('should open dialog and call onCreateCampaignClicked if validated', () => {
      validateSpy.and.returnValue(true);
      mockDialog.open.and.returnValue({
        afterClosed: () => of({ data: 'success' })
      } as any);
  
      component.confirmCreateCampaign();
  
      expect(mockDialog.open).toHaveBeenCalledWith(PopupComponent, {
        data: {
          title: "SOFTWARE_MANAGEMENT.SOFTWARE_CAMPAIGN_MANAGEMENT.NEW_CAMPAIGN.CONFIRM_CAMPAIGN_CREATION",
          description: 'SOFTWARE_MANAGEMENT.SOFTWARE_CAMPAIGN_MANAGEMENT.NEW_CAMPAIGN.CONFIRM_CAMPAIGN_CREATION_DESC',
          fileName: '',
          showLoading: false,
          showCompleted: false,
          showConfirm: true,
          type: TOASTER_TYPES.SUCCESS
        },
        disableClose: false
      });
      expect(component.onCreateCampaignClicked).toHaveBeenCalled();
    });
  
    it('should not open dialog if validation fails', () => {
      validateSpy.and.returnValue(false);
      component.confirmCreateCampaign();
  
      expect(mockDialog.open).not.toHaveBeenCalled();
      expect(component.onCreateCampaignClicked).not.toHaveBeenCalled();
    });
  
    it('should not call onCreateCampaignClicked if dialog is not confirmed', () => {
      validateSpy.and.returnValue(true);
      mockDialog.open.and.returnValue({
        afterClosed: () => of({ data: 'cancel' })
      } as any);
  
      component.confirmCreateCampaign();
  
      expect(mockDialog.open).toHaveBeenCalled();
      expect(component.onCreateCampaignClicked).not.toHaveBeenCalled();
    });
  });
  describe('onCancleClicked and onCancel', () => {
    it('should navigate to software-new-campaign page', () => {
      component.onCancleClicked();
      expect(mockRouter.navigateByUrl).toHaveBeenCalledWith('/screens/remote-software-management/software-new-campaign');
    });
  });
  
});