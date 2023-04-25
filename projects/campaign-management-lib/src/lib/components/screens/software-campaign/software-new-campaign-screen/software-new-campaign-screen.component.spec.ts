import { HttpClientTestingModule } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MAT_DIALOG_DATA, MatDialogModule } from '@angular/material/dialog';
import { RouterTestingModule } from '@angular/router/testing';
import { CampaignRequestResourceService, DeviceControllerService, DeviceGroupControllerService, DeviceTypeControllerService, PackageVersionResourceService } from 'api-lib';

import { SoftwareNewCampaignScreenComponent } from './software-new-campaign-screen.component';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { IntercomService } from 'projects/common-lib/src/lib/services/intercom.service';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { MatSnackBarModule } from '@angular/material/snack-bar';
//import { IntercomService } from 'common-lib';


describe('SoftwareNewCampaignScreenComponent', () => {
  let component: SoftwareNewCampaignScreenComponent;
  let fixture: ComponentFixture<SoftwareNewCampaignScreenComponent>;

  beforeEach(() => {
    const dialogDataStub = () => ({});
    const intercomServiceStub = () => ({
      getISub: string => ({ subscribe: f => f({}) })
    });
    TestBed.configureTestingModule({
      schemas: [NO_ERRORS_SCHEMA],
      declarations: [SoftwareNewCampaignScreenComponent],
      imports : [MatDialogModule,MatSnackBarModule , RouterTestingModule , HttpClientTestingModule ,BrowserAnimationsModule],
      providers: [{ provide: MAT_DIALOG_DATA, useFactory: dialogDataStub },CampaignRequestResourceService,
        { provide: IntercomService, useFactory: intercomServiceStub },DeviceGroupControllerService, PackageVersionResourceService, DeviceTypeControllerService , DeviceControllerService]
    });
    fixture = TestBed.createComponent(SoftwareNewCampaignScreenComponent);
    component = fixture.componentInstance;
  });

  // it('ngOnInit', () => {
  //   spyOn(component , 'ngOnInit').and.callThrough();
  //   typeof (component.openedElement = 'number');
  //   component.ngOnInit();
  //   expect(component.ngOnInit).toHaveBeenCalled();
  // });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  // it('ngAfterViewInit', () => {
  //   spyOn(component , 'ngAfterViewInit').and.callThrough();
  //   component.packageDataCount = 1;
  //   component.ngAfterViewInit();
  //   expect(component.ngAfterViewInit).toHaveBeenCalled();  
  // });

  it('afterColSelect', () => {
    spyOn(component , 'afterColSelect').and.callThrough();
    component.afterColSelect('');
    expect(component.afterColSelect).toHaveBeenCalled();  
  });

  it('changeView', () => {
    spyOn(component , 'changeView').and.callThrough();
    component.changeView('');
    expect(component.changeView).toHaveBeenCalled();  
  });

  it('ngOnInit', () => {
    spyOn(component , 'ngOnInit').and.callThrough();
    component.ngOnInit();
    expect(component.ngOnInit).toHaveBeenCalled();  
  });

  it('getActiveFaults', () => {
    spyOn(component , 'getActiveFaults').and.callThrough();
    component.getActiveFaults();
    expect(component.getActiveFaults).toHaveBeenCalled();  
  });

  it('changeRadioButton', () => {
    spyOn(component , 'changeRadioButton').and.callThrough();
    component.changeRadioButton('','');
    expect(component.changeRadioButton).toHaveBeenCalled();  
  });

  it('clickedRadioButton', () => {
    spyOn(component , 'clickedRadioButton').and.callThrough();
    component.clickedRadioButton('','');
    expect(component.clickedRadioButton).toHaveBeenCalled();  
  });

  it('createCampaign', () => {
    spyOn(component , 'createCampaign').and.callThrough();
    component.contentOptions.createBtn = 'Create Campaign';
    component.checkPageValidation()
    component.createCampaign();
    expect(component.createCampaign).toHaveBeenCalled(); 
  });

  it('goBack', () => {
    spyOn(component , 'goBack').and.callThrough();
    component.goBack();
    expect(component.goBack).toHaveBeenCalled();  
  });

  it('selectedTab', () => {
    spyOn(component , 'selectedTab').and.callThrough();
    component.selectedTab('');
    expect(component.selectedTab).toHaveBeenCalled();  
  });

  it('getAllPackages', () => {
    spyOn(component , 'getAllPackages').and.callThrough();
    component.getAllPackages();
    expect(component.getAllPackages).toHaveBeenCalled();  
  });

  it('getAllPackages', () => {
    spyOn(component , 'getAllPackages').and.callThrough();
    component.getAllPackages();
    expect(component.getAllPackages).toHaveBeenCalled();  
  });

  // it('afterSelectingDevice', () => {
  //   spyOn(component , 'afterSelectingDevice').and.callThrough();
  //   component.afterSelectingDevice('');
  //   expect(component.afterSelectingDevice).toHaveBeenCalled();  
  // });

  it('afterSelectingConnection', () => {
    spyOn(component , 'afterSelectingConnection').and.callThrough();
    component.afterSelectingConnection('');
    expect(component.afterSelectingConnection).toHaveBeenCalled();  
  });

  it('afterFaultSelection', () => {
    spyOn(component , 'afterFaultSelection').and.callThrough();
    component.afterFaultSelection('');
    expect(component.afterFaultSelection).toHaveBeenCalled();  
  });

  it('afterSelectingFaults', () => {
    spyOn(component , 'afterSelectingFaults').and.callThrough();
    component.afterSelectingFaults('');
    expect(component.afterSelectingFaults).toHaveBeenCalled();  
  });

  // it('afterSelectingOperationalStatus', () => {
  //   spyOn(component , 'afterSelectingOperationalStatus').and.callThrough();
  //   component.afterSelectingOperationalStatus('');
  //   expect(component.afterSelectingOperationalStatus).toHaveBeenCalled();  
  // });

  // it('afterSelectingDeviceType', () => {
  //   spyOn(component , 'afterSelectingDeviceType').and.callThrough();
  //   component.afterSelectingDeviceType('');
  //   expect(component.afterSelectingDeviceType).toHaveBeenCalled();  
  // });
});


