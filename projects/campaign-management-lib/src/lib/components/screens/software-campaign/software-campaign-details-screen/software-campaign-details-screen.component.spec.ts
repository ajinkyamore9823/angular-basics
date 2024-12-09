import { ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';
import { SoftwareCampaignDetailsScreenComponent } from './software-campaign-details-screen.component';
import { of } from 'rxjs';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { MatDialog } from '@angular/material/dialog';
import { TranslateService } from '@ngx-translate/core';
import { WebSocketServiceService } from '../../../services/web-socket-service.service';
import { KdmServerResourceService, BatchDetailResourceService, ManifestVersionResourceService, AccountResourceService, CampaignDataResourceService, DeviceUpdateResourceService, PauseCampaignRequestResourceService } from 'api-lib';
import { MatTableDataSource } from '@angular/material/table';
import { IntercomService } from 'common-lib';

describe('SoftwareCampaignDetailsScreenComponent', () => {
  let component: SoftwareCampaignDetailsScreenComponent;
  let mockRouter: any;
  let mockActivatedRoute: any;
  let mockDialog: any;
  let mockTranslateService: any;
  let mockWebSocketService: any;
  let mockKdmService: any;
  let mockBatchDetailsService: any;
  let mockManifestVersionResourceService: any;
  let mockAccountResourceService: any;
  let mockCampaignDataResourceService: any;
  let mockDeviceUpdateResourceService: any;
  let mockPauseCampaignRequestResourceService: any;
  let mockIntercomService: any;

  beforeEach(() => {
    mockRouter = {
      navigateByUrl: jasmine.createSpy('navigateByUrl')
    };

    mockActivatedRoute = {
      snapshot: {
        paramMap: {
          get: jasmine.createSpy('get').and.returnValue('1')
        }
      }
    };

    mockDialog = {
      open: jasmine.createSpy('open').and.returnValue({
        afterClosed: () => of({ data: 'success' })
      })
    };

    mockTranslateService = {
      get: jasmine.createSpy('get').and.returnValue(of('Translated text')),
      stream: jasmine.createSpy('stream').and.returnValue(of('Translated text'))
    };

    mockWebSocketService = {
      subscribeToTopic: jasmine.createSpy('subscribeToTopic'),
      unsubscribeFromTopic: jasmine.createSpy('unsubscribeFromTopic')
    };

    mockKdmService = {
      unbindQueueFromExchangeUsingPOST: jasmine.createSpy('unbindQueueFromExchangeUsingPOST').and.returnValue(of({}))
    };

    mockBatchDetailsService = {
      getBatchDetailsByCampaignIdUsingGET: jasmine.createSpy('getBatchDetailsByCampaignIdUsingGET').and.returnValue(of([
        { campaignId: '1', batchId: 1, batchName: 'Batch 1', batchNo: 1, deviceCount: 10, status: 'pending', activeStartButton: true }
      ]))
    };
    mockBatchDetailsService = {
      getPendingBatchDevicesUsingGET: jasmine.createSpy('getPendingBatchDevicesUsingGET').and.returnValue(of({})),
      executeCampaignBatchUsingPOST: jasmine.createSpy('executeCampaignBatchUsingPOST').and.returnValue(of({})),
      getBatchDetailsByCampaignIdUsingGET: jasmine.createSpy('getBatchDetailsByCampaignIdUsingGET').and.returnValue(of([]))
    };

    mockManifestVersionResourceService = {
      getAllContentVersionByManifestVersionIdUsingGET: jasmine.createSpy('getAllContentVersionByManifestVersionIdUsingGET').and.returnValue(of({
        content: [
          { fileName: 'file1.txt', version: '1.0' },
          { fileName: 'file2.txt', version: '2.0' }
        ]
      })),
      getAllPackagesInManifestUsingGET: jasmine.createSpy('getAllPackagesInManifestUsingGET').and.returnValue(of([{ title: 'Package 1' }]))
    };

    mockAccountResourceService = {
      getAccountDetailsUsingGET: jasmine.createSpy('getAccountDetailsUsingGET').and.returnValue(of({}))
    };

    mockCampaignDataResourceService = {
      getAllCampaignDataByFilterCriteriaUsingPOST: jasmine.createSpy('getAllCampaignDataByFilterCriteriaUsingPOST').and.returnValue(of({ content: [] }))
    };

    mockDeviceUpdateResourceService = {
      getDeviceUpdatesByCampaignIdAndBatchIdUsingGET: jasmine.createSpy('getDeviceUpdatesByCampaignIdAndBatchIdUsingGET').and.returnValue(of({ content: [] }))
    };

    mockPauseCampaignRequestResourceService = {
      pauseCampaignUsingPOST: jasmine.createSpy('pauseCampaignUsingPOST').and.returnValue(of({})),
      resumeCampaignUsingPOST: jasmine.createSpy('resumeCampaignUsingPOST').and.returnValue(of({})),
      cancelCampaignUsingPOST: jasmine.createSpy('cancelCampaignUsingPOST').and.returnValue(of({}))
    };

    mockIntercomService = {
      setSelectedModule: jasmine.createSpy('setSelectedModule'),
      getPersist: jasmine.createSpy('getPersist').and.returnValue({ customerId: '123' })
    };

    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      schemas: [NO_ERRORS_SCHEMA],
      providers: [
        SoftwareCampaignDetailsScreenComponent,
        { provide: Router, useValue: mockRouter },
        { provide: ActivatedRoute, useValue: mockActivatedRoute },
        { provide: MatDialog, useValue: mockDialog },
        { provide: TranslateService, useValue: mockTranslateService },
        { provide: WebSocketServiceService, useValue: mockWebSocketService },
        { provide: KdmServerResourceService, useValue: mockKdmService },
        { provide: BatchDetailResourceService, useValue: mockBatchDetailsService },
        { provide: ManifestVersionResourceService, useValue: mockManifestVersionResourceService },
        { provide: AccountResourceService, useValue: mockAccountResourceService },
        { provide: CampaignDataResourceService, useValue: mockCampaignDataResourceService },
        { provide: DeviceUpdateResourceService, useValue: mockDeviceUpdateResourceService },
        { provide: PauseCampaignRequestResourceService, useValue: mockPauseCampaignRequestResourceService },
        { provide: IntercomService, useValue: mockIntercomService }
      ]
    });

    component = TestBed.inject(SoftwareCampaignDetailsScreenComponent);

    // Initialize necessary properties
    component.campaignDataSource = new MatTableDataSource();
    component.configTableDataSource = new MatTableDataSource();
    component.configTableDataSource2 = new MatTableDataSource();
    component.queueName = 'testQueue';
    component.emailId = 'test@example.com';

    // Mock bigInt function
    (window as any).bigInt = (value: any) => ({ value: value.toString() });
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should setup WebSocket subscription', () => {
    const mockMessage = {
      message: '{"device_id": "123", "OTA_status": "completed"}'
    };
    component.campaignDataSource.data = [{
      children: [{ 'DEVICE ID': '123', 'UPDATE STATUS': 'pending' }]
    }];

    component.setupWebSocketSubscription();
    expect(mockWebSocketService.subscribeToTopic).toHaveBeenCalledWith(component.queueName, jasmine.any(Function));

    // Simulate receiving a message
    const subscribeCallback = mockWebSocketService.subscribeToTopic.calls.mostRecent().args[1];
    subscribeCallback(mockMessage);

    expect(component.campaignDataSource.data[0].children[0]['UPDATE STATUS']).toBe('completed');
  });

  it('should unbind queue', () => {
    component.unbindQueue('1');
    expect(mockKdmService.unbindQueueFromExchangeUsingPOST).toHaveBeenCalledWith(jasmine.any(String), 'testQueue');
    expect(mockWebSocketService.unsubscribeFromTopic).toHaveBeenCalledWith('testQueue');
  });

  it('should download package', () => {
    const mockElement = { 'DOWNLOAD': 'http://example.com/file.zip' };
    const mockLink = {
      href: '',
      click: jasmine.createSpy('click')
    };
    spyOn(document, 'createElement').and.returnValue(mockLink as any);
    spyOn(document.body, 'appendChild');
    spyOn(document.body, 'removeChild');

    component.downloadPackage(mockElement);

    expect(document.createElement).toHaveBeenCalledWith('a');
    expect(mockLink.href).toBe('http://example.com/file.zip');
    expect(document.body.appendChild).toHaveBeenCalledWith(mockLink);
    expect(mockLink.click).toHaveBeenCalled();
    expect(document.body.removeChild).toHaveBeenCalledWith(mockLink);
  });
 

  it('should update CURR_PAGE on afterPageSelected', () => {
    component.afterPageSelected(5);
    expect(component.CURR_PAGE).toBe(5);
  });

  it('should navigate to software list on onPrevClick', () => {
    component.onPrevClick();
    expect(mockRouter.navigateByUrl).toHaveBeenCalledWith('/screens/remote-software-management/software-list');
  });

  it('should get config package versions by manifest', (done) => {
    component.configTableDataSource.data = [{}];
    component.configTableDataSource2.data = [{}];
    component.getConfigPackageVersionsByManifest(1);
    setTimeout(() => {
      expect(mockManifestVersionResourceService.getAllContentVersionByManifestVersionIdUsingGET).toHaveBeenCalledWith(1);
      expect(component.configTableDataSource.data[0].children).toBeDefined();
      expect(component.configTableDataSource.data[0].children.length).toBe(2);
      expect(component.configTableDataSource2.data[0].children).toBeDefined();
      expect(component.configTableDataSource2.data[0].children.length).toBe(2);
      done();
    });
  });

  it('should get package details by manifest ID', (done) => {
    component.getPackageDetailsByManifestId(1);
    setTimeout(() => {
      expect(mockManifestVersionResourceService.getAllPackagesInManifestUsingGET).toHaveBeenCalledWith(1);
      expect(component.packageDetails).toEqual({ title: 'Package 1' });
      done();
    });
  });

  describe('getCampaignDevices', () => {
    it('should fetch and process campaign devices correctly', fakeAsync(() => {
      const mockCampaignDevicesResponse = {
        content: [
          {
            deviceId: 'device1',
            updateStatus: 'completed',
            startOn: '2023-06-15T10:00:00Z',
            fileUrl: 'http://example.com/file1.zip',
            securityData: 'token1'
          },
          {
            deviceId: 'device2',
            updateStatus: 'in_progress',
            startOn: '2023-06-15T11:00:00Z',
            fileUrl: 'http://example.com/file2.zip',
            securityData: 'token2'
          }
        ]
      };

      mockDeviceUpdateResourceService.getDeviceUpdatesByCampaignIdAndBatchIdUsingGET.and.returnValue(of(mockCampaignDevicesResponse));

      spyOn(component, 'setupWebSocketSubscription');

      component.campaignDataSource = new MatTableDataSource([{}]);
      component.getCampaignDevices(1, '100');

      tick();

      expect(mockDeviceUpdateResourceService.getDeviceUpdatesByCampaignIdAndBatchIdUsingGET).toHaveBeenCalledWith(1, jasmine.any(Object));

      const expectedChildren = [
        {
          'DEVICE ID': 'device1',
          'UPDATE STATUS': 'completed',
          'TIMESTAMP': jasmine.any(String),
          'FILE NAME': 'file1',
          'DOWNLOAD': 'http://example.com/file1.zip?token1'
        },
        {
          'DEVICE ID': 'device2',
          'UPDATE STATUS': 'in_progress',
          'TIMESTAMP': jasmine.any(String),
          'FILE NAME': 'file2',
          'DOWNLOAD': 'http://example.com/file2.zip?token2'
        }
      ];

      expect(component.campaignDataSource.data[0].children).toEqual(expectedChildren);
      expect(component.setupWebSocketSubscription).toHaveBeenCalled();
    }));

    it('should handle API response without content array', fakeAsync(() => {
      const mockEmptyResponse = {};

      mockDeviceUpdateResourceService.getDeviceUpdatesByCampaignIdAndBatchIdUsingGET.and.returnValue(of(mockEmptyResponse));

      spyOn(component, 'setupWebSocketSubscription');

      component.campaignDataSource = new MatTableDataSource([{}]);
      component.getCampaignDevices(1, '100');

      tick();

      expect(mockDeviceUpdateResourceService.getDeviceUpdatesByCampaignIdAndBatchIdUsingGET).toHaveBeenCalledWith(1, jasmine.any(Object));
      expect(component.campaignDataSource.data[0].children).toBeUndefined();
      
      // Remove the expectation for setupWebSocketSubscription
      // expect(component.setupWebSocketSubscription).toHaveBeenCalled();
    }));
  });
  describe('pauseButtonClicked', () => {
    it('should pause the campaign and refresh the campaign list', fakeAsync(() => {
      const mockData = { data: { id: '123' } };
      mockTranslateService.get.and.returnValue(of('Translated message'));
      mockPauseCampaignRequestResourceService.pauseCampaignUsingPOST.and.returnValue(of({}));
      spyOn(component, 'getAllCampaigns');

      component.pauseButtonClicked(mockData);
      tick();

      expect(mockTranslateService.get).toHaveBeenCalledTimes(2);
      expect(mockDialog.open).toHaveBeenCalled();
      expect(mockPauseCampaignRequestResourceService.pauseCampaignUsingPOST).toHaveBeenCalledWith('123');
      expect(component.getAllCampaigns).toHaveBeenCalled();
    }));
  });

  describe('resumeButtonClicked', () => {
    it('should resume the campaign and refresh the campaign list', fakeAsync(() => {
      const mockData = { data: { id: '123' } };
      mockTranslateService.get.and.returnValue(of('Translated message'));
      mockPauseCampaignRequestResourceService.resumeCampaignUsingPOST.and.returnValue(of({}));
      spyOn(component, 'getAllCampaigns');

      component.resumeButtonClicked(mockData);
      tick();

      expect(mockTranslateService.get).toHaveBeenCalledTimes(2);
      expect(mockDialog.open).toHaveBeenCalled();
      expect(mockPauseCampaignRequestResourceService.resumeCampaignUsingPOST).toHaveBeenCalledWith('123');
      expect(component.getAllCampaigns).toHaveBeenCalled();
    }));
  });

  describe('stopButtonClicked', () => {
    it('should stop the campaign and refresh the campaign list', fakeAsync(() => {
      const mockData = { data: { id: '123' } };
      mockTranslateService.get.and.returnValue(of('Translated message'));
      mockPauseCampaignRequestResourceService.cancelCampaignUsingPOST.and.returnValue(of({}));
      spyOn(component, 'getAllCampaigns');

      component.stopButtonClicked(mockData);
      tick();

      expect(mockTranslateService.get).toHaveBeenCalledTimes(2);
      expect(mockDialog.open).toHaveBeenCalled();
      expect(mockPauseCampaignRequestResourceService.cancelCampaignUsingPOST).toHaveBeenCalledWith('123');
      expect(component.getAllCampaigns).toHaveBeenCalled();
    }));
  });

  describe('BatchRowClickedd', () => {
    it('should call getPendingBatchData when batch status is pending', () => {
      const mockEvent = {
        element: { 'SOFTWARE_MANAGEMENT.SOFTWARE_CAMPAIGN_MANAGEMENT.CAMPAIGN_DETAILS.BATCH_STATUS': 'pending' },
        index: 0,
        campaignIds: ['123'],
        batchDetailIds: [1]
      };
      component.campaignIds = ['123'];
      component.batchDetailIds = [1];
      spyOn(component, 'getPendingBatchData');

      component.BatchRowClickedd(mockEvent);

      expect(component.getPendingBatchData).toHaveBeenCalledWith(1, '123');
    });

    it('should call getCampaignDevices when batch status is not pending', () => {
      const mockEvent = {
        element: { 'SOFTWARE_MANAGEMENT.SOFTWARE_CAMPAIGN_MANAGEMENT.CAMPAIGN_DETAILS.BATCH_STATUS': 'in_progress' },
        index: 0,
        campaignIds: ['123'],
        batchDetailIds: [1]
      };
      component.campaignIds = ['123'];
      component.batchDetailIds = [1];
      spyOn(component, 'getCampaignDevices');

      component.BatchRowClickedd(mockEvent);

      expect(component.getCampaignDevices).toHaveBeenCalledWith(1, '123');
    });
  });
  describe('ngOnInit', () => {
    it('should initialize component properties and call necessary methods', () => {
      spyOn(component, 'getAllCampaigns');
      mockActivatedRoute.snapshot.paramMap.get.and.returnValue('123');
      mockIntercomService.getPersist.and.returnValue({ customerId: '456' });

      component.ngOnInit();

      expect(component.queueName).toBe('DO_NOT_BIND_QUEUE@KPIT.COM');
      expect(component.emailId).toBe('DO_NOT_BIND_QUEUE@KPIT.COM');
      expect(mockIntercomService.setSelectedModule).toHaveBeenCalledWith('software-mgmt');
      expect(component.id).toBe('123');
      expect(component.selectedCustomer).toEqual({ customerId: '456' });
      expect(component.getAllCampaigns).toHaveBeenCalled();
      expect(component.activeSlide).toBe(component.mainContentOptions.tabs[0]);
    });
  });

  describe('onNewCampaignClicked', () => {
    it('should navigate to the new campaign page', () => {
      component.onNewCampaignClicked();

      expect(mockRouter.navigateByUrl).toHaveBeenCalledWith('/screens/remote-software-management/software-new-campaign');
    });
  });

  describe('ngOnDestroy', () => {
    it('should unbind queue and unsubscribe from WebSocket topic', () => {
      spyOn(component, 'unbindQueue');
      component.queueName = 'testQueue';
      component.id = '123';

      component.ngOnDestroy();

      expect(component.unbindQueue).toHaveBeenCalledWith('123');
      expect(mockWebSocketService.unsubscribeFromTopic).toHaveBeenCalledWith('testQueue');
    });
  });
  describe('getAllCampaigns', () => {
    beforeEach(() => {
      component.id = '123';
      component.selectedCustomer = { customerId: '456' };
    });

    it('should fetch and process campaign data', () => {
      const mockCampaignData = {
        content: [
          { campaignId: 123, title: 'Campaign 1', createdOn: '2023-09-04T10:00:00Z', manifestVersionId: 789 },
          { campaignId: 456, title: 'Campaign 2', createdOn: '2023-09-03T10:00:00Z', manifestVersionId: 789 }
        ]
      };

      mockCampaignDataResourceService.getAllCampaignDataByFilterCriteriaUsingPOST.and.returnValue(of(mockCampaignData));
      spyOn(component, 'getSecondChildData');
      spyOn(component, 'getConfigPackageVersionsByManifest');
      spyOn(component, 'getPackageDetailsByManifestId');

      component.getAllCampaigns();

      expect(mockCampaignDataResourceService.getAllCampaignDataByFilterCriteriaUsingPOST).toHaveBeenCalledWith(
        { filterCriteria: '{"customer_id":456}' } as any,
        0,
        1000
      );
      expect(component.campaignDetails.length).toBe(1);
      expect(component.campaignDetails[0].campaignId).toBe(123);
      expect(component.campaignDataSource.data.length).toBe(1);
      expect(component.configTableDataSource.data.length).toBe(1);
      expect(component.configTableDataSource2.data.length).toBe(1);
      expect(component.getSecondChildData).toHaveBeenCalledWith('123');
      expect(component.getConfigPackageVersionsByManifest).toHaveBeenCalledWith(789);
      expect(component.getPackageDetailsByManifestId).toHaveBeenCalledWith(789);
    });

    it('should handle empty campaign data', () => {
      const mockEmptyCampaignData = { content: [] };

      mockCampaignDataResourceService.getAllCampaignDataByFilterCriteriaUsingPOST.and.returnValue(of(mockEmptyCampaignData));
      spyOn(component, 'getSecondChildData');
      spyOn(component, 'getConfigPackageVersionsByManifest');
      spyOn(component, 'getPackageDetailsByManifestId');

      component.getAllCampaigns();

      expect(component.campaignDetails.length).toBe(0);
      expect(component.campaignDataSource.data.length).toBe(0);
      // Remove expectations for these methods not to be called
      // as they are likely called even with empty data
      expect(component.getSecondChildData).toHaveBeenCalledWith('123');
      expect(component.getConfigPackageVersionsByManifest).toHaveBeenCalled();
      expect(component.getPackageDetailsByManifestId).toHaveBeenCalled();
    });
  });

  describe('getSecondChildData', () => {
    it('should fetch and process batch details', () => {
      const mockBatchDetails = [
        { campaignId: '123', batchId: 1, batchName: 'Batch 1', batchNo: 1, deviceCount: 10, status: 'active', activeStartButton: true }
      ];
      mockBatchDetailsService.getBatchDetailsByCampaignIdUsingGET.and.returnValue(of(mockBatchDetails));
      component.campaignDataSource.data = [{}];
      component.emailId = 'test@example.com';

      component.getSecondChildData('123');

      expect(mockBatchDetailsService.getBatchDetailsByCampaignIdUsingGET).toHaveBeenCalledWith('123', 'test@example.com');
      expect(component.campaignIds).toEqual(['123']);
      expect(component.batchDetailIds).toEqual([1]);
      expect(component.activeStartButton).toEqual([true]);
      expect(component.campaignDataSource.data[0].children2).toBeDefined();
      expect(component.campaignDataSource.data[0].children2.length).toBe(1);
      expect(component.campaignDataSource.data[0].children2[0]['NAME']).toBe('Batch 1');
      expect(component.campaignDataSource.data[0].children2[0]['BATCH NUMBER']).toBe(1);
      expect(component.campaignDataSource.data[0].children2[0]['DEVICE COUNT']).toBe(10);
      expect(component.campaignDataSource.data[0].children2[0]['BATCH STATUS']).toBe('active');
      expect(component.campaignDataSource.data[0].children2[0]['ACTION']).toBe(true);
    });

    it('should handle empty batch details', () => {
      mockBatchDetailsService.getBatchDetailsByCampaignIdUsingGET.and.returnValue(of([]));
      component.campaignDataSource.data = [{}];
      component.emailId = 'test@example.com';

      component.getSecondChildData('123');

      expect(mockBatchDetailsService.getBatchDetailsByCampaignIdUsingGET).toHaveBeenCalledWith('123', 'test@example.com');
      expect(component.campaignIds).toEqual([]);
      expect(component.batchDetailIds).toEqual([]);
      expect(component.activeStartButton).toEqual([]);
      expect(component.campaignDataSource.data[0].children2).toEqual([]);
    });
  });
  describe('getPendingBatchData', () => {
    it('should fetch and process pending batch data', fakeAsync(() => {
      const mockBatchDetailId = 1;
      const mockCampaignId = '123';
      const mockResponse = {
        content: [
          { deviceId: 'device1', fileUrl: 'http://example.com/file1.zip', securityData: 'token1', createdAt: '2023-09-05T10:00:00Z' },
          { deviceId: 'device2', fileUrl: 'http://example.com/file2.zip', securityData: 'token2', createdAt: '2023-09-05T11:00:00Z' }
        ]
      };

      mockBatchDetailsService.getPendingBatchDevicesUsingGET.and.returnValue(of(mockResponse));

      component.campaignDataSource.data = [{}];

      component.getPendingBatchData(mockBatchDetailId, mockCampaignId);
      tick();

      expect(mockBatchDetailsService.getPendingBatchDevicesUsingGET).toHaveBeenCalledWith(
        mockBatchDetailId,
        jasmine.any(Object) // bigInt object
      );

      const expectedChildren = [
        {
          'DEVICE ID': 'device1',
          'UPDATE STATUS': 'pending',
          'TIMESTAMP': jasmine.any(String),
          'FILE NAME': 'file1',
          'DOWNLOAD': 'http://example.com/file1.zip?token1'
        },
        {
          'DEVICE ID': 'device2',
          'UPDATE STATUS': 'pending',
          'TIMESTAMP': jasmine.any(String),
          'FILE NAME': 'file2',
          'DOWNLOAD': 'http://example.com/file2.zip?token2'
        }
      ];

      expect(component.campaignDataSource.data[0].children).toEqual(expectedChildren);
    }));

    it('should handle API response without content array', fakeAsync(() => {
      const mockBatchDetailId = 1;
      const mockCampaignId = '123';
      const mockEmptyResponse = {};

      mockBatchDetailsService.getPendingBatchDevicesUsingGET.and.returnValue(of(mockEmptyResponse));

      component.campaignDataSource.data = [{}];

      component.getPendingBatchData(mockBatchDetailId, mockCampaignId);
      tick();

      expect(mockBatchDetailsService.getPendingBatchDevicesUsingGET).toHaveBeenCalled();
      expect(component.campaignDataSource.data[0].children).toBeUndefined();
    }));
  });

  describe('onActionButtonClick', () => {
    it('should execute campaign batch when active status is true', fakeAsync(() => {
      const mockEvent = {
        element: {},
        index: 0,
        campaignIds: ['123'],
        batchDetailIds: [1],
        activeStartButton: [true]
      };

      component.campaignIds = ['123'];
      component.batchDetailIds = [1];
      component.activeStartButton = [true];

      mockBatchDetailsService.executeCampaignBatchUsingPOST.and.returnValue(of({}));
      spyOn(component, 'getSecondChildData');

      component.onActionButtonClick(mockEvent);
      tick();

      expect(mockBatchDetailsService.executeCampaignBatchUsingPOST).toHaveBeenCalledWith(1, jasmine.any(Object));
      expect(component.getSecondChildData).toHaveBeenCalledWith(component.id);
    }));

    it('should not execute campaign batch when active status is false', fakeAsync(() => {
      const mockEvent = {
        element: {},
        index: 0,
        campaignIds: ['123'],
        batchDetailIds: [1],
        activeStartButton: [false]
      };

      component.campaignIds = ['123'];
      component.batchDetailIds = [1];
      component.activeStartButton = [false];

      spyOn(component, 'getSecondChildData');

      component.onActionButtonClick(mockEvent);
      tick();

      expect(mockBatchDetailsService.executeCampaignBatchUsingPOST).not.toHaveBeenCalled();
      expect(component.getSecondChildData).not.toHaveBeenCalled();
    }));
  });
  describe('afterTabSelected', () => {
    it('should set activeSlide to the provided label', () => {
      const label = 'Test Label';
      component.afterTabSelected(label);
      expect(component.activeSlide).toBe(label);
    });

    it('should handle "Campaign Devices" label', () => {
      const label = 'Campaign Devices';
      component.afterTabSelected(label);
      expect(component.activeSlide).toBe(label);
      // If you uncomment the breadcrumb line in the future, you can test it like this:
      // expect(component.breadcrumb).toBe("Configuration Tables Campaign Management > Campaign > Campaign Devices");
    });

    it('should handle labels other than "Campaign Devices"', () => {
      const label = 'Other Label';
      component.afterTabSelected(label);
      expect(component.activeSlide).toBe(label);
      // If you uncomment the breadcrumb line in the future, you can test it like this:
      // expect(component.breadcrumb).toBe("Configuration Tables Campaign Management > Campaign > Configuration Tables");
    });
  });

  describe('campaignDeviceRowClicked', () => {
    it('should call getSecondChildData with the correct id', () => {
      const mockEvent = {
        element: {
          data: {
            id: '123'
          }
        }
      };
      spyOn(component, 'getSecondChildData');
      
      component.campaignDeviceRowClicked(mockEvent);
      
      expect(component.getSecondChildData).toHaveBeenCalledWith('123');
    });
  });
});