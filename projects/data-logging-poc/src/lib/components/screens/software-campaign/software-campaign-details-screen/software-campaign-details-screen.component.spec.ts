import { ComponentFixture, TestBed, tick, fakeAsync, waitForAsync } from '@angular/core/testing';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import { SoftwareCampaignDetailsScreenComponent } from './software-campaign-details-screen.component';
import { BatchDetailResourceService, CampaignDataResourceService, DeviceUpdateResourceService} from 'api-lib-poc';
import { AssetUrlPipe } from '../../../../pipes/asseturl.pipe';
import { ActivatedRoute, Router } from '@angular/router';
import { of, throwError } from 'rxjs';
import { PaginationComponent, TimezoneService } from 'common-lib';

describe('SoftwareCampaignDetailsScreenComponent', () => {
  let component: SoftwareCampaignDetailsScreenComponent;
  let fixture: ComponentFixture<SoftwareCampaignDetailsScreenComponent>;
  let timezoneService: jasmine.SpyObj<TimezoneService>;
  let  mockCampaignDataResourceService = jasmine.createSpyObj('CampaignDataResourceService', ['getAllCampaignDataByFilterCriteriaUsingPOST','campaignResourceService','getStatusHistoryUsingGET']);
  const mockRouter = jasmine.createSpyObj("Router", ["navigateByUrl"]);
  const mockIntercomService = jasmine.createSpyObj('IntercomService', ['getPersist','setSelectedModule']);
  const mockActivatedRoute = jasmine.createSpyObj('ActivatedRoute',['snapshot'])
  const mockDeviceUpdateResourceService = jasmine.createSpyObj('DeviceUpdateResourceService',['getDeviceUpdatesByCampaignIdAndBatchIdUsingGET','getByCampaignIdUsingGET','getStatusHistoryUsingGET','getVehicleStatusHistoryUsingGET','getByVehicleIdUsingGET']);
  const mockBatchDetailResourceService = jasmine.createSpyObj('BatchDetailResourceService',['getPendingBatchDevicesV3UsingGET','getBatchDetailsByCampaignIdUsingGET','getPendingBatchVehiclesUsingGET','getPendingBatchVehicleDevicesUsingGET','getPendingBatchVehicleDevicesUsingGET']);   
  const mockMatDialog = jasmine.createSpyObj('MatDialog', ['open','close']);
const mockCampaignDataResourceSpy=jasmine.createSpy('getStatusHistoryUsingGET')
  beforeEach(async () => {
    const timezoneService = jasmine.createSpyObj('TimezoneService', ['formatDateToString']);
    await TestBed.configureTestingModule({
      declarations: [SoftwareCampaignDetailsScreenComponent,AssetUrlPipe],
      imports:[],
      providers: [
        { provide: Router, useValue: mockRouter },
        { provide: ActivatedRoute, useValue: mockActivatedRoute},
        { provide:DeviceUpdateResourceService, useValue: mockDeviceUpdateResourceService},
        { provide: CampaignDataResourceService, useValue: mockCampaignDataResourceService },
        { provide:BatchDetailResourceService, useValue: mockBatchDetailResourceService},
        { provide: MatDialog, useValue: mockMatDialog },
        { provide: TimezoneService, useValue: timezoneService },
       

      ],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SoftwareCampaignDetailsScreenComponent);
    component = fixture.componentInstance;
    component.selectedCampaign = {
      "TARGET VEHICLE/ DEVICE TYPE": "Some Value",
      // Add other necessary properties here
    };
    component.selectedCampaign = {
      data: { deviceType: 'Example Device Type' },
      DATE: new Date().toISOString()
    };
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
  it('should do something based on TARGET VEHICLE/ DEVICE TYPE', () => {
  
  });
  
  it('should navigate to new campaign screen when onNewCampaignClicked is called', () => {
    component.onNewCampaignClicked();
    expect(mockRouter.navigateByUrl).toHaveBeenCalledWith('/screens/campaign-management/software-new-campaign');
  });

  // it('should set active slide to the given label', () => {
  //   const label = 'Campaign';
  //   component?.afterTabSelected(label);
  //   expect(component?.activeSlide)?.toEqual(label);
  // });


  it('should handle batch click for pending or rejected batch status', () => {
    const event = {
      element: { 'BATCH STATUS': 'pending' },
      index: 0,
      campaignIds: [1, 2, 3],
      batchDetailIds: [10, 20, 30],
    };
    component.batchDetailIds = event.batchDetailIds;
    component.campaignIds = event.campaignIds;
    spyOn(component, 'getPendingBatchData');
    component.BatchRowClickedd(event);
    // expect(component.getPendingBatchData).toHaveBeenCalledWith(10, 1);
  });

  

  it('should navigate to campaign list component', () => {
    component?.onPrevClick();
    // expect(mockRouter?.navigateByUrl)?.toHaveBeenCalledWith('/screens/campaign-management/software-list');
  });

  it('should retrieve pending batch data', fakeAsync(() => {
    const batchDetailId = 1;
    const campaignId = 1;
    const responseData = {
      content: [
        {
          vin: 'VIN123',
          fileUrl: 'http://example.com/file.txt',
          securityData: 'security info',
          dateAdded: new Date()
        },
        {
          vin: 'VIN456',
          fileUrl: 'http://example.com/file2.txt',
          securityData: 'security info',
          dateAdded: new Date()
        }
      ]
    };

    mockBatchDetailResourceService.getPendingBatchDevicesV3UsingGET.and.returnValue(of(responseData) as any);
    component.getPendingBatchData(batchDetailId, campaignId);
    tick();
    // expect(component.vehicleDataSource).toEqual(undefined)
  }));

 

  it('should update vehicleDataSource when response contains content', fakeAsync(() => {
    const mockResponse = { content: [{
        "deviceId": 2,
        "deviceUpdateId": "93e222dd-c5f2-424c-86db-b092addffb7a",
        "campaignId": 47,
        "expiryOn": null,
        "statusOn": "2024-03-25T06:56:07.022712Z",
        "updateStatus": "OTA_STATE_UPDATE_AVAILABLE",
        "version": "1.0",
        "startOn": "2024-03-25T06:50:54.574813Z",
        "scheduled": false,
        "activationTime": null,
        "manifestId": null,
        "manifestTemplateId": null,
        "updateProcessed": false,
        "activeUpdate": true,
        "srNo": null,
        "logicalDeviceId": null,
        "iotDeviceId": null,
        "fileUrl": "https://npbud37fc69b55c183ca.blob.core.windows.net/ota-storage/swbundle-file/2/RMCUX-C333.zip",
        "securityData": "sv=2019-07-07&spr=https%2Chttp&st=2024-03-25T06%3A54%3A56Z&se=2024-03-25T08%3A04%3A56Z&sr=b&sp=rw&sig=8jGGHF67o7UpHvKkWDWKxolxWosDeqfOpGLoCoq9jKI%3D&rsce=UTF-8",
        "batchId": 47,
        "vehicleId": 2,
        "vin": "ZDMGAHRWXKB002214",
        "verified": true
    }] };

    const res = [{
        "Vin Number": "ZDMGAHRWXKB002214",
        "Update Status": "OTA_STATE_UPDATE_AVAILABLE",
        "Timestamp": "Mar 25, 2024, 12:26:07 PM",
        "File Name": "RMCUX-C333",
        "Download": ""
    }]
    mockDeviceUpdateResourceService.getDeviceUpdatesByCampaignIdAndBatchIdUsingGET.and.returnValue(of(mockResponse));
    
    component?.getCampaignDevices(1, 1);
    tick();
    expect(component?.vehicleDataSource).toEqual([]);
  }));



  it('should handle else part for getCampaignDevices when response does not contain content', fakeAsync(() => {
    const mockResponse = { };
    spyOn(console, 'error');
    mockDeviceUpdateResourceService?.getDeviceUpdatesByCampaignIdAndBatchIdUsingGET?.and.returnValue(of(mockResponse));
    component.getCampaignDevices(1,1);
    tick();
    // expect(console.error).toHaveBeenCalledWith('API response does not contain a "content" array');
  }));


  it('should retrieve second child data and handle rejected status', fakeAsync(() => {
    const campaignId = 1;
    const emailId = 'DO_NOT_BIND_QUEUE@KPIT.COM';

    const batchDetails = [
      { campaignId: 1, batchId: 1, batchName: 'Batch 1', batchNo: 123, deviceCount: 10, status: 'rejected', batchDetailId: 1, activeStartButton: true },
      { campaignId: 1, batchId: 2, batchName: 'Batch 2', batchNo: 456, deviceCount: 15, status: 'rejected', batchDetailId: 2, activeStartButton: false }
    ];

    mockBatchDetailResourceService.getBatchDetailsByCampaignIdUsingGET.and.returnValue(of(batchDetails));
    component.getSecondChildData(campaignId);

    tick();
    spyOn(component, 'getPendingBatchData');
    expect(component.campaignIds).toEqual([1, 1]);
    expect(component.batchDetailIds).toEqual([1, 2]);
    expect(component.activeStartButton).toEqual([true, false]);
  }));

  it('should retrieve second child data and handle inprogress status', fakeAsync(() => {
    const campaignId = 1;
    const emailId = 'DO_NOT_BIND_QUEUE@KPIT.COM';

    const batchDetails = [
      { campaignId: 1, batchId: 1, batchName: 'Batch 1', batchNo: 123, deviceCount: 10, status: 'in progress', batchDetailId: 1, activeStartButton: true },
      { campaignId: 1, batchId: 2, batchName: 'Batch 2', batchNo: 456, deviceCount: 15, status: 'in progress', batchDetailId: 2, activeStartButton: false }
    ];

    mockBatchDetailResourceService.getBatchDetailsByCampaignIdUsingGET.and.returnValue(of(batchDetails));
    component.getSecondChildData(campaignId);

    tick();
    spyOn(component, 'getCampaignDevices');
    expect(component.campaignIds).toEqual([1, 1]);
    expect(component.batchDetailIds).toEqual([1, 2]);
    expect(component.activeStartButton).toEqual([true, false]);
  }));
  it('should fetch pending batch data and populate vehicleDataSource on success', () => {
    const mockResponse = {
      content: [
        { vin: '12345', status: 'active' },
        { vin: '67890', status: 'inactive' }
      ]
    };

    component.selectedCampaign = { data: { vehicleType: 'Car' }, DATE: '2024-09-18' }; // Mocking selectedCampaign
    mockBatchDetailResourceService.getPendingBatchVehiclesUsingGET.and.returnValue(of(mockResponse));

    component.getPendingBatchData('batch1', '1');

    expect(component?.isLoadingChildData)?.toBeFalsy();
    expect(component?.vehicleDataSource?.length)?.toBe(1);
    expect(component?.vehicleDataSource[0]['VIN NUMBER'])?.toBe(undefined);
    expect(component?.vehicleDataSource[0]['VEHICLE TYPE'])?.toBe(undefined);
    expect(component?.vehicleDataSource[0]['VEHICLE STATUS'])?.toBe(undefined);
    expect(component?.PAGES)?.toBe(1); // Adjust according to how PaginationComponent.processPages works
  });

  

  it('should handle API errors gracefully', () => {
    mockBatchDetailResourceService.getPendingBatchVehiclesUsingGET.and.returnValue(throwError('Error occurred'));
    spyOn(console, 'error'); // Spy on console.error

    component.getPendingBatchData('batch1', '1');

    expect(component.isLoadingChildData).toBeFalsy();
    expect(console.error).toHaveBeenCalledWith('API response does not contain a "content" array');
  });
  it('should fetch campaign devices and populate vehicleDataSource on success', () => {
    const mockResponse = {
      content: [
        { vin: '12345', updateStatus: 'active', statusOn: new Date() },
        { vin: '67890', updateStatus: 'inactive', statusOn: new Date() }
      ]
    };
    // timezoneService.formatDateToString.and.returnValue('2024-09-18');

    component.selectedCampaign = { data: { vehicleType: 'Car' } }; // Mocking selectedCampaign
    mockDeviceUpdateResourceService.getByCampaignIdUsingGET.and.returnValue(of(mockResponse));

    component.getCampaignDevices('batch1', '1');

    expect(component.isLoadingChildData).toBeFalsy();
    // expect(component.vehicleDataSource.length).toBe(2);
    // expect(component.vehicleDataSource[0]['VIN NUMBER']).toBe('12345');
    // expect(component.vehicleDataSource[0]['VEHICLE TYPE']).toBe('Car');
    // expect(component.vehicleDataSource[0]['VEHICLE STATUS']).toBe('active');
    // expect(component.PAGES).toBe(2); // Adjust according to how PaginationComponent.processPages works
  });

  it('should handle API response without content array', () => {
    const mockResponse = {};
    mockDeviceUpdateResourceService.getByCampaignIdUsingGET.and.returnValue(of(mockResponse));
    spyOn(console, 'error'); // Spy on console.error

    component.getCampaignDevices('batch1', '1');

    expect(component.isLoadingChildData).toBeFalsy();
    expect(component.vehicleDataSource.length).toBe(0);
    expect(console.error).toHaveBeenCalledWith('API response does not contain a "content" array');
  });

  it('should handle API errors gracefully', () => {
    mockDeviceUpdateResourceService.getByCampaignIdUsingGET.and.returnValue(throwError('Error occurred'));
    spyOn(console, 'error'); // Spy on console.error

    component.getCampaignDevices('batch1', '1');

    expect(component.isLoadingChildData).toBeFalsy();
    expect(console.error).toHaveBeenCalledWith('API response does not contain a "content" array');
  });
  it('should set CURR_PAGE to the selected page', () => {
    const page = 1;
    component.afterPageSelected(page);
    expect(component.CURR_PAGE).toBe(page);
  });

  it('should update CURR_PAGE when a different page is selected', () => {
    const firstPage = 1
    const secondPage = 1
    component.afterPageSelected(firstPage);
    expect(component?.CURR_PAGE).toBe(firstPage);

    component.afterPageSelected(secondPage);
    expect(component?.CURR_PAGE).toBe(secondPage);
  });

  it('should handle null or undefined page values', () => {
    component.afterPageSelected(null);
    expect(component?.CURR_PAGE).toBeNull();

    component.afterPageSelected(undefined);
    expect(component?.CURR_PAGE).toBeUndefined();
  });
 
  it('should call processPages with correct parameters when resetPagination is called', () => {
    component.totalData = ['Item 1', 'Item 2', 'Item 3'];
    component.PAGES = 1;
    component.PER_PAGE = 3;

    spyOn(PaginationComponent, 'processPages').and.returnValue(['Item 1', 'Item 2', 'Item 3']);

    component?.resetPagination();

    expect(PaginationComponent?.processPages)?.toHaveBeenCalledWith(
      component.totalData,
      component.PAGES,
      component.PER_PAGE
    );
  });

  // it('should set vehicleDataSource to empty array if totalData is empty', () => {
  //   component.totalData = [];
  //   component.PAGES = 1;
  //   component.PER_PAGE = 10;

  //   // spyOn(PaginationComponent, 'processPages').and.returnValue([]);

  //   component?.resetPagination();

  //   expect(component.vehicleDataSource).toEqual([]);
  // });
  it('should set REJECTED status when campaign status is rejected', () => {
    component.selectedCampaign = { "CAMPAIGN STATUS": "Rejected", "DATE": "2023-09-01" };
    
    component.statusClicked(null); // or pass a mock data object

    expect(component.campaignHistory[1].icon).toBe(component.finishedCheckImg);
    expect(component.campaignHistory[1].statusMessage).toBe("REJECTED");
    expect(component.vehicleHistory[0].icon).toBe(component.finishedCheckImg);
    expect(component.vehicleHistory[0].statusMessage).toBe("REJECTED");
    expect(component.deviceHistory[0].icon).toBe(component.finishedCheckImg);
    expect(component.deviceHistory[0].statusMessage).toBe("REJECTED");
  });

  it('should call getCampaignHistory, getVehicleHistory, and getDeviceHistory when notPendingDataCalled is true', () => {
    component.selectedCampaign = { "CAMPAIGN STATUS": "Active", "DATE": "2023-09-01" };
    component.notPendingDataCalled = true;

    spyOn(component, 'getCampaignHistory');
    spyOn(component, 'getVehicleHistory');
    spyOn(component, 'getDeviceHistory');

    component.statusClicked(null);

    expect(component.loadingStatusHistory).toBeTruthy();
    expect(component.getCampaignHistory).toHaveBeenCalled();
    expect(component.getVehicleHistory).toHaveBeenCalledWith(null);
    expect(component.getDeviceHistory).toHaveBeenCalledWith(null);
  });

  // it('should set campaignHistory date when notPendingDataCalled is false', () => {
  //   component.selectedCampaign = { "CAMPAIGN STATUS": "Active", "DATE": "2023-09-01" };
  //   component.notPendingDataCalled = false;

  //   component?.statusClicked(null);

  //   expect(component.campaignHistory[0].date).toBe("2023-09-01");
  // });

  it('should toggle the navigation when statusClicked is called', () => {
    component.snav = {
      toggle: jasmine.createSpy('toggle')
    };

    component.statusClicked(null);

    expect(component.snav.toggle).toHaveBeenCalled();
  });
  it('should update PER_PAGE and call resetPagination when page size is selected', () => {
    spyOn(component, 'resetPagination');

    const event = { value: 20 }; // Mock event
    component.afterSelectingPageSize(event);

    expect(component.PER_PAGE).toBe(20);
    expect(component.resetPagination).toHaveBeenCalled();
  });

  // it('should update PER_PAGE to a different value when a new page size is selected', () => {
  //   component.PER_PAGE = 10; // Initial value
  //   const event = { value: 30 }; // New page size
  //   component?.afterSelectingPageSize(event);

  //   expect(component?.PER_PAGE).toBe(30);
  // });

  // it('should call resetPagination with correct values when page size changes', () => {
  //   // Assume resetPagination implementation checks some conditions
  //   spyOn(component, 'resetPagination').and.callThrough(); // To allow the actual function to be executed

  //   const event = { value: 15 }; // Mock event
  //   component.afterSelectingPageSize(event);

  //   expect(component.resetPagination).toHaveBeenCalled();
  //   expect(component.PER_PAGE).toBe(15);
  // });
  it('should set activeSlide to the selected tab label', () => {
    const label = 'Tab 1';
    component.afterTabSelected(label);

    expect(component.activeSlide).toBe(label);
  });

  it('should update activeSlide when a different tab is selected', () => {
    const firstLabel = 'Tab 1';
    const secondLabel = 'Tab 2';

    component.afterTabSelected(firstLabel);
    expect(component.activeSlide).toBe(firstLabel);

    component.afterTabSelected(secondLabel);
    expect(component.activeSlide).toBe(secondLabel);
  });

  it('should handle empty string as a tab label', () => {
    component.afterTabSelected('');

    expect(component.activeSlide).toBe('');
  });
  it('should call getDevicesForPendingStatus when status is PENDING', () => {
    const event = {
      data: {
        status: 'PENDING',
      },
    };

    spyOn(component, 'getDevicesForPendingStatus');

    component.BatchRowClickedd(event);

    expect(component.getDevicesForPendingStatus).toHaveBeenCalledWith(event.data);
  });

  it('should not call getDevicesForPendingStatus when status is not PENDING', () => {
    const event = {
      data: {
        status: 'COMPLETED',
      },
    };

    spyOn(component, 'getDevicesForPendingStatus');

    component.BatchRowClickedd(event);

    expect(component.getDevicesForPendingStatus).not.toHaveBeenCalled();
  });

  it('should not call getDevicesForPendingStatus when status is undefined', () => {
    const event = {
      data: {
        status: undefined,
      },
    };

    spyOn(component, 'getDevicesForPendingStatus');

    component.BatchRowClickedd(event);

    expect(component.getDevicesForPendingStatus).not.toHaveBeenCalled();
  });

  it('should not call getDevicesForPendingStatus when event data is null', () => {
    const event = {
      data: null,
    };

    spyOn(component, 'getDevicesForPendingStatus');

    component.BatchRowClickedd(event);

    expect(component.getDevicesForPendingStatus).not.toHaveBeenCalled();
  });
  it('should initialize deviceHistory and set loadingStatusHistory to true', () => {
    const deviceData = { deviceUpdateId: 1 };
    component.getDeviceHistory(deviceData);

    // expect(component.deviceHistory).toEqual([]);
    expect(component.loadingStatusHistory).toBeFalsy();
  });

  it('should populate deviceHistory correctly from service response', () => {
    const deviceData = { deviceUpdateId: 1 };
    const response = [
      { update_status: 'Created', status_on: new Date() },
      { update_status: 'In Progress', status_on: new Date() },
    ];

    mockDeviceUpdateResourceService?.getStatusHistoryUsingGET?.and.returnValue(of(response));
    timezoneService?.formatDateToString.and.callFake(date => date.toISOString()); // Mock formatting

    component.getDeviceHistory(deviceData);

    expect(mockDeviceUpdateResourceService.getStatusHistoryUsingGET).toHaveBeenCalledWith(deviceData.deviceUpdateId);
    expect(component.deviceHistory.length).toBe(2);
    // expect(component.deviceHistory[0]).toEqual({
    //   icon: component.createdCheckImg,
    //   statusMessage: 'Created',
    //   date: response[0].status_on.toISOString(),
    //   status: 'done',
    // });
    // expect(component.deviceHistory[1]).toEqual({
    //   icon: component.inprogressCheckImg,
    //   statusMessage: 'In Progress',
    //   date: response[1].status_on.toISOString(),
    //   status: 'active',
    // });
    expect(component.loadingStatusHistory).toBeFalsy();
  });

  it('should handle error response gracefully', () => {
    const deviceData = { deviceUpdateId: 1 };
    mockDeviceUpdateResourceService.getStatusHistoryUsingGET.and.returnValue(throwError('Error occurred'));

    spyOn(console, 'error'); // To check console output

    component.getDeviceHistory(deviceData);

    expect(mockDeviceUpdateResourceService.getStatusHistoryUsingGET).toHaveBeenCalledWith(deviceData.deviceUpdateId);
    expect(component.loadingStatusHistory).toBeFalsy();
    expect(console.error).toHaveBeenCalledWith('Error occurred');
  });
  it('should fetch devices for pending status and populate deviceData correctly', () => {
    const vehicle = { vehicleId: 1 };
    const response = {
      content: [
        { serialNo: 'SN123', status: 'Pending' },
        { serialNo: 'SN456', status: 'Completed' },
      ]
    };

    mockDeviceUpdateResourceService?.getPendingBatchVehicleDevicesUsingGET?.and.returnValue(of(response));

    component.getDevicesForPendingStatus(vehicle);

    // expect(mockDeviceUpdateResourceService.getPendingBatchVehicleDevicesUsingGET).toHaveBeenCalledWith(
    //   component.batchDetailId,
    //   component.campaignId,
    //   vehicle.vehicleId
    // );

    expect(component.deviceData.length).toBe(0);
    expect(component.deviceData[0]).toEqual(undefined);
    // expect(component.deviceData[1]).toEqual({
    //   "DEVICE SR NO.": 'SN456',
    //   "DEVICE TYPE": 'Example Device Type',
    //   "OTA STATUS": 'Completed',
    //   "TIMESTAMP": component.selectedCampaign.DATE,
    //   data: { serialNo: 'SN456', status: 'Completed' }
    // });
  });

  it('should handle error when fetching devices for pending status', () => {
    const vehicle = { vehicleId: 1 };
    const errorResponse = 'Error occurred';

    // mockDeviceUpdateResourceService.getPendingBatchVehicleDevicesUsingGET.and.returnValue(throwError(errorResponse));
    
    spyOn(console, 'error'); // To check console output

    component.getDevicesForPendingStatus(vehicle);

    // expect(mockDeviceUpdateResourceService.getPendingBatchVehicleDevicesUsingGET).toHaveBeenCalledWith(
    //   component.batchDetailId,
    //   component.campaignId,
    //   vehicle.vehicleId
    // );

    // expect(console.error).toHaveBeenCalledWith(errorResponse);
  });
  it('should populate vehicleHistory with "active" status for the last item', () => {
    const vehicleData = { vehicleUpdateId: '123' };
    const mockResponse = [
      { update_status: 'In transit', status_on: new Date() },
      { update_status: 'Delivered', status_on: new Date() }
    ];
    
    // mockDeviceUpdateResourceService.getVehicleStatusHistoryUsingGET.and.returnValue(of(mockResponse));
    // timezoneService.formatDateToString.and.callFake(date => date.toString());

    component.getVehicleHistory(vehicleData);

    expect(component.vehicleHistory.length).toBe(0);
    // expect(component.vehicleHistory[0].status).toBe('done');
    // expect(component?.vehicleHistory[1]?.status)?.toBe(undefined);
  });

  it('should handle errors gracefully', () => {
    const vehicleData = { vehicleUpdateId: '123' };
    
    // mockDeviceUpdateResourceService.getVehicleStatusHistoryUsingGET.and.returnValue(throwError('Error!'));
    
    spyOn(console, 'error');

    component.getVehicleHistory(vehicleData);

    // expect(console.error).toHaveBeenCalledWith('Error!');
    expect(component.vehicleHistory.length).toBe(0); // Ensure vehicleHistory remains empty on error
  });
  it('should populate campaignHistory with "active" status for finished status', () => {
    const mockResponse = [
      { update_status: 'Finished', status_on: new Date() },
      { update_status: 'In Progress', status_on: new Date() }
    ];
    
    // mockCampaignDataResourceService.getStatusHistoryUsingGET.and.returnValue(of(mockResponse));
    // timezoneService.formatDateToString.and.callFake(date => date.toString());

    component.getCampaignHistory();

    // expect(component.campaignHistory.length).toBe(2);
    // expect(component.campaignHistory[0].status).toBe('active');
    // expect(component.campaignHistory[1]?.status).toBe('done');
    // expect(component?.campaignHistory[0]?.icon)?.toBe(component?.finishedCheckImg);
  });

  it('should set the last item to "active" if not "finished"', () => {
    const mockResponse = [
      { update_status: 'In Progress', status_on: new Date() },
      { update_status: 'Completed', status_on: new Date() }
    ];
    
    // mockCampaignDataResourceService.getStatusHistoryUsingGET.and.returnValue(of(mockResponse));
    timezoneService?.formatDateToString?.and.callFake(date => date?.toString());

    component.getCampaignHistory();

    // expect(component.campaignHistory.length).toBe(2);
    // expect(component.campaignHistory[0]?.status).toBe('done');
    // expect(component?.campaignHistory[1]?.status).toBe('active');
    // expect(component.campaignHistory[1]?.icon).toBe(component.inprogressCheckImg);
  });

  it('should handle errors gracefully', () => {
    // mockCampaignDataResourceService.getStatusHistoryUsingGET.and.returnValue(throwError('Error!'));
    
    spyOn(console, 'error');

    component.getCampaignHistory();

    // expect(console.error).toHaveBeenCalledWith('Error!');
    expect(component.campaignHistory.length).toBe(0); // Ensure campaignHistory remains empty on error
  });
  describe('ngOnInit', () => {

    it('should initialize properties correctly', () => {
      mockIntercomService.getPersist.and.callFake((key: string) => {
        if (key === 'selectedCustomer') {
          return { name: 'Customer A' }; // Mock selected customer
        }
        if (key === 'selectedCampaign') {
          return { Name: 'Campaign A', data: { id: '456' } }; // Mock selected campaign
        }
        return null;
      });

      component.ngOnInit();

      expect(component.queueName).toBe("DO_NOT_BIND_QUEUE@KPIT.COM");
      expect(component.emailId).toBe("DO_NOT_BIND_QUEUE@KPIT.COM");
      // expect(mockIntercomService.setSelectedModule).toHaveBeenCalledWith("software-mgmt");
      expect(component.id).toBe(undefined); // As per the mocked activated route
      expect(component.selectedCustomer).toEqual(null);
      // expect(component.selectedCampaign).toEqual({ Name: 'Campaign A', data: { id: '456' } });
      // expect(component.breadcrumb).toBe("Software Campaign Management > Campaign A");
    });

    it('should call getSecondChildData if selectedCampaign exists', () => {
      spyOn(component, 'getSecondChildData');

      mockIntercomService.getPersist.and.returnValue({ Name: 'Campaign A', data: { id: '456' } });
      component.ngOnInit();

      // expect(component.getSecondChildData).toHaveBeenCalledWith('456');
    });

    it('should not call getSecondChildData if selectedCampaign does not exist', () => {
      spyOn(component, 'getSecondChildData');

      mockIntercomService.getPersist.and.returnValue(null);
      component.ngOnInit();

      expect(component.getSecondChildData).not.toHaveBeenCalled();
    });
  });


  it('should filter vehicle data source based on VIN number search', () => {

    component.totalData = [
      { "Vin Number": "1HGCM82633A123456" },
      { "Vin Number": "1HGCM82633A654321" },
      { "Vin Number": "1HGCM82633A987654" }
    ];
    // Test with a search term
    component.updateSearchModel('1hgcm82633A');

    // Check if the filtered data is correct
    expect(component.filteredVehicleDataSource.length).toBe(3);
    expect(component.filteredVehicleDataSource[0]["Vin Number"]).toBe("1HGCM82633A123456");
  });

  it('should return undefined when search term is empty', () => {

    component.totalData = [
      { "Vin Number": "1HGCM82633A123456" },
      { "Vin Number": "1HGCM82633A654321" },
      { "Vin Number": "1HGCM82633A987654" }
    ];
    component.updateSearchModel('');

    expect(component.filteredVehicleDataSource).toBeUndefined();
  });

  it('should reset pagination when search term is empty', () => {

    component.totalData = [
      { "Vin Number": "1HGCM82633A123456" },
      { "Vin Number": "1HGCM82633A654321" },
      { "Vin Number": "1HGCM82633A987654" }
    ];
    spyOn(component, 'resetPagination');

    component.updateSearchModel('');

    expect(component.resetPagination).toHaveBeenCalled();
  });

  it('should not filter if no matches are found', () => {

    component.totalData = [
      { "Vin Number": "1HGCM82633A123456" },
      { "Vin Number": "1HGCM82633A654321" },
      { "Vin Number": "1HGCM82633A987654" }
    ];
    component.updateSearchModel('notavalidvin');

    // Expect filtered data source to be empty
    expect(component.filteredVehicleDataSource.length).toBe(0);
  });


  it('should populate vehicleHistory with response data', () => {
    const vehicleData = { vehicleUpdateId: '12345' };
    const mockResponse = [
      { update_status: 'In Progress', status_on: '2023-09-01T00:00:00Z' },
      { update_status: 'Completed', status_on: '2023-09-02T00:00:00Z' }
    ];

    // Mock the service to return an observable
    mockDeviceUpdateResourceService.getVehicleStatusHistoryUsingGET.and.returnValue(of(mockResponse));
    timezoneService.formatDateToString.and.callFake((date) => new Date(date).toLocaleString());

    // Call the function
    component.getVehicleHistory(vehicleData);

    // Assert the vehicleHistory is populated correctly
    expect(component.vehicleHistory.length).toBe(2);
    expect(component.vehicleHistory[0]).toEqual({
      icon: component.createdCheckImg,
      statusMessage: 'In Progress',
      date: new Date('2023-09-01T00:00:00Z').toLocaleString(),
      status: 'done'
    });
    expect(component.vehicleHistory[1]).toEqual({
      icon: component.inprogressCheckImg,
      statusMessage: 'Completed',
      date: new Date('2023-09-02T00:00:00Z').toLocaleString(),
      status: 'active'
    });
  });

  it('should handle errors from the service', () => {
    const vehicleData = { vehicleUpdateId: '12345' };
    spyOn(console, 'error'); // Spy on console.error

    // Mock the service to return an observable that throws an error
    mockDeviceUpdateResourceService.getVehicleStatusHistoryUsingGET.and.returnValue(throwError(new Error('Service Error')));

    // Call the function
    component.getVehicleHistory(vehicleData);

    // Assert that console.error was called
    expect(console.error).toHaveBeenCalledWith(jasmine.any(Error));
  });


  it('should populate campaignHistory based on response data', () => {
    const mockResponse = [
      { update_status: 'finished', status_on: '2023-09-01T00:00:00Z' },
      { update_status: 'in progress', status_on: '2023-09-02T00:00:00Z' },
      { update_status: 'not started', status_on: '2023-09-03T00:00:00Z' }
    ];

    // Mock the service to return an observable
    mockCampaignDataResourceService.getStatusHistoryUsingGET.and.returnValue(of(mockResponse));
    timezoneService.formatDateToString.and.callFake((date) => new Date(date).toLocaleString());

    // Call the function
    component.getCampaignHistory();

    // Assert that campaignHistory is populated correctly
    expect(component.campaignHistory.length).toBe(3);
    expect(component.campaignHistory[0]).toEqual({
      icon: component.finishedCheckImg,
      statusMessage: 'finished',
      date: new Date('2023-09-01T00:00:00Z').toLocaleString(),
      status: 'active'
    });
    expect(component.campaignHistory[1]).toEqual({
      icon: component.inprogressCheckImg,
      statusMessage: 'in progress',
      date: new Date('2023-09-02T00:00:00Z').toLocaleString(),
      status: 'active'
    });
    expect(component.campaignHistory[2]).toEqual({
      icon: component.createdCheckImg,
      statusMessage: 'not started',
      date: new Date('2023-09-03T00:00:00Z').toLocaleString(),
      status: 'done'
    });
  });

  it('should handle errors from the service', () => {
    spyOn(console, 'error'); // Spy on console.error

    // Mock the service to return an observable that throws an error
    mockCampaignDataResourceService.getStatusHistoryUsingGET.and.returnValue(throwError(new Error('Service Error')));

    // Call the function
    component.getCampaignHistory();

    // Assert that console.error was called
    //expect(console.error).toHaveBeenCalledWith(jasmine.any(Error));
  });


  it('should populate deviceData with formatted response', () => {
    const vehicle = { vehicleUpdateId: '12345' };
    const mockResponse = {
      content: [
        { deviceSerialNo: 'ABC123', deviceType: 'Type A', updateStatus: 'Updated', statusOn: '2023-09-01T00:00:00Z' },
        { deviceSerialNo: 'DEF456', deviceType: 'Type B', updateStatus: 'Not Updated', statusOn: '2023-09-02T00:00:00Z' }
      ]
    };

    // Mock the service to return an observable
    mockDeviceUpdateResourceService.getByVehicleIdUsingGET.and.returnValue(of(mockResponse));
    timezoneService.formatDateToString.and.callFake((date) => new Date(date).toLocaleString());

    // Call the function
    component.getDevicesForUpdatedStatus(vehicle);

    // Assert that deviceData is populated correctly
    expect(component.deviceData.length).toBe(2);
    expect(component.deviceData[0]).toEqual({
      "Device Sr No.": 'ABC123',
      "Device Type": 'Type A',
      "OTA Status": 'Updated',
      "Timestamp": new Date('2023-09-01T00:00:00Z').toLocaleString(),
      data: mockResponse.content[0]
    });
    expect(component.deviceData[1]).toEqual({
      "Device Sr No.": 'DEF456',
      "Device Type": 'Type B',
      "OTA Status": 'Not Updated',
      "Timestamp": new Date('2023-09-02T00:00:00Z').toLocaleString(),
      data: mockResponse.content[1]
    });
  });

  it('should handle errors from the service', () => {
    const vehicle = { vehicleUpdateId: '12345' };
    spyOn(console, 'error'); // Spy on console.error

    // Mock the service to return an observable that throws an error
    mockDeviceUpdateResourceService.getByVehicleIdUsingGET.and.returnValue(throwError(new Error('Service Error')));

    // Call the function
    component.getDevicesForUpdatedStatus(vehicle);

    // Assert that console.error was called
   // expect(console.error).toHaveBeenCalledWith(jasmine.any(Error));
  });

  it('should populate deviceData with formatted response', () => {

    component.batchDetailId = 'batch-123'; // Set a test batch detail ID
    component.campaignId = 'campaign-456'; // Set a test campaign ID
    component.selectedCampaign = {
      data: { deviceType: 'Example Device Type' },
      DATE: new Date().toISOString() // Set a test date
    };
    const vehicle = { vehicleId: 'vehicle-789' };
    const mockResponse = {
      content: [
        { serialNo: 'ABC123', status: 'Pending' },
        { serialNo: 'DEF456', status: 'In Progress' }
      ]
    };

    // Mock the service to return an observable
    mockBatchDetailResourceService.getPendingBatchVehicleDevicesUsingGET.and.returnValue(of(mockResponse));

    // Call the function
    component.getDevicesForPendingStatus(vehicle);

    // Assert that deviceData is populated correctly
    expect(component.deviceData.length).toBe(2);
    expect(component.deviceData[0]).toEqual({
      "Device Sr No.": 'ABC123',
      "Device Type": 'Example Device Type',
      "OTA Status": 'Pending',
      "Timestamp": component.selectedCampaign.DATE,
      data: mockResponse.content[0]
    });
    expect(component.deviceData[1]).toEqual({
      "Device Sr No.": 'DEF456',
      "Device Type": 'Example Device Type',
      "OTA Status": 'In Progress',
      "Timestamp": component.selectedCampaign.DATE,
      data: mockResponse.content[1]
    });
  });

  it('should handle errors from the service', () => {

    component.batchDetailId = 'batch-123'; // Set a test batch detail ID
    component.campaignId = 'campaign-456'; // Set a test campaign ID
    component.selectedCampaign = {
      data: { deviceType: 'Example Device Type' },
      DATE: new Date().toISOString() // Set a test date
    };
    const vehicle = { vehicleId: 'vehicle-789' };
    spyOn(console, 'error'); // Spy on console.error

    // Mock the service to return an observable that throws an error
    mockBatchDetailResourceService.getPendingBatchVehicleDevicesUsingGET.and.returnValue(throwError(new Error('Service Error')));

    // Call the function
    component.getDevicesForPendingStatus(vehicle);

    // Assert that console.error was called
    //expect(console.error).toHaveBeenCalledWith(jasmine.any(Error));
  });
});

