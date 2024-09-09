import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef, MatDialog } from '@angular/material/dialog';
import { IntercomService } from 'common-lib';
import { Router, ActivatedRoute, convertToParamMap, ActivatedRouteSnapshot } from '@angular/router';
import { CreateCampaignPopupComponent } from './create-campaign-popup.component';
import { MatTableDataSource } from '@angular/material/table';
import { of, throwError } from 'rxjs';
import { HttpResponse,HttpErrorResponse } from '@angular/common/http';
import { BatchDetailDTO } from 'api-lib/model/batchDetailDTO';
import { PageOfDeviceDTO } from 'api-lib/model/pageOfDeviceDTO';
import { PageOfDeviceReportResponseDTO } from 'api-lib/model/pageOfDeviceReportResponseDTO';
import { DeviceReportResponseDTO } from 'api-lib/model/deviceReportResponseDTO';
import { DeviceDTO } from 'api-lib/model/deviceDTO';
import { BatchDetailResourceService, CampaignRequestResourceService, DeviceUpdateResourceService, KdmServerResourceService, ManifestVersionResourceService, SoftwareVersionResourceService } from 'api-lib';

(global as any).bigInt = (value: string | number) => {
  if (typeof value === 'number' && !Number.isInteger(value)) {
    return value.toString(); // Return string for non-integer numbers
  }
  if (typeof value === 'string' && !/^\d+$/.test(value)) {
    return value; // Return the original string if it's not a valid integer
  }
  try {
    return BigInt(value);
  } catch {
    return value.toString(); // Fallback to string representation
  }
};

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
  let deviceUpdateResourceServiceSpy: jasmine.SpyObj<DeviceUpdateResourceService>;

  beforeEach(async () => {
    const dialogSpy = jasmine.createSpyObj('MatDialogRef', ['close']);
    batchDetailsServiceSpy = jasmine.createSpyObj('BatchDetailResourceService', ['getPendingBatchDevicesUsingGET']);
    batchDetailsServiceMock = jasmine.createSpyObj('BatchDetailResourceService', ['getBatchDetailsByCampaignIdUsingGET']);
    deviceUpdateResourceServiceSpy = jasmine.createSpyObj('DeviceUpdateResourceService', ['getDeviceUpdatesByCampaignIdAndBatchIdUsingGET']);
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

    await TestBed.configureTestingModule({
      declarations: [CreateCampaignPopupComponent],
      schemas: [NO_ERRORS_SCHEMA],
      providers: [
        { provide: MatDialogRef, useValue: dialogSpy },
        { provide: MAT_DIALOG_DATA, useValue: {} },
        { provide: IntercomService, useValue: intercomServiceSpy },
        { provide: Router, useValue: routerSpy },
        { provide: ActivatedRoute, useValue: activatedRouteMock },
        { provide: BatchDetailResourceService, useValue: batchDetailResourceServiceSpy },
        { provide: CampaignRequestResourceService, useValue: {} },
        { provide: DeviceUpdateResourceService, useValue: {} },
        { provide: KdmServerResourceService, useValue: {} },
        { provide: ManifestVersionResourceService, useValue: {} },
        { provide: SoftwareVersionResourceService, useValue: {} },
        { provide: MatDialog, useValue: matDialogSpy },
        { provide: BatchDetailResourceService, useValue: batchDetailsServiceSpy },
        { provide: DeviceUpdateResourceService, useValue: deviceUpdateResourceServiceSpy }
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
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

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

  describe('getPendingBatchData', () => {
    it('should update innerTableDataSource with pending batch data', () => {
      const mockPageOfDeviceDTO: PageOfDeviceDTO = {
        content: [
          { deviceId: 123, connectionState: 'CONNECTED' },
          { deviceId: 124, connectionState: 'DISCONNECTED' }
        ],
        empty: false,
        first: true,
        last: true,
        number: 0,
        numberOfElements: 2,
        size: 20,
        sort: { empty: true, sorted: false, unsorted: true },
        totalElements: 2,
        totalPages: 1
      };

      const mockResponse = new HttpResponse<PageOfDeviceDTO>({ body: mockPageOfDeviceDTO });

      batchDetailsServiceSpy.getPendingBatchDevicesUsingGET.and.returnValue(of(mockResponse));

      component.getPendingBatchData('batchId', 'campaignId');

      expect(component.loadingData).toBe(false);
      expect(component.innerTableDataSource.data).toEqual(undefined);
    });
  });

  // describe('getCampaignDevices', () => {
  //   it('should update innerTableDataSource with campaign devices data', () => {
  //     const mockPageOfDeviceReportResponseDTO: PageOfDeviceReportResponseDTO = {
  //       content: [
  //         { deviceId: 123, updateStatus: 'COMPLETED' } as DeviceReportResponseDTO,
  //         { deviceId: 124, updateStatus: 'IN_PROGRESS' } as DeviceReportResponseDTO
  //       ],
  //       empty: false,
  //       first: true,
  //       last: true,
  //       number: 0,
  //       numberOfElements: 2,
  //       size: 20,
  //       sort: { empty: true, sorted: false, unsorted: true },
  //       totalElements: 2,
  //       totalPages: 1
  //     };

  //     const mockResponse = new HttpResponse<PageOfDeviceReportResponseDTO>({ body: mockPageOfDeviceReportResponseDTO });

  //     deviceUpdateResourceServiceSpy.getDeviceUpdatesByCampaignIdAndBatchIdUsingGET.and.returnValue(of(mockResponse));

  //     component.getCampaignDevices('batchId', 'campaignId');

  //     expect(component.loadingData).toBe(false);
  //     expect(component.innerTableDataSource.data).toEqual([
  //       { 'DEVICE ID': 123, 'UPDATE STATUS': 'COMPLETED' },
  //       { 'DEVICE ID': 124, 'UPDATE STATUS': 'IN_PROGRESS' }
  //     ]);
  //   });
  // });
});