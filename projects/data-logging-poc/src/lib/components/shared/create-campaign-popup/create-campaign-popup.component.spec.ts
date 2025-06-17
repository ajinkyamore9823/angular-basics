import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef, MatDialog } from '@angular/material/dialog';
import { IntercomService, PopupComponent, TOASTER_TYPES } from 'common-lib';
import { Router, ActivatedRoute, convertToParamMap, ActivatedRouteSnapshot } from '@angular/router';
import { CreateCampaignPopupComponent } from './create-campaign-popup.component';
import { MatTableDataSource } from '@angular/material/table';
import { of, throwError } from 'rxjs';
import { HttpResponse,HttpErrorResponse, HttpClient, HttpClientModule } from '@angular/common/http';
import { BatchDetailDTO } from 'api-lib-poc/model/batchDetailDTO';
import { PageOfDeviceDTO } from 'api-lib-poc/model/pageOfDeviceDTO';
import { PageOfDeviceReportResponseDTO } from 'api-lib-poc/model/pageOfDeviceReportResponseDTO';
import { DeviceReportResponseDTO } from 'projects/api-lib-poc/src/model/deviceReportResponseDTO';
import { DeviceDTO } from 'api-lib-poc/model/deviceDTO';
import { BatchDetailResourceService, CampaignRequestResourceService, DeviceUpdateResourceService, KdmServerResourceService, ManifestVersionResourceService, SoftwareVersionResourceService } from 'api-lib-poc';

// (global as any).bigInt = (value: string | number) => {
//   if (typeof value === 'number' && !Number.isInteger(value)) {
//     return value.toString(); // Return string for non-integer numbers
//   }
//   if (typeof value === 'string' && !/^\d+$/.test(value)) {
//     return value; // Return the original string if it's not a valid integer
//   }
//   try {
//     return BigInt(value);
//   } catch {
//     return value.toString(); // Fallback to string representation
//   }
// };

describe('CreateCampaignPopupComponent', () => {
  let component: CreateCampaignPopupComponent;
  let fixture: ComponentFixture<CreateCampaignPopupComponent>;
  let dialogRefSpy: jasmine.SpyObj<MatDialogRef<CreateCampaignPopupComponent>>;
  let intercomServiceSpy: jasmine.SpyObj<IntercomService>;
  let routerSpy: jasmine.SpyObj<Router>;
  let activatedRouteMock: Partial<ActivatedRoute>;
  let batchDetailResourceServiceSpy: jasmine.SpyObj<BatchDetailResourceService>;
  let matDialogSpy: jasmine.SpyObj<MatDialog>;
  let batchDetailsServiceSpy: jasmine.SpyObj<BatchDetailResourceService>;
  let batchDetailsServiceMock: jasmine.SpyObj<BatchDetailResourceService>;
  let callback: jasmine.Spy;
  const mockBatchDevices = {
    content:[{fileUrl:'abc/xyz',deviceId:1},{fileUrl:'abc2/xyz',deviceId:2}]
  };
  const mockUpdatedDevices = {
    content:[{fileUrl:'abc/xyz',deviceId:1,updateStatus:'Updated'},{fileUrl:'abc2/xyz',deviceId:2,updateStatus:'Updated'}]
  };

  beforeEach(async () => {
    const dialogSpy = jasmine.createSpyObj('MatDialogRef', ['close','open']);
    batchDetailsServiceSpy = jasmine.createSpyObj('BatchDetailResourceService', ['getPendingBatchDevicesUsingGET']);
    batchDetailsServiceMock = jasmine.createSpyObj('BatchDetailResourceService', ['getBatchDetailsByCampaignIdUsingGET']);
    intercomServiceSpy = jasmine.createSpyObj('IntercomService', ['setSelectedModule', 'getPersist']);
    routerSpy = jasmine.createSpyObj('Router', ['navigateByUrl']);
    batchDetailResourceServiceSpy = jasmine.createSpyObj('BatchDetailResourceService', ['getBatchDetailsByCampaignIdUsingGET']);
    matDialogSpy = jasmine.createSpyObj('MatDialog', ['open']);
    

    
    const activatedRouteSnapshotMock: Partial<ActivatedRouteSnapshot> = {
      paramMap: convertToParamMap({ id: 'testId' }),
      queryParamMap: convertToParamMap({}),
      params: {},
      queryParams: {},
      fragment: null,
      data: {},
      outlet: 'primary',
      component: null,
      routeConfig: null,
      root: {} as ActivatedRouteSnapshot,
      parent: null,
      firstChild: null,
      children: [],
      pathFromRoot: [],
      url: []
    };

    activatedRouteMock = {
      snapshot: activatedRouteSnapshotMock as ActivatedRouteSnapshot
    };

    const matDialogStub = () => ({
      open: (popupComponent, object) => ({
        close: () => ({}),
        afterClosed: () => ({ subscribe: f => f({data :'success'}) })
      })
    });

    const batchDetailsServiceStub = ()=>({
      getPendingBatchDevicesUsingGET:(batchDetailIdNum, campaignIdNum)=>({
        subscribe: f => f(mockBatchDevices) 
      })
    });

    const deviceUpdateResourceServiceStub = ()=>({
      getDeviceUpdatesByCampaignIdAndBatchIdUsingGET:(batchDetailIdNum, campaignIdNum)=>({
        subscribe: f => f(mockUpdatedDevices) 
      })
    });

    await TestBed.configureTestingModule({
      declarations: [CreateCampaignPopupComponent],
      schemas: [NO_ERRORS_SCHEMA],
      imports:[HttpClientModule],
      providers: [
        { provide: MatDialogRef, useValue: dialogSpy },
        { provide: MAT_DIALOG_DATA, useValue: {} },
        { provide: IntercomService, useValue: intercomServiceSpy },
        { provide: Router, useValue: routerSpy },
        { provide: ActivatedRoute, useValue: activatedRouteMock },
        { provide: BatchDetailResourceService, useValue: batchDetailResourceServiceSpy },
        { provide: CampaignRequestResourceService, useValue: {} },
        { provide: ManifestVersionResourceService, useValue: {} },
        { provide: SoftwareVersionResourceService, useValue: {} },
        { provide: MatDialog, useFactory: matDialogStub },
        { provide: BatchDetailResourceService, useFactory: batchDetailsServiceStub },
        { provide: DeviceUpdateResourceService, useFactory: deviceUpdateResourceServiceStub },
        HttpClient
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(CreateCampaignPopupComponent);
    component = fixture.componentInstance;
    dialogRefSpy = TestBed.inject(MatDialogRef) as jasmine.SpyObj<MatDialogRef<CreateCampaignPopupComponent>>;
    
    // Initialize necessary properties
    component.outerTableDataSource = new MatTableDataSource();
    component.innerTableDataSource = new MatTableDataSource();
    component.campaignIds = ['1', '2'];
    component.batchDetailIds = ['batch1', 'batch2'];
    component.data = {
      campaignIds: [1, 2, 3],
      campaignList: {
        campaignResponseDTOList: [
          { campaignId: 'campaign1' },
          { campaignId: 'campaign2' }
        ]
      }
    };
    (window as any).bigInt = (value: any) => ({ value: value.toString() });
    callback = jasmine.createSpy('callback');
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('getCampaignDevices method call',()=>{
    component.getCampaignDevices(1,'1');
  });

  it('getPendingBatchData method call',()=>{
    component.getPendingBatchData(1,'1');
  })

  // it('should open the dialog with the correct data', () => {
  //   const dialog:MatDialog = fixture.debugElement.injector.get(MatDialog);
  //   spyOn(dialog,'open').and.callThrough();
  //   component.openConfirmationDialog('Test Title', 'Test Message', callback);
  //   expect(dialog.open).toHaveBeenCalledWith(PopupComponent, {
  //     data: {
  //       title: 'Test Title',
  //       description: 'Test Message',
  //       showLoading: false,
  //       showCompleted: false,
  //       showConfirm: true,
  //       type: TOASTER_TYPES.CONFIRMATION
  //     },
  //     disableClose: false
  //   });
  // });

  it('clearSearchText method call',()=>{
    component.clearSearchText();
  })

  it('IslatestView method call',()=>{
    component.IslatestView('');
  })

  describe('ngOnInit', () => {
    it('should initialize component correctly', () => {
      component.data = { campaignIds: [1, 2, 3] };
      intercomServiceSpy.getPersist.and.returnValue({ name: 'Test Customer' });

      spyOn(console, 'log');

      component.ngOnInit();

      expect(console.log).toHaveBeenCalledWith("campaignIdss", [1, 2, 3]);
      expect(intercomServiceSpy.setSelectedModule).toHaveBeenCalledWith("software-mgmt");
      expect(console.log).toHaveBeenCalledWith("id test", 'testId');
      expect(intercomServiceSpy.getPersist).toHaveBeenCalledWith('selectedCustomer');
      expect(component.selectedCustomer).toEqual({ name: 'Test Customer' });
    });
  });

  describe('onNewCampaignClicked', () => {
    it('should navigate to new campaign page', () => {
      component.onNewCampaignClicked();
      expect(routerSpy.navigateByUrl).toHaveBeenCalledWith("/screens/campaign-management/software-new-campaign");
    });
  });

  describe('ngAfterViewInit', () => {
    it('should log campaign data source', () => {
      component.outerTableDataSource.data = [{ id: 1 }, { id: 2 }];
      spyOn(console, 'log');
      component.ngAfterViewInit();
      expect(console.log).toHaveBeenCalledWith('Campaign Data Source:', [{ id: 1 }, { id: 2 }]);
    });
  });

  describe('toggleSecondChildTable', () => {
    beforeEach(() => {
      component.outerTableDataSource.data = [
        { NAME: 'Item 1', isExpanded: false },
        { NAME: 'Item 2', isExpanded: false }
      ];
      component.campaignIds = ['1', '2'];
      component.batchDetailIds = ['batch1', 'batch2'];
      spyOn(component, 'BatchRowClickedd');
    });

    it('should expand the clicked element', () => {
      const element = { NAME: 'Item 1', isExpanded: false };
      component.toggleSecondChildTable(element);
      expect(element.isExpanded).toBe(true);
      expect(component.currentExpandedElement).toBe(element);
    });

    it('should collapse the clicked element if already expanded', () => {
      const element = { NAME: 'Item 1', isExpanded: true };
      component.toggleSecondChildTable(element);
      expect(element.isExpanded).toBe(false);
      expect(component.currentExpandedElement).toBeNull();
    });

    it('should update isExpanded for all elements in outerTableDataSource', () => {
      const element = { NAME: 'Item 1', isExpanded: false };
      component.toggleSecondChildTable(element);
      expect(component.outerTableDataSource.data[0].isExpanded).toBe(true);
      expect(component.outerTableDataSource.data[1].isExpanded).toBe(false);
    });
  });
  describe('onConfirm', () => {
    it('should close the dialog with "success"', () => {
      component.onConfirm();
      expect(dialogRefSpy.close).toHaveBeenCalledWith('success');
    });
  });

  describe('clearSearchText', () => {
    it('should exist', () => {
      expect(component.clearSearchText).toBeDefined();
    });
  });

  describe('onCancel', () => {
    it('should close the dialog', () => {
      component.onCancel();
      expect(dialogRefSpy.close).toHaveBeenCalled();
    });
  });

  describe('onCampaignClick', () => {
    it('should log and call getSecondChildData when campaign ID is found', () => {
      spyOn(console, 'log');
      spyOn(component, 'getSecondChildData');
      component.onCampaignClick(0);
      expect(console.log).toHaveBeenCalledWith('Clicked index:', 0);
      expect(console.log).toHaveBeenCalledWith('CampaignIds:', [1, 2, 3]);
      expect(console.log).toHaveBeenCalledWith('Clicked campaign ID:', 'campaign1');
      expect(component.getSecondChildData).toHaveBeenCalledWith('campaign1');
    });

    it('should log error when campaign ID is not found', () => {
      spyOn(console, 'error');
      component.onCampaignClick(5);
      expect(console.error).toHaveBeenCalledWith('Unable to retrieve campaign ID for the clicked index:', 5);
    });

    it('should log error when campaignList is undefined', () => {
      spyOn(console, 'error');
      component.data.campaignList = undefined;
      component.onCampaignClick(0);
      expect(console.error).toHaveBeenCalledWith('Campaign list or campaignResponseDTOList is undefined.');
    });
  });

  describe('IslatestView', () => {
    it('should exist', () => {
      expect(component.IslatestView).toBeDefined();
    });
  });

  describe('BatchRowClickedd', () => {
    it('should call getPendingBatchData for pending status', () => {
      spyOn(component, 'getPendingBatchData');
      const event = { element: { 'BATCH STATUS': 'pending' }, index: 0, campaignIds: [], batchDetailIds: [] };
      component.BatchRowClickedd(event);
      expect(component.getPendingBatchData).toHaveBeenCalledWith('batch1', '1');
    });

    it('should call getCampaignDevices for non-pending status', () => {
      spyOn(component, 'getCampaignDevices');
      const event = { element: { 'BATCH STATUS': 'completed' }, index: 0, campaignIds: [], batchDetailIds: [] };
      component.BatchRowClickedd(event);
      expect(component.getCampaignDevices).toHaveBeenCalledWith('batch1', '1');
    });
  });

  describe('getSecondChildData', () => {
    beforeEach(() => {
      component.outerTableDataSource = new MatTableDataSource();
      component.campaignIds = [];
      component.batchDetailIds = [];
    });

    it('should fetch and process batch details', () => {
      const mockBatchDetails: BatchDetailDTO[] = [
        {
          batchDetailId: 1,
          batchName: 'Batch 1',
          batchNo: 1,
          campaignId: 1,
          deviceCount: 10,
          status: 'ACTIVE',
          createdOn: new Date(),
          updatedOn: new Date()
        },
        {
          batchDetailId: 2,
          batchName: 'Batch 2',
          batchNo: 2,
          campaignId: 2,
          deviceCount: 20,
          status: 'INACTIVE',
          createdOn: new Date(),
          updatedOn: new Date()
        }
      ];
      
      component['batchDetailsService'] = {
        getBatchDetailsByCampaignIdUsingGET: jasmine.createSpy().and.returnValue(of(mockBatchDetails))
      } as any;

      spyOn(console, 'log');

      component.getSecondChildData('123');

      expect(component.loadingDataa).toBe(false);
      expect(component['batchDetailsService'].getBatchDetailsByCampaignIdUsingGET).toHaveBeenCalledWith(jasmine.any(String), 'DO_NOT_BIND_QUEUE@KPIT.COM');
      expect(component.campaignIds).toEqual([1, 2]);
      expect(component.batchDetailIds).toEqual([undefined, undefined]);
      expect(component.outerTableDataSource.data).toEqual([
        { 'NAME': 'Batch 1', 'BATCH NUMBER': 1, 'DEVICE COUNT': 10, 'BATCH STATUS': 'ACTIVE' },
        { 'NAME': 'Batch 2', 'BATCH NUMBER': 2, 'DEVICE COUNT': 20, 'BATCH STATUS': 'INACTIVE' }
      ]);
      expect(console.log).toHaveBeenCalledTimes(8);
    });

    it('should handle empty response', () => {
      const emptyBatchDetails: BatchDetailDTO[] = [];
      
      component['batchDetailsService'] = {
        getBatchDetailsByCampaignIdUsingGET: jasmine.createSpy().and.returnValue(of(emptyBatchDetails))
      } as any;

      spyOn(console, 'log');

      component.getSecondChildData('123');

      expect(component.loadingDataa).toBe(false);
      expect(component['batchDetailsService'].getBatchDetailsByCampaignIdUsingGET).toHaveBeenCalledWith(jasmine.any(String), 'DO_NOT_BIND_QUEUE@KPIT.COM');
      expect(component.campaignIds).toEqual([]);
      expect(component.batchDetailIds).toEqual([]);
      expect(component.outerTableDataSource.data).toEqual([]);
      // expect(console.log).toHaveBeenCalledTimes(7);
    });
  });
  
});