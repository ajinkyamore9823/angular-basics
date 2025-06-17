import { ComponentFixture, TestBed, fakeAsync } from '@angular/core/testing';
import { CreateSoftwareCampaignComponent } from './create-software-campaign.component';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ActivatedRoute, Router } from '@angular/router';
import { IntercomService } from 'common-lib/public-api';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import { CampaignDataResourceService } from 'api-lib-poc';
import { CampaignRequestResourceService } from 'api-lib-poc';
import { SimpleChanges } from '@angular/core';
import { of, throwError } from 'rxjs';
import { PopupComponent,TOASTER_TYPES } from "common-lib";

describe('CreateSoftwareCampaignComponent', () => {
  let component: CreateSoftwareCampaignComponent;
  let fixture: ComponentFixture<CreateSoftwareCampaignComponent>;
  let mockSnackBar: MatSnackBar;
  const mockRouter = jasmine.createSpyObj("Router", ["navigateByUrl"]);
  const mockIntercomService = jasmine.createSpyObj('IntercomService', ['getPersist','setSelectedModule']);
  const mockMatDialog = jasmine.createSpyObj('MatDialog', ['open','close']);
  const mockMatDialogRef = jasmine.createSpyObj('MatDialogRef',['close']);
  const mockCampaignRequestResourceService = jasmine.createSpyObj('CampaignRequestResourceService',["createFleetCampaignUsingPOST"]);

  beforeEach(async () => {  
    await TestBed.configureTestingModule({
      declarations: [ CreateSoftwareCampaignComponent ],
      providers: [
        { provide: MatSnackBar, useValue: mockSnackBar },
        { provide: Router, useValue: mockRouter },
        { provide: MatDialog, useValue: mockMatDialog },
        { provide: CampaignRequestResourceService , useValue: mockCampaignRequestResourceService},
        { provide: mockIntercomService, useValue: mockIntercomService},
        { provide: ActivatedRoute, useValue: {} },
        { provide: MatDialogRef, useValue: mockMatDialogRef }
      ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CreateSoftwareCampaignComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  }); 

  it('should initialize component properly', () => {
    mockIntercomService.getPersist.and.returnValue({ id:10});
    component.ngOnInit();
    expect(component.buttonClicked).toBeFalsy();
    expect(component.helpBoxOpen).toBeFalsy();
    // expect(mockIntercomService.getPersist).toHaveBeenCalledWith('selectedCustomer');
  });

  it('should initialize component properly when data is present and form is touched', () => {
    mockIntercomService.getPersist.and.returnValue({ id:10});
    spyOn(component,'onCreateCampaignClicked');
    component.data = true;
    component.formFieldsTouched = true;
    component.ngOnInit();
    expect(component.buttonClicked).toBeTruthy();
    expect(component.onCreateCampaignClicked).toHaveBeenCalled();
    // expect(mockIntercomService.getPersist).toHaveBeenCalledWith('selectedCustomer');
  });

  // it('should set campaignName if data is defined', () => {
  //   const changes: SimpleChanges = {
  //     data: {
  //       currentValue: {
  //         pkgTitle: 'Test Title',
  //         pkgVersion: '1.0'
  //       },
  //       previousValue: undefined,
  //       firstChange: true,
  //       isFirstChange: () => true
  //     }
  //   };


  //   component.data = {
  //         pkgTitle: 'Test Title',
  //         pkgVersion: '1.0'
  //     }
    
  //   component.ngOnChanges(changes);
  //   expect(component.campaignName).toBe('Test Title-1.0');
  // });


  it('should not update campaignName and binaryPackage if data is not present in changes', () => {
    const changes:SimpleChanges = {
      selectedDevicesCount: {
        currentValue: 5,
        previousValue: undefined,
        firstChange: false,
        isFirstChange: function (): boolean {
          throw new Error('Function not implemented.');
        }
      }
    };

    component.campaignName = 'Initial Campaign Name';
    component.binaryPackage = 'Initial Binary Package';

    component.ngOnChanges(changes);

    expect(component.campaignName).toEqual('Initial Campaign Name');
    expect(component.binaryPackage).toEqual('Initial Binary Package');
  });

  it('should not update selectedDevicesCount if it is not present in changes', () => {
    const changes:SimpleChanges = {
      selectedDevicesCount: {
        currentValue: 5,
        previousValue: undefined,
        firstChange: false,
        isFirstChange: function (): boolean {
          throw new Error('Function not implemented.');
        }
      }
    };

    component.data = {
      pkgTitle: 'Test Campaign'
    }
    component.selectedDevicesCount = 10;
    component.ngOnChanges(changes);
    expect(component.selectedDevicesCount).toEqual(5);
  });

  it('should update selectedDevicesCount and set campaignName and binaryPackage when changes occur', () => {
    const changes:SimpleChanges = {
      selectedDevicesCount: {
        currentValue: 5,
        previousValue: undefined,
        firstChange: false,
        isFirstChange: function (): boolean {
          throw new Error('Function not implemented.');
        }
      },
    };

    component.data = {
      pkgTitle: 'Test Campaign',
      fileUploadReqDTO: {
        fileName: 'TestFile.txt'
      }
    }

    component.ngOnChanges(changes);

    expect(component.selectedDevicesCount).toEqual(5);

    expect(component.campaignName).toEqual('Test Campaign');

    mockIntercomService.getPersist.and.returnValue({
      data: {
        fileUploadReqDTO: {
          fileName: 'TestFile.txt'
        }
      }
    });

    component.ngOnChanges(changes);

    // expect(component.binaryPackage).toEqual('TestFile.txt');
  });




  it('should call confirmCreateCampaign if validation passes', () => {
    spyOn(component, 'validate').and.returnValue(true);
    spyOn(component,'confirmCreateCampaign');
    component.data = { description: ''};
    component.description = 'Test description';
    component.onCreateCampaignClicked();

    expect(component.validate()).toBeTruthy();

    expect(component.confirmCreateCampaign).toHaveBeenCalled();
  });

  it('should navigate back to software list', () => {
    component.goBack();
    expect(mockRouter.navigateByUrl).toHaveBeenCalledWith('/screens/campaign-management/software-list');
  });


  it('should return false if campaign name is empty', () => {
    component.campaignName = '';
    component.errorTextCampaign = '';

    const result = component.validate();

    expect(result).toBeFalsy();
    expect(component.errorTextCampaign).toBe('Campaign name is a required field');
  });

  it('should return false if description is empty', () => {
    component.campaignName = 'Test Campaign';
    component.errorTextCampaign = '';
    component.description = '';
    component.errorText = '';

    const result = component.validate();

    expect(result).toBeFalsy();
    expect(component.errorText).toBe('Description is a required field');
  });

  it('should return true if campaign name and description are not empty', () => {
    component.campaignName = 'Test Campaign';
    component.errorTextCampaign = '';
    component.description = 'Test Description';
    component.errorText = '';

    const result = component.validate();

    expect(result).toBeTruthy();
  });


  it('should open dialog if validation succeeds and user confirms', () => {
    spyOn(component, 'validate').and.returnValue(true);
    const dialogRefSpy = jasmine.createSpyObj('MatDialogRef', ['afterClosed']);
    dialogRefSpy.afterClosed.and.returnValue(of({ data: 'success' }));
    mockMatDialog.open.and.returnValue(dialogRefSpy);

    component.confirmCreateCampaign();

    expect(mockMatDialog.open).toHaveBeenCalled();
    expect(dialogRefSpy.afterClosed).toHaveBeenCalled();
  });

  it('should not proceed with campaign creation if user cancels', () => {
    spyOn(component, 'validate').and.returnValue(true);
    const dialogRefSpy = jasmine.createSpyObj('MatDialogRef', ['afterClosed']);
    dialogRefSpy.afterClosed.and.returnValue(of({ data: 'cancel' }));
    mockMatDialog.open.and.returnValue(dialogRefSpy);

    component.confirmCreateCampaign();

    expect(mockMatDialog.open).toHaveBeenCalled();
    expect(dialogRefSpy.afterClosed).toHaveBeenCalled();
  });

  it('should limit the length of the textarea and set error text if exceeded', () => {
    const event = { target: { value: 'Lorem ipsum dolor sit amet' } };
    const maxLength = 10;
    const field = 'campaignName';
  
    component.limitTextarea(event, maxLength, field);

    expect(component[field]).toBe('Lorem ipsu');

    expect(component.errorTextCampaign).toBe(`Length of text cannot be more than ${maxLength}`);
  });

  it('should not set error text if length is within the limit', () => {
    const event = { target: { value: 'Short text' } };
    const maxLength = 20;
    const field = 'description';
  
    component.limitTextarea(event, maxLength, field);
    expect(component[field]).toBe('Short text');
    expect(component.errorText).toBe('');
  });

  it('should limit the length of the textarea and set error text if exceeded in decscription', () => {
    const event = { target: { value: 'Lorem ipsum dolor sit amet' } };
    const maxLength = 10;
    const field = 'description';
  
    component.limitTextarea(event, maxLength, field);

    expect(component[field]).toBe('Lorem ipsu');
    expect(component.errorText).toBe(`Length of text cannot be more than ${maxLength}`);
  });

  it('should not set error text if length is within the limit for campiign name', () => {
    const event = { target: { value: 'Lorem ipsum dolor sit amet' } };
    const maxLength = 50;
    const field = 'campaignName';
  
    component.limitTextarea(event, maxLength, field);

    expect(component[field]).toBe('Lorem ipsum dolor sit amet');

    expect(component.errorTextCampaign).toBe('');
  });

  // it('should create campaign successfully', () => {
  //   const mockPayload ={
  //     "activationTime": "2024-03-07T06:40:39.750Z",
  //     "batchCount": 1,
  //     "description": "new campaign on 7 March 2024",
  //     "deviceType": "TCU",
  //     "deviceTypeId": 1,
  //     "filterCriteria": "{\"vehicle_id\":{\"$in\":[1,2]}}",
  //     "pkgId": 1,
  //     "pkgTitle": "28501912_244870_Rover",
  //     "pkgVersion": "1.0.1",
  //     "title": "28501912_244870_Rover-1.0.1",
  //     "vehicleType": "BlueBirdSchoolBus2023",
  //     "vehicleTypeId": 1
  //   };
  //   mockCampaignRequestResourceService.createFleetCampaignUsingPOST.and.returnValue(of('success') as any);

  //   component.createCampaignUsingDevices(mockPayload);
  //   expect(mockMatDialog.open).toHaveBeenCalledWith(jasmine.any(Function), { data: { title: 'Creating Campaign', description: 'Please wait...', showLoading: true }, disableClose: true });
  //   mockMatDialog.close();
  // });





















  it('should create a campaign and navigate to the software list on success', () => {
    const payload = { /* your payload data */ };
    const loadingPopupRef = { close: jasmine.createSpy() };
    const successPopupRef = { close: jasmine.createSpy() };

    mockMatDialog.open.and.returnValue(loadingPopupRef);
    mockCampaignRequestResourceService.createFleetCampaignUsingPOST.and.returnValue(of({})); // Mock successful response

    component.createCampaignUsingDevices(payload);

    expect(mockMatDialog.open).toHaveBeenCalledWith(PopupComponent, jasmine.objectContaining({
      data: {
        title: "Creating Campaign",
        description: "Please wait...",
        showLoading: true,
        type: TOASTER_TYPES.LOADING
      },
      disableClose: true
    }));

    expect(mockCampaignRequestResourceService.createFleetCampaignUsingPOST).toHaveBeenCalledWith(payload);

    // Simulate successful response
    const successDialog = mockMatDialog.open(PopupComponent, jasmine.any(Object));
    expect(successDialog).toHaveBeenCalledWith(PopupComponent, jasmine.objectContaining({
      data: {
        title: "New Campaign Created",
        description: `New campaign has been created`,
        type: TOASTER_TYPES.SUCCESS
      },
    }));

    // Verify navigation
    setTimeout(() => {
      expect(localStorage.removeItem).toHaveBeenCalledWith("selectedPackageVersionId");
      expect(mockRouter.navigateByUrl).toHaveBeenCalledWith("screens/campaign-management/software-list");
      expect(loadingPopupRef.close).toHaveBeenCalled();
      expect(successPopupRef.close).toHaveBeenCalled();
    }, 600);
  });

  it('should handle error and display error message', () => {
    const payload = { /* your payload data */ };
    const loadingPopupRef = { close: jasmine.createSpy() };
    const errorPopupRef = { close: jasmine.createSpy() };

    mockMatDialog.open.and.returnValue(loadingPopupRef);
    mockCampaignRequestResourceService.createFleetCampaignUsingPOST.and.returnValue(throwError({ status: 403 })); // Mock error response

    component.createCampaignUsingDevices(payload);

    expect(loadingPopupRef.close).toHaveBeenCalled();

    const errorDialog = mockMatDialog.open(PopupComponent, jasmine.any(Object));
    // expect(errorDialog).toHaveBeenCalledWith(PopupComponent, jasmine.objectContaining({
    //   data: {
    //     title: "Access Denied",
    //     description: "Your current role doesn’t have permission to perform the respective action please contact the administrator.",
    //     type: TOASTER_TYPES.ERROR
    //   },
    // }));
  });
  
});
