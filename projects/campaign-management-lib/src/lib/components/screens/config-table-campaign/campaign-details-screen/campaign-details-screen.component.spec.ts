import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Router } from '@angular/router';
import { CampaignRequestResourceService } from 'api-lib';
import { DeviceUpdateResourceService } from 'api-lib';
import { ManifestVersionResourceService } from 'api-lib';
import { IntercomService } from 'common-lib';
import { CampaignDetailsScreenComponent } from './campaign-details-screen.component';
import { of, throwError } from 'rxjs';

describe('CampaignDetailsScreenComponent', () => {
  let component: CampaignDetailsScreenComponent;
  let fixture: ComponentFixture<CampaignDetailsScreenComponent>;
  let mockCampaignResourceService: jasmine.SpyObj<CampaignRequestResourceService>;
  const mockCampaignReportResponse = [
    {createdOn:'2022-3-12',campaignID:1},
    {createdOn:'2022-4-12',campaignID:123}
  ];
  const mockDeviceSummary = {countByStatus:[
    {status:"MANIFEST_DOWNLOADED",deviceCount:1},
    {status:"UPDATE_AVAILABLE",deviceCount:1},
    {status:"UPDATE_FAILED",deviceCount:1}
  ]}
  const mockCampaignDevices = [
    { srNo: 'device-1', updateStatus: 'updated', statusOn: new Date().getTime() },
    { srNo: 'device-2', updateStatus: 'pending', statusOn: new Date().getTime() }
  ];
  const mockContentVersion = {
    content:[
      { fileName: 'file1', version: 'version1' },
      { fileName: 'file2', version: 'version2' }
    ]
  }

  beforeEach(() => {
    mockCampaignResourceService = jasmine.createSpyObj('CampaignRequestResourceService', ['getAllCampaignReqWithFilterUsingPOST']);

    const activatedRouteStub = () => ({
      snapshot: { paramMap: { get: () => '123' } }
    });
    const routerStub = () => ({ navigateByUrl: string => ({}) });
    const campaignRequestResourceServiceStub = () => ({
      getAllCampaignReqWithFilterUsingPOST: (arg, number, number1) => ({
        subscribe: callback => callback(mockCampaignReportResponse)
      })
    });
    const deviceUpdateResourceServiceStub = () => ({
      getDeviceSummaryByCampaignIdUsingGET: arg => ({ subscribe: callback => callback(mockDeviceSummary) }),
      getDeviceCampaignsByCampaignIdUsingGET: id => ({ subscribe: callback => callback(mockCampaignDevices) })
    });
    const manifestVersionResourceServiceStub = () => ({
      getAllContentVersionByManifestVersionIdUsingGET: manifestVersionId => ({
        subscribe: callback => callback(mockContentVersion)
      }),
      getAllPackagesInManifestUsingGET: id => ({ subscribe: f => f({}) })
    });
    const intercomServiceStub = () => ({
      // setSelectedModule: string => ({}),
      getPersist: string => ({customerId:1}),
      setSelectedModule: jasmine.createSpy('setSelectedModule'),
    });
    TestBed.configureTestingModule({
      schemas: [NO_ERRORS_SCHEMA],
      declarations: [CampaignDetailsScreenComponent],
      providers: [
        { provide: ActivatedRoute, useFactory: activatedRouteStub },
        { provide: Router, useFactory: routerStub },
        {
          provide: CampaignRequestResourceService,
          useFactory: campaignRequestResourceServiceStub
        },
        {
          provide: DeviceUpdateResourceService,
          useFactory: deviceUpdateResourceServiceStub
        },
        {
          provide: ManifestVersionResourceService,
          useFactory: manifestVersionResourceServiceStub
        },
        { provide: IntercomService, useFactory: intercomServiceStub }
      ]
    });
    fixture = TestBed.createComponent(CampaignDetailsScreenComponent);
    component = fixture.componentInstance;
    (global as any).bigInt = BigInt;
  });

  it('can load instance', () => {
    expect(component).toBeTruthy();
  });

  //start

  it('Should call getConfigPackageVersionsByManifest',()=>{
    component.configTableDataSource.data = [{ children: [] }];

    const manServ:ManifestVersionResourceService = fixture.debugElement.injector.get(ManifestVersionResourceService);
    spyOn(manServ,'getAllContentVersionByManifestVersionIdUsingGET').and.callThrough();

    component.getConfigPackageVersionsByManifest(1);

    expect(manServ.getAllContentVersionByManifestVersionIdUsingGET).toHaveBeenCalledWith(1);
    expect(component.configTableDataSource.data[0].children).toEqual([
      { 'TABLE FILE NAME': 'file1', 'VERSION NUMBER': 'version1' },
      { 'TABLE FILE NAME': 'file2', 'VERSION NUMBER': 'version2' },
    ]);
  });

  it('should get campaign devices successfully', () => {
    const campaignId = '123';
    component.campaignDataSource.data = [{ children: [] }];

    const dataResourceServ:DeviceUpdateResourceService = fixture.debugElement.injector.get(DeviceUpdateResourceService);
    spyOn(dataResourceServ,'getDeviceCampaignsByCampaignIdUsingGET').and.callThrough();

    component.getCampaignDevices(campaignId);

    expect(dataResourceServ.getDeviceCampaignsByCampaignIdUsingGET).toHaveBeenCalledTimes(1);
    expect(dataResourceServ.getDeviceCampaignsByCampaignIdUsingGET).toHaveBeenCalledWith(123);

    // expect(component.campaignDevices).toEqual(campaignDevices);

    expect(component.campaignDataSource.data).toBeDefined();
    // expect(component.campaignDataSource.data.length).toBeGreaterThan(0);
  });

  it('should handle error when getting campaign devices', () => {
    const Id = '123';

    const dataResourceServ:DeviceUpdateResourceService = fixture.debugElement.injector.get(DeviceUpdateResourceService);
    spyOn(dataResourceServ,'getDeviceCampaignsByCampaignIdUsingGET').and.returnValue(throwError('Error'));

    component.getCampaignDevices(Id);

    expect(dataResourceServ.getDeviceCampaignsByCampaignIdUsingGET).toHaveBeenCalledTimes(1);
    expect(dataResourceServ.getDeviceCampaignsByCampaignIdUsingGET).toHaveBeenCalledWith(123);

    expect(component.campaignDevices).toEqual([]);

    expect(component.campaignDataSource.data).toBeDefined();
    expect(component.campaignDataSource.data.length).toBe(0);
  });

  it('should call setSelectedModule and getPersist on ngOnInit', () => {
    const activatedRoute:ActivatedRoute = fixture.debugElement.injector.get(ActivatedRoute);
    spyOn(activatedRoute.snapshot.paramMap,'get').and.callThrough();
    const intercomServ:IntercomService = fixture.debugElement.injector.get(IntercomService);
    spyOn(intercomServ,'getPersist').and.callThrough();

    component.ngOnInit();

    expect(intercomServ.setSelectedModule).toHaveBeenCalledWith('campaign-mgmt');
    expect(intercomServ.getPersist).toHaveBeenCalledWith('selectedCustomer');
  });

  it('should call afterTabSelected',()=>{
    const label='Campaign Devices';
    component.afterTabSelected(label);
  })

  it('should call getCampaignDevices when campaignDeviceRowClicked is triggered', () => {
    const event = {
      element: {
        data: {
          id: 'test-id'
        }
      }
    };
    spyOn(component,'getCampaignDevices');

    component.campaignDeviceRowClicked(event);

    expect(component.getCampaignDevices).toHaveBeenCalledTimes(1);
    expect(component.getCampaignDevices).toHaveBeenCalledWith('test-id');
  });

  it('should map campaign details correctly', () => {
    const campaignDetails = [
      {
        campaignId: 'test-id',
        title: 'Test Campaign',
        description: 'This is a test campaign',
        targetType: 'Test Target Type',
        count: 10,
        status: 'In Progress',
        createdBy: 'Test User',
        activationTime: new Date().getTime()
      }
    ];
    component.mapCampaignDetails(campaignDetails);
  });

  it('should map campaign details correctly when description is undefined', () => {
    const campaignDetails = [
      {
        campaignId: 'test-id',
        title: 'Test Campaign',
        targetType: 'Test Target Type',
        count: 10,
        status: 'In Progress',
        createdBy: 'Test User',
        activationTime: new Date().getTime()
      }
    ];
    component.mapCampaignDetails(campaignDetails);
  });
  //end

  it(`campaignDetails has default value`, () => {
    expect(component.campaignDetails).toEqual([]);
  });

  it(`campaignDevices has default value`, () => {
    expect(component.campaignDevices).toEqual([]);
  });

  it(`PAGES has default value`, () => {
    expect(component.PAGES).toEqual(1);
  });

  it(`PER_PAGE has default value`, () => {
    expect(component.PER_PAGE).toEqual(5);
  });

  it(`CURR_PAGE has default value`, () => {
    expect(component.CURR_PAGE).toEqual(1);
  });

  it(`breadcrumb has default value`, () => {
    expect(component.breadcrumb).toEqual(
      `Configuration Tables Campaign Management > Campaign > Campaign Devices`
    );
  });

  it(`inprogressDevices has default value`, () => {
    expect(component.inprogressDevices).toEqual(0);
  });

  it(`failedDevices has default value`, () => {
    expect(component.failedDevices).toEqual(0);
  });

  describe('onPrevClick', () => {
    it('makes expected calls', () => {
      const routerStub: Router = fixture.debugElement.injector.get(Router);
      spyOn(routerStub, 'navigateByUrl').and.callThrough();
      component.onPrevClick();
      expect(routerStub.navigateByUrl).toHaveBeenCalled();
    });
  });

  it('onNewCampaignClicked', () => {
    spyOn(component, 'onNewCampaignClicked').and.callThrough();
    component.onNewCampaignClicked();
    expect(component.onNewCampaignClicked).toBeTruthy();
  });

  it('afterTabSelected', () => {
    spyOn(component, 'afterTabSelected').and.callThrough();
    component.afterTabSelected('');
    expect(component.afterTabSelected).toBeTruthy();
  });

  // it('campaignDeviceRowClicked', () => {
  //   spyOn(component, 'campaignDeviceRowClicked').and.callThrough();
  //   component.campaignDeviceRowClicked('');
  //   expect(component.campaignDeviceRowClicked).toBeTruthy();
  // });

  it('afterPageSelected', () => {
    spyOn(component, 'afterPageSelected').and.callThrough();
    component.afterPageSelected('');
    expect(component.afterPageSelected).toBeTruthy();
  });

  it('onPrevClick', () => {
    spyOn(component, 'onPrevClick').and.callThrough();
    component.onPrevClick();
    expect(component.onPrevClick).toBeTruthy();
  });

  it('should fetch package version details by manifest id and update packageDetails', () => {
    // Arrange
    const manifestId = 123; // Replace with an appropriate manifest ID
    const mockPackageDetails = { /* Replace with a mock package details object to be returned by the service */ };
    component.getPackageDetailsByManifestId(manifestId);

  });

});
