import { ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { Router } from '@angular/router';
import { CampaignRequestResourceService } from 'api-lib';
import { PackageVersionResourceService } from 'api-lib';
import { IntercomService } from 'common-lib';
import { CampaignListScreenComponent } from './campaign-list-screen.component';
import { of } from 'rxjs';

describe('CampaignListScreenComponent', () => {
  let component: CampaignListScreenComponent;
  let fixture: ComponentFixture<CampaignListScreenComponent>;

  const mockCampaignData = [
    {createdOn:'2023-3-12',campaignId:1,title:'Mock Campaign',description:'desc',
      targetType:'target',count:3, status:"CREATED",createdBy:'Abhishek Jadhav'},
    {createdOn:'2023-4-12',campaignId:1,title:'Mock Campaign',description:null,
      targetType:'target',count:3, status:"CREATED",createdBy:'Abhishek Jadhav'},
    {createdOn:'2024-1-11',campaignId:1,title:'Mock Campaign',description:undefined,
      targetType:'target',count:3, status:"CREATED",createdBy:'Abhishek Jadhav'}
  ];
  const mockPackageVersionResponse = {
    content : 
    [
      {updatedOn:'2023-3-12',filename:'MockFile1',targetType:'target',activationTime:'2024-1-11',createdBy:'Abhishek Jadhav'},
      {updatedOn:'2022-3-12',filename:'MockFile2',targetType:'target',activationTime:'2023-1-11',createdBy:'Abhishek Jadhav'}
    ],
  }

  beforeEach(() => {
    const routerStub = () => ({ navigateByUrl: string => ({}) });
    const campaignRequestResourceServiceStub = () => ({
      getAllCampaignReqWithFilterUsingPOST: (arg, number, number1) => ({
        subscribe: callback => callback(mockCampaignData)
      })
    });
    const packageVersionResourceServiceStub = () => ({
      getPackageVersionBySearchCriteriaUsingPOST: (filterCriteria, selectedCustomerId,arg1,arg2, number, number1) => ({
        subscribe: callback => callback(mockPackageVersionResponse)
      })
    });
    const intercomServiceStub = () => ({
      getPersist: string => ({}),
      setSelectedModule: jasmine.createSpy('setSelectedModule'),
      getISub:()=>({ subscribe: (callback) => callback({customerId:1})})
    });
    TestBed.configureTestingModule({
      schemas: [NO_ERRORS_SCHEMA],
      declarations: [CampaignListScreenComponent],
      providers: [
        { provide: Router, useFactory: routerStub },
        {
          provide: CampaignRequestResourceService,
          useFactory: campaignRequestResourceServiceStub
        },
        {
          provide: PackageVersionResourceService,
          useFactory: packageVersionResourceServiceStub
        },
        { provide: IntercomService, useFactory: intercomServiceStub }
      ]
    });
    fixture = TestBed.createComponent(CampaignListScreenComponent);
    component = fixture.componentInstance;
    component.selectedCustomer = {customerId:1};
  });

  it('can load instance', () => {
    expect(component).toBeTruthy();
  });

  it('ngOnInit',()=>{
    component.mainContentOptions.tabs= ['Campaign'];
    spyOn(component,'getAllCampaigns');

    component.ngOnInit();

    expect(component.selectedCustomerId).toEqual(1);
    expect(component.activeSlide).toEqual('Campaign');
    expect(component.breadcrumb).toEqual("Configuration Tables Campaign Management > Campaign");
    expect(component.getAllCampaigns).toHaveBeenCalled();
  });

  it('should call getAllCampaigns when customerId is not null',()=>{
    component.selectedCustomer.customerId=1;
    component.getAllCampaigns();
  });

  it('should handle onNewCampaignClicked',()=>{
    const router:Router = fixture.debugElement.injector.get(Router);
    spyOn(router,'navigateByUrl').and.callThrough();

    component.onNewCampaignClicked();
    
    expect(router.navigateByUrl).toHaveBeenCalledWith("/screens/remote-software-management/new-campaign");
  });

  it('should handle If Campaign part of afterTabSelected',()=>{
    const label = "Campaign";
    component.campaignDataSource.data = [];
    spyOn(component,'getAllCampaigns');

    component.afterTabSelected(label)

    expect(component.getAllCampaigns).toHaveBeenCalled();
    expect(component.breadcrumb).toEqual("Configuration Tables Campaign Management > Campaign");
  });

  it('should handle else part of afterTabSelected',()=>{
    const label = "test";
    component.campaignDataSource.data = [];

    component.afterTabSelected(label)

    expect(component.breadcrumb).toEqual("Configuration Tables Campaign Management > Campaign");
  });
  
  it('should handle campaignRowClicked',()=>{
    const event = {
      element: {
        data: { id: 1 }
      }
    };
    component.campaignDataSource.data = [];
    const router:Router = fixture.debugElement.injector.get(Router);
    spyOn(router,'navigateByUrl').and.callThrough();

    component.campaignRowClicked(event);

        
    expect(router.navigateByUrl).toHaveBeenCalledWith(`/screens/remote-software-management/details/${event.element.data.id}`);
  });

  it('should handle getAllPackages',()=>{
    component.PAGES=1; 
    component.PER_PAGE=5;
    const packageVersionResourceService:PackageVersionResourceService = fixture.debugElement.injector.get(PackageVersionResourceService);
    spyOn(packageVersionResourceService,'getPackageVersionBySearchCriteriaUsingPOST').and.callThrough();

    component.getAllPackages();

    expect(packageVersionResourceService.getPackageVersionBySearchCriteriaUsingPOST).toHaveBeenCalled();
  });

  it('Should handle afterPageSelected',()=>{
    component.afterPageSelected(10);

    expect(component.CURR_PAGE).toEqual(10);
  });

  it('update Search Model when searchTerm present',()=>{
    component.campaignDetails = [{NAME:'Abhishek'},{NAME:'Abhijeet'}];
    component.updateSearchModel('Abhi','campaign');
    expect(component.filteredCampaignDataSource.length).toBe(2);

    component.packageDetails = [{NAME:'Abhishek'},{NAME:'Abhijeet'}];
    component.updateSearchModel('Abhi','package');
    expect(component.filteredPackageDataSource.length).toBe(2);
  });

  it('update Search Model when searchTerm is absent',()=>{
    component.campaignDetails = [{NAME:'Abhishek'},{NAME:'Abhijeet'}];
    component.updateSearchModel('','campaign');
    expect(component.filteredCampaignDataSource).toBe(undefined);

    component.packageDetails = [{NAME:'Abhishek'},{NAME:'Abhijeet'}];
    component.updateSearchModel('','package');
    expect(component.filteredPackageDataSource).toBe(undefined);
  });

});
