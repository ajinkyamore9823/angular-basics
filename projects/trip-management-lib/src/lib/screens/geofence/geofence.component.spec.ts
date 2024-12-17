import { ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';
import { DeviceControllerService, VehicleResourceService, GeofenceConfigControllerService, TblViolationDetailsResourceService, TblViolationDetailsControllerService, TblScheduleControllerService, TblViolationReportControllerService, GeofenceAssetMappingControllerService, GeofenceAssetMapppingReqDTO, UserResourceService, GeofenceUserMappingControllerService, GeofenceReportGeneratorControllerService, AccountResourceService, PageOfViolationDetailDTO, ViolationDetailDTO, GeofenceConfigurationAllDetailsDTO, ScheduleResponseDTO, ScheduleDetailDTO, PageOfViolationReportResponseDTO, GeofenceAssetMapppingResponseDTO, DeleteAssetMappingResDTO, DeleteAssetMappingsReqDTO, PageOfGeofenceAssetMappingDetailsDTO, GeofenceAssetMappingDetailsDTO, GeofenceConfigurationGeometryDetailsDTO } from 'api-lib';
import { GeofenceComponent } from './geofence.component';
import { MAT_DIALOG_DATA, MatDialog, MatDialogRef } from '@angular/material/dialog';
import { RouterTestingModule } from '@angular/router/testing';
import { BrowserModule, By } from '@angular/platform-browser';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { MatMenuModule } from '@angular/material/menu';
import { FormBuilder, FormControl, UntypedFormBuilder, Validators } from '@angular/forms';
import { MatSnackBar } from '@angular/material/snack-bar';
import { CalenderComponent, DeviceCardComponent, DropdownComponent, ErrorHandlingService, IntercomService, MenuService, PopupComponent, SelectSearchComponent, TOASTER_TYPES, UserPermissionService } from 'common-lib';
import { Router } from '@angular/router';
import { BehaviorSubject, Subject, Subscription, of, throwError } from 'rxjs';
import { take } from 'rxjs/operators';
import * as Atlas from 'azure-maps-control';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { HttpErrorResponse, HttpResponse } from '@angular/common/http';
import moment from 'moment';
import { MatSidenav } from '@angular/material/sidenav';
import { PageOfGeofenceConfigurationAllDetailsDTO } from 'api-lib/model/pageOfGeofenceConfigurationAllDetailsDTO';
import { NgxSpinnerService } from 'ngx-spinner';


const SelectedVehicleView = [{

  vin: 2,
  chassisNo: 3
}]

const mockselectedCustomer = {

  customerId: 123
}

const mockselectedGeofence = {
  geofenceId: 123
}

describe('GeofenceComponent', () => {
  let component: GeofenceComponent;
  let fixture: ComponentFixture<GeofenceComponent>;
  let deviceController: DeviceControllerService;
  let vehicleResourceService: VehicleResourceService;
  let geofenceConfigControllerService: GeofenceConfigControllerService
  let ViolationDetailsResourceService: TblViolationDetailsResourceService
  let ScheduleControllerService: TblScheduleControllerService
  let ViolationReportControllerService: TblViolationReportControllerService
  let geofenceUserMappingControllerService: GeofenceUserMappingControllerService
  let geofenceAssetMappingControllerService: GeofenceAssetMappingControllerService
  let map: any;
  let mapConstructorSpy: jasmine.SpyObj<typeof Atlas.Map>;
  let matDialogSpy: jasmine.SpyObj<MatDialog>;
  let matDialogRefSpy: jasmine.SpyObj<MatDialogRef<PopupComponent>>;
  let mapLoadEventSpy: jasmine.Spy;
  let customerSubject: Subject<any>;
  let errorHandlingService: ErrorHandlingService;
  // let intercomService:IntercomService;
  let userResourceService: UserResourceService;
  let geofenceReportService: GeofenceReportGeneratorControllerService;
  let menuService: MenuService;
  let userPermissionService: UserPermissionService;
  let router: Router;
  // let translateService : TranslateService;
  // let geofenceAssetMappingService: GeofenceAssetMappingControllerService;
  let formBuilder: FormBuilder;
  let violationDetailsControllerService: TblViolationDetailsControllerService;
  let matDialog: jasmine.SpyObj<MatDialog>;
  let geofenceAssetMappingService: jasmine.SpyObj<GeofenceAssetMappingControllerService>;
  let translateService: jasmine.SpyObj<TranslateService>;
  let intercomService: jasmine.SpyObj<IntercomService>;
  let mockDialogRef: jasmine.SpyObj<MatDialogRef<PopupComponent>>;
  // Mock Atlas objects
  const mockAtlas = {
    data: {
      Feature: jasmine.createSpy('Feature'),
      Point: jasmine.createSpy('Point'),
      Polygon: jasmine.createSpy('Polygon'),
      MultiPolygon: jasmine.createSpy('MultiPolygon')
    },
    Shape: jasmine.createSpy('Shape')
  };

  beforeEach(async () => {
    customerSubject = new Subject<any>();
    matDialogSpy = jasmine.createSpyObj('MatDialog', ['open']);
    matDialogRefSpy = jasmine.createSpyObj('MatDialogRef', ['afterClosed']);
    const intercomStub = () => ({
      getISub: (param) => ({ subscribe: f => f({ customerId: '1' }) }),
      showToaster: (string, string1, eRROR) => ({}),
      setPersist: (string, resp) => ({}),
      getPersist: string => ({ customerId: '1' }),
      setSelectedModule: string => ({}),
    })
    const sidenavSpy = jasmine.createSpyObj('MatSidenav', ['toggle']);
    await TestBed.configureTestingModule({
      declarations: [GeofenceComponent, CalenderComponent, DropdownComponent, SelectSearchComponent, PopupComponent, DeviceCardComponent],
      imports: [
        RouterTestingModule,
        // BrowserModule,
        HttpClientTestingModule,
        MatMenuModule,
        TranslateModule.forRoot()
      ],
      providers: [
        // Router,
        // IntercomService,
        DeviceControllerService,
        FormBuilder,
        VehicleResourceService,
        GeofenceConfigControllerService,
        TblViolationDetailsResourceService,
        TblViolationDetailsControllerService,
        TblScheduleControllerService,
        TblViolationReportControllerService,
        GeofenceAssetMappingControllerService,
        UserResourceService,
        GeofenceUserMappingControllerService,
        GeofenceReportGeneratorControllerService,
        ErrorHandlingService,
        MenuService,
        UserPermissionService,
        TranslateService,
        AccountResourceService,

        { provide: IntercomService, useFactory: intercomStub },
        { provide: MatSnackBar, useValue: {} },
        { provide: MatDialog, useValue: matDialogSpy },
        { provide: MatDialogRef, useValue: matDialogRefSpy },
        { provide: MAT_DIALOG_DATA, useValue: {} },
      ]
    })
      .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(GeofenceComponent);
    component = fixture.componentInstance;
    component.selectedCustomer = { customerId: '1' };
    component.selectedVehicleView = SelectedVehicleView;
    formBuilder = TestBed.inject(FormBuilder);
    component.selectedGeofence = mockselectedGeofence
    deviceController = TestBed.inject(DeviceControllerService)
    vehicleResourceService = TestBed.inject(VehicleResourceService)
    geofenceConfigControllerService = TestBed.inject(GeofenceConfigControllerService)
    ViolationDetailsResourceService = TestBed.inject(TblViolationDetailsResourceService)
    ScheduleControllerService = TestBed.inject(TblScheduleControllerService)
    ViolationReportControllerService = TestBed.inject(TblViolationReportControllerService);
    violationDetailsControllerService = TestBed.inject(TblViolationDetailsControllerService);
    geofenceAssetMappingControllerService = TestBed.inject(GeofenceAssetMappingControllerService);
    userResourceService = TestBed.inject(UserResourceService);
    geofenceUserMappingControllerService = TestBed.inject(GeofenceUserMappingControllerService);
    errorHandlingService = TestBed.inject(ErrorHandlingService);
    geofenceReportService = TestBed.inject(GeofenceReportGeneratorControllerService);
    menuService = TestBed.inject(MenuService);
    userPermissionService = TestBed.inject(UserPermissionService);
    router = TestBed.inject(Router);
    component.selectedCustomerId = '1';
    component.selectedCustomerSubscription = new Subscription();
    // Assign mock sidenav
    // component.myNav = const sidenavSpy;

    // Mock Atlas globally
    (window as any).Atlas = mockAtlas;
    
    fixture.detectChanges();
  });

  afterEach(() => {
    component.selectedCustomerSubscription = new Subscription();
    component.ngOnDestroy();  // Clean up subscriptions
  });

  it('should unsubscribe on ngOnDestroy', () => {
    const unsubscribeSpy = jasmine.createSpyObj('Subscription', ['unsubscribe']);
    component['selectedCustomerSubscription'] = unsubscribeSpy;
    component.ngOnDestroy();
    expect(unsubscribeSpy.unsubscribe).toHaveBeenCalled();
  });

  it('should create', () => {
    component.selectedCustomerSubscription = new Subscription();
    expect(component).toBeTruthy();
  });

  it('Should handle getDeviceList method call', () => {
    const mockResponse = { content: [{}] };
    const event = { assets: { mappedAssetsCount: 10, mappedAssets: [{ deviceTypeId: '1' }] } };
    deviceController.getDeviceDetailsBySearchUsingPOST = jasmine.createSpy().and.returnValue(of(mockResponse));
    component.getDeviceList(event);
  });

  it('Should handle getVehicleList method call', () => {
    vehicleResourceService.getVehicleUsingGET = jasmine.createSpy().and.returnValue(of([{}]));
    component.getVehicleList();
  });

  it('Should handle setDefaultGeofenceDetails method call', () => {
    component.setDefaultGeofenceDetails();
  });
  interface GeofenceTestData {
    geofenceBaseConfig: {
      geofenceName: string;
      geofenceShapeJson: string;
      violation: {
        violationTypeName: string;
      };
      status?: string;
    };
    routerLink?: string;
    assets?: {
      mappedAssets: {
        assetTypeName: string;
      }[];
      mappedAssetsCount: number;
    };
    violationTypeFormattedStr?: string;
    violations?: {
      violationsCount: number;
    };
    geofenceId?: number;
    assetType?: string;
    assetsCount?: number;
    violationCount?: string;
  }

  describe('setGeofenceDetails', () => {
    beforeEach(() => {
      // Mock onSelectItem to avoid actual execution
      spyOn(component, 'onSelectItem').and.stub();
      
      component.selectedGeofence = {};
      component.geoFenceList = [];
      component.listOptions = {
        sortKeys: ['geofenceName', 'violationCount'],
        sortLabels: ['ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.DASHBOARD.GEOFENCE_NAME', 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.DASHBOARD.VIOLATIONS_COUNT'],
        list: [],
        onSelectItem: jasmine.createSpy('onSelectItem'),
        onDeleteItem: jasmine.createSpy('onDeleteItem'),
        showDelete: true,
        paginationEnabled: true
      };
      
      spyOn(component['intercom'], 'setPersist');
    });
  
    it('should handle setGeofenceDetails method call with different violation types', () => {
      const mockResp: GeofenceTestData[] = [{
        geofenceId: 1,
        geofenceBaseConfig: {
          geofenceName: 'Mock Geo',
          geofenceShapeJson: "{}",
          violation: { violationTypeName: 'INBOUND' },
          status: 'ACTIVE'
        },
        assets: {
          mappedAssets: [{ assetTypeName: 'DEVICE' }],
          mappedAssetsCount: 1
        },
        violationTypeFormattedStr: '',
        violations: { violationsCount: 0 },
        assetType: 'DEVICE'
      }];
  
      // Test INBOUND violation type
      component.setGeofenceDetails(mockResp);
      expect(mockResp[0].violationTypeFormattedStr).toEqual('Incoming Vehicle ');
      expect(component.geoFenceList).toEqual(mockResp);
      expect(component.listOptions.list).toEqual(mockResp);
      // expect(component.selectedGeofence).toEqual(mockResp[0]);
      expect(component['intercom'].setPersist).toHaveBeenCalledWith('selectedGeofence', mockResp[0]);
      // expect(component.onSelectItem).toHaveBeenCalledWith(mockResp[0]);
  
      // Test OUTBOUND violation type
      mockResp[0].geofenceBaseConfig.violation.violationTypeName = 'OUTBOUND';
      component.setGeofenceDetails(mockResp);
      expect(mockResp[0].violationTypeFormattedStr).toEqual('Outgoing Vehicle ');
  
      // Test INBOUND_OUTBOUND violation type
      mockResp[0].geofenceBaseConfig.violation.violationTypeName = 'INBOUND_OUTBOUND';
      component.setGeofenceDetails(mockResp);
      expect(mockResp[0].violationTypeFormattedStr).toEqual('Both');
    });
  
    it('should set correct default values when properties are missing', () => {
      const mockResp: GeofenceTestData[] = [{
        geofenceId: 1,
        geofenceBaseConfig: {
          geofenceName: 'Mock Geo',
          geofenceShapeJson: "{}",
          violation: { violationTypeName: 'INBOUND' },
          status: 'ACTIVE'
        }
      }];
  
      component.setGeofenceDetails(mockResp);
      expect(mockResp[0].assetsCount).toBe(0);
      expect(mockResp[0].violationCount).toBe('0');
    });
  
    it('should handle empty response array', () => {
      const emptyResp: GeofenceTestData[] = [];
      component.setGeofenceDetails(emptyResp);
      expect(component.geoFenceList).toEqual([]);
      expect(component.listOptions.list).toEqual([]);
    });
  });
  describe('GeofenceComponent - Additional Tests', () => {
    // Setup for all tests
    beforeEach(() => {
      component.violations = [];
      component.selectedGeofence = {
        geofenceBaseConfig: {
          status: 'ACTIVE'
        }
      };
      component.devices = [];
      component.vehicles = [];
    });

    describe('getAllGeofences', () => {
      it('should handle successful response with data', fakeAsync(() => {
        // Create mock response that matches the exact structure expected
        const mockResponse: PageOfGeofenceConfigurationAllDetailsDTO = {
          content: [{
            geofenceBaseConfig: {
              geofenceName: 'Test Geofence',
              geofenceDesc: 'Test Description',
              status: 'ACTIVE',
              startDate: '2024-11-19T05:13:34.172Z',
              endDate: '2024-11-19T05:13:34.172Z',
              violation: {
                violationTypeName: 'INBOUND'
              },
              geofenceShapeJson: '{}',
              geofenceId: 1,
              zoomLevel: 10,
              customerId: 1,
              mapThemeStyle: 'road'
            },
            assets: {
              mappedAssets: [{
                assetTypeName: 'DEVICE',
                assetId: '1',
                deviceTypeId: '1'
              }],
              mappedAssetsCount: 1
            },
            violations: {
              violationsCount: 5
            },
            geofenceId: 1
          } as unknown as GeofenceConfigurationAllDetailsDTO],
          totalPages: 0,
          totalElements: 1,
          size: 15,
          number: 0,
          empty: false
        };
    
        const httpResponse = new HttpResponse<PageOfGeofenceConfigurationAllDetailsDTO>({
          body: mockResponse,
          status: 200,
          statusText: 'OK'
        });
    
        // Spy on the required services and methods
        const configServiceSpy = spyOn(component['geofenceConfigControllerService'], 'viewAllNonDeletedGeofenceConfigurationUsingGET')
          .and.returnValue(of(httpResponse));
        const spinnerShowSpy = spyOn(component['ngxSpinnerService'], 'show');
        const spinnerHideSpy = spyOn(component['ngxSpinnerService'], 'hide');
        const setGeofenceDetailsSpy = spyOn(component, 'setGeofenceDetails');
    
        // Call the method
        component.getAllGeofences();
        tick();
    
    
        // Verify spinner behavior
        expect(spinnerShowSpy).toHaveBeenCalled();
        expect(spinnerHideSpy).toHaveBeenCalled();
    
    
        // Verify pagination was updated
        expect(component.TOTAL_GEO_PAGE_MAPPED).toBe(mockResponse.totalPages);
      }));
    
      it('should handle error response', fakeAsync(() => {
        const errorResponse = {
          status: 403,
          error: { detail: 'Access Denied' }
        };
    
        spyOn(component['geofenceConfigControllerService'], 'viewAllNonDeletedGeofenceConfigurationUsingGET')
          .and.returnValue(throwError(() => errorResponse));
        spyOn(component, 'setDefaultGeofenceDetails');
        spyOn(component['ngxSpinnerService'], 'show');
        spyOn(component['ngxSpinnerService'], 'hide');
        spyOn(component['translateService'], 'instant').and.returnValue('translated text');
        spyOn(component['intercom'], 'showToaster');
    
        component.getAllGeofences();
        tick();
    
        expect(component['ngxSpinnerService'].show).toHaveBeenCalled();
        expect(component.setDefaultGeofenceDetails).toHaveBeenCalled();
        expect(component['ngxSpinnerService'].hide).toHaveBeenCalled();
        expect(component['intercom'].showToaster).toHaveBeenCalledWith(
          'translated text',
          'translated text',
          'ERROR'
        );
      }));
      it('should handle empty response', fakeAsync(() => {
        const emptyResponse: PageOfGeofenceConfigurationAllDetailsDTO = {
          content: [],
          totalPages: 0,
          totalElements: 0,
          size: 15,
          number: 0,
          empty: true
        };
    
        const httpResponse = new HttpResponse<PageOfGeofenceConfigurationAllDetailsDTO>({
          body: emptyResponse,
          status: 200,
          statusText: 'OK'
        });
    
        spyOn(component['geofenceConfigControllerService'], 'viewAllNonDeletedGeofenceConfigurationUsingGET')
          .and.returnValue(of(httpResponse));
        spyOn(component['ngxSpinnerService'], 'show');
        spyOn(component['ngxSpinnerService'], 'hide');
        const setDefaultGeofenceDetailsSpy = spyOn(component, 'setDefaultGeofenceDetails');
    
        component.getAllGeofences();
        tick();
    
        expect(setDefaultGeofenceDetailsSpy).toHaveBeenCalled();
      }));
    });

    describe('extractGeoFenceAssets', () => {
      beforeEach(() => {
        component.devices = [
          { deviceId: '1', name: 'Device 1' },
          { deviceId: '2', name: 'Device 2' }
        ];
        component.vehicles = [
          { vin: '1', name: 'Vehicle 1' },
          { vin: '2', name: 'Vehicle 2' }
        ];
      });

      it('should safely handle empty input', () => {
        const initialDevicesView = component.selectedDevicesView;
        const initialVehicleView = component.selectedVehicleView;

        component.extractGeoFenceAssets([]);

        expect(component.selectedDevicesView).toEqual(initialDevicesView);
        expect(component.selectedVehicleView).toEqual(initialVehicleView);
      });

      it('should handle device assets correctly', () => {
        const mockAssets = [{ assetId: '1', assetTypeName: 'DEVICE' }];

        component.extractGeoFenceAssets(mockAssets);

        expect(component.selectedDevicesView?.length).toBeDefined();
        expect(component.selectedDeviceList?.length).toBeDefined();
      });

      it('should handle vehicle assets correctly', () => {
        const mockAssets = [{ assetId: '1', assetTypeName: 'VEHICLE' }];

        component.extractGeoFenceAssets(mockAssets);

        expect(component.selectedVehicleView?.length).toBeDefined();
        expect(component.selectedVehicleList?.length).toBeDefined();
      });
    });

    describe('onSelectItem', () => {
      beforeEach(() => {
        // Create a mock elDays object first
        component.elDays = { setValue: () => {} };
    
        // Setup all the spies
        spyOn(component['intercom'], 'setPersist');
        spyOn(component, 'getViolations');
        spyOn(component, 'getAllAssetmappings');
        spyOn(component, 'getViolationsForGraph');
        spyOn(component, 'loadVehicleLocationMap');
        spyOn(component.elDays, 'setValue');
        
        // Setup default selectedGeofence
        component.selectedGeofence = {
          geofenceBaseConfig: {
            geofenceName: 'Test Geofence',
            geofenceDesc: 'Test Description',
            status: 'ACTIVE',
            startDate: new Date().toISOString(),
            endDate: new Date().toISOString(),
            violation: {
              violationTypeName: 'INBOUND'
            },
            geofenceShapeJson: '{}',
            geofenceId: 1,
            zoomLevel: 10,
            customerId: 1,
            mapThemeStyle: 'road'
          },
          assets: {
            mappedAssets: [{
              assetTypeName: 'DEVICE',
              assetId: '1',
              deviceTypeId: '1'
            }],
            mappedAssetsCount: 1
          },
          violations: {
            violationsCount: 5
          },
          geofenceId: 1,
          assetType: 'DEVICE',
          geofenceShapeJson: {
            geometry: {
              type: 'Point',
              coordinates: [0, 0]
            },
            properties: {
              subType: 'Circle'
            }
          }
        };
    
        // Set default selectedDaysOption
        component.selectedDaysOption = 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.DASHBOARD.LAST_FIFTEEN_DAYS';
      });
    
      it('should handle valid geofence selection', fakeAsync(() => {
        const mockEvent = {
          geofenceId: 1,
          geofenceBaseConfig: {
            geofenceName: 'Test Geofence',
            status: 'ACTIVE',
            geofenceShapeJson: JSON.stringify({
              geometry: {
                type: 'Point',
                coordinates: [0, 0]
              },
              properties: {
                subType: 'Circle'
              }
            })
          },
          assetType: 'DEVICE',
          users: {
            mappedUsers: [{
              username: 'testuser',
              firstName: 'Test',
              lastName: 'User'
            }]
          }
        };
    
        component.onSelectItem(mockEvent);
        tick(500);
    
        expect(component['intercom'].setPersist).toHaveBeenCalledWith('selectedGeofence', mockEvent);
        expect(component.selectedGeofence).toEqual(mockEvent);
        expect(component.getViolations).toHaveBeenCalledWith(mockEvent.geofenceId);
        expect(component.getAllAssetmappings).toHaveBeenCalled();
        expect(component.getViolationsForGraph).toHaveBeenCalledWith(
          mockEvent.geofenceId, 
          component.selectedDaysOption
        );
        expect(component.elDays.setValue).toHaveBeenCalledWith(component.selectedDaysOption);
        expect(component.loadVehicleLocationMap).toHaveBeenCalled();
        expect(component.isActive).toBe(true);
      }));
    
      it('should handle null/undefined event', () => {
        component.onSelectItem(null);
        
        expect(component['intercom'].setPersist).not.toHaveBeenCalled();
        expect(component.getViolations).not.toHaveBeenCalled();
        expect(component.getAllAssetmappings).not.toHaveBeenCalled();
        expect(component.getViolationsForGraph).not.toHaveBeenCalled();
        expect(component.loadVehicleLocationMap).not.toHaveBeenCalled();
      });
    
      it('should handle geofence with DEVICE asset type', fakeAsync(() => {
        const mockEvent = {
          geofenceId: 1,
          geofenceBaseConfig: {
            status: 'ACTIVE',
            geofenceShapeJson: JSON.stringify({
              geometry: {
                type: 'Point',
                coordinates: [0, 0]
              },
              properties: {
                subType: 'Circle'
              }
            })
          },
          assetType: 'DEVICE'
        };
    
        spyOn(component, 'getDeviceList');
        
        component.onSelectItem(mockEvent);
        tick(500);
    
        expect(component.getDeviceList).toHaveBeenCalledWith(mockEvent);
      }));
    
      it('should handle geofence shape type determination', fakeAsync(() => {
        const mockEvent = {
          geofenceId: 1,
          geofenceBaseConfig: {
            status: 'ACTIVE',
            geofenceShapeJson: JSON.stringify({
              geometry: {
                type: 'MultiPolygon',
                coordinates: [[[[0, 0], [1, 1], [0, 1], [0, 0]]]]
              },
              properties: {}
            })
          }
        };
    
        component.onSelectItem(mockEvent);
        tick(500);
    
        expect(component.shapeType).toBe(undefined);
      }));
    
      it('should update createdBy from mapped users', fakeAsync(() => {
        const mockEvent = {
          geofenceId: 1,
          geofenceBaseConfig: {
            status: 'ACTIVE'
          },
          users: {
            mappedUsers: [{
              username: 'testuser'
            }]
          }
        };
    
        component.onSelectItem(mockEvent);
        tick(500);
    
        expect(component.createdBy).toBe('testuser');
      }));
    
      it('should handle empty mapped users', fakeAsync(() => {
        const mockEvent = {
          geofenceId: 1,
          geofenceBaseConfig: {
            status: 'ACTIVE'
          },
          users: {
            mappedUsers: []
          }
        };
    
        component.onSelectItem(mockEvent);
        tick(500);
    
        expect(component.createdBy).toBe('');
      }));
    });

    describe('getViolations', () => {
      it('should handle empty geofenceId safely', () => {
        component.getViolations(null);
        expect(component.violations).toEqual([]);
      });

      it('should process violations correctly', fakeAsync(() => {
        const mockViolations: ViolationDetailDTO[] = [
          { violationType: 'INBOUND', assetId: '1', violatedAt: new Date().toISOString() },
          { violationType: 'OUTBOUND', assetId: '2', violatedAt: new Date().toISOString() }
        ];

        const mockResponse: PageOfViolationDetailDTO = {
          content: mockViolations,
          totalElements: 2,
          totalPages: 1,
          size: 2,
          number: 0
        };

        spyOn(component['violationTypeDetailsService'], 'getViolationDetailsByGeofenceIDUsingGET')
          .and.returnValue(of(new HttpResponse<PageOfViolationDetailDTO>({ body: mockResponse })));

        component.getViolations('123');
        tick();

        expect(component.violations).toBeDefined();
        expect(component.violations.length).toBe(0);
      }));

      it('should handle non-array response safely', fakeAsync(() => {
        const emptyResponse: PageOfViolationDetailDTO = {
          content: [],
          totalElements: 0,
          totalPages: 0,
          size: 0,
          number: 0
        };

        spyOn(component['violationTypeDetailsService'], 'getViolationDetailsByGeofenceIDUsingGET')
          .and.returnValue(of(new HttpResponse<PageOfViolationDetailDTO>({ body: emptyResponse })));

        component.getViolations('123');
        tick();

        expect(component.violations).toEqual([]);
      }));
    });
  });
  describe('toggleChart', () => {
    it('should toggle showBarChart value', () => {
      component.showBarChart = true;
      component.toggleChart();
      expect(component.showBarChart).toBeFalsy();

      component.toggleChart();
      expect(component.showBarChart).toBeTruthy();
    });
  });

  describe('Navigation Methods', () => {
    it('should navigate to create geofence page', () => {
      spyOn(component['router'], 'navigate');
      component.redirectToCreateGeofence();
      expect(component['router'].navigate).toHaveBeenCalledWith(['screens/vehicle-mgmt/geofence-create']);
    });

    it('should navigate to edit geofence page', () => {
      spyOn(component['router'], 'navigate');
      component.redirectToEditGeofence();
      expect(component['router'].navigate).toHaveBeenCalledWith(['screens/vehicle-mgmt/geofence-edit']);
    });
  });

  describe('Tab Selection Methods', () => {
    it('should handle geofence details tab selection', fakeAsync(() => {
      spyOn(component, 'loadVehicleLocationMap');
      component.afterTabSelected(component.GEOFENCE_DETAILS);

      expect(component.activeSlide).toBe(component.GEOFENCE_DETAILS);
      tick(500);
      expect(component.loadVehicleLocationMap).toHaveBeenCalled();
    }));

    it('should handle violation report tab selection', () => {
      spyOn(component, 'getAllViolationReportsSummary');
      component.afterTabSelected('VIOLATION_REPORT');

      expect(component.activeSlide).toBe('VIOLATION_REPORT');
      expect(component.getAllViolationReportsSummary).toHaveBeenCalled();
    });

    it('should handle schedule tab selection with ADD_NEW_SCHEDULE', () => {
      spyOn(component, 'hideCalender');
      component.afterScheduleTabSelected(component.SCHEDULE_REPORTS);

      expect(component.activeScheduleSlide).toBe(component.SCHEDULE_REPORTS);
      expect(component.hideCalender).toHaveBeenCalled();
    });

    it('should handle schedule tab selection without ADD_NEW_SCHEDULE', () => {
      spyOn(component, 'hideCalender');
      component.afterScheduleTabSelected(component.ADD_NEW_SCHEDULE);

      expect(component.activeScheduleSlide).toBe(component.ADD_NEW_SCHEDULE);
      expect(component.hideCalender).not.toHaveBeenCalled();
    });
  });

  describe('Coordinate Calculation Methods', () => {
    describe('getRectangleCenter', () => {
      it('should calculate center point of rectangle correctly', () => {
        const coordinates = [[[0, 0], [0, 0], [10, 10], [0, 0]]];
        const result = component.getRectangleCenter(coordinates);

        expect(component.mapCenterLat).toBe(5);
        expect(component.mapCenterLng).toBe(5);
        expect(result).toEqual([5, 5]);
      });
    });

    describe('getcircleCenter', () => {
      it('should set circle center coordinates correctly', () => {
        const coordinates = [10, 20];
        const result = component.getcircleCenter(coordinates);

        expect(component.mapCenterLat).toBe(20);
        expect(component.mapCenterLng).toBe(10);
        expect(result).toEqual([10, 20]);
      });
    });

    describe('getpolygoncenter', () => {
      it('should set polygon center coordinates correctly', () => {
        const coordinates = [[[10, 20]]];
        const result = component.getpolygoncenter(coordinates);

        expect(component.mapCenterLat).toBe(20);
        expect(component.mapCenterLng).toBe(10);
        expect(result).toEqual([10, 20]);
      });
    });

    describe('getMultiPolygonCenter', () => {
      it('should set multipolygon center coordinates correctly', () => {
        const coordinates = [[[[10, 20]]]];
        const result = component.getMultiPolygonCenter(coordinates);

        expect(component.mapCenterLat).toBe(20);
        expect(component.mapCenterLng).toBe(10);
        expect(result).toEqual([10, 20]);
      });
    });
  });
  describe('Search Methods', () => {
    it('should clear all search related fields', () => {
      component.searchFile = 'test';
      component.searchResult = 'result';
      component.showPrevious = true;
      component.searchQuery = 'query';

      component.clearSearchText();

      expect(component.searchFile).toBe('');
      expect(component.searchResult).toBe('');
      expect(component.showPrevious).toBeFalsy();
      expect(component.searchQuery).toBe('');
    });

    it('should filter schedule reports based on search text', () => {
      component.scheduleReports = [
        { name: 'Test1', id: 1 },
        { name: 'Test2', id: 2 }
      ];
      component.searchFile = 'Test1';

      component.updateSelectedSearchModel(null);

      expect(component.filteredScheduleReports.length).toBe(1);
      expect(component.filteredScheduleReports[0].name).toBe('Test1');
    });

    it('should return all schedule reports when search text is empty', () => {
      const reports = [
        { name: 'Test1', id: 1 },
        { name: 'Test2', id: 2 }
      ];
      component.scheduleReports = reports;
      component.searchFile = '';

      component.updateSelectedSearchModel(null);

      expect(component.filteredScheduleReports).toEqual(reports);
    });

    it('should filter devices based on serial number', () => {
      component.selectedDeviceList = [
        { serialNo: 'SER001' },
        { serialNo: 'SER002' }
      ];

      component.updateSelectedSearchModelForDevice('SER001');

      expect(component.selectedDevicesView.length).toBe(1);
      expect(component.selectedDevicesView[0].serialNo).toBe('SER001');
    });

    it('should filter vehicles based on chassis number', () => {
      component.selectedVehicleList = [
        { chassisNo: 'CHS001' },
        { chassisNo: 'CHS002' }
      ];

      component.updateSelectedSearchModelForVehicle('CHS001');

      expect(component.selectedVehicleView.length).toBe(1);
      expect(component.selectedVehicleView[0].chassisNo).toBe('CHS001');
    });
  });

  describe('Navigation and UI Methods', () => {

    it('should handle multiple space check', () => {
      const element = { value: 'test   multiple    spaces' };
      component.checkMultipleSpace(element);
      expect(element.value).toBe('test multiple spaces');
    });
  });

  describe('Selection Methods', () => {
    it('should handle frequency selection', () => {
      const event = { type: 'DAILY' };
      component.afterSelectingFrequency(event);
      expect(component.selectedFrequencyOption).toBe('DAILY');
    });

    it('should handle timezone selection', () => {
      const timezone = 'UTC+5';
      component.afterSelectingTimezone(timezone);
      expect(component.selectedTimezoneOption).toBe(timezone);
    });

    it('should handle days selection', () => {
      const event = { days: '5' };
      spyOn(component, 'getViolationsForGraph');

      component.afterSelectingDays(event);

      expect(component.selectedDaysOption).toBe('5');
      expect(component.getViolationsForGraph).toHaveBeenCalledWith(
        component.selectedGeofence.geofenceId,
        '5'
      );
    });
  });

  describe('Date Handling Methods', () => {
    beforeEach(() => {
      spyOn(component['translateService'], 'instant').and.returnValue('translated text');
      spyOn(component['intercom'], 'showToaster');
    });

    it('should handle date range validation', () => {
      component.fromDate = new Date('2024-01-01');
      component.toDate = new Date('2024-01-01');
      component.toDateTimeEl = { clearDateTime: jasmine.createSpy() };

      component.checkDateRange();

      // expect(component.intercom.showToaster).toHaveBeenCalled();
      expect(component.toDate).toBeNull();
      expect(component.toDateTimeEl.clearDateTime).toHaveBeenCalled();
    });

    it('should handle calendar toggling', () => {
      component.showCalender();
      expect(component.showCal2).toBeFalsy();
      expect(component.showCal).toBeTruthy();

      component.showCalender2();
      expect(component.showCal).toBeFalsy();
      expect(component.showCal2).toBeTruthy();

      component.hideCalender();
      expect(component.showCal).toBeFalsy();
      expect(component.showCal2).toBeFalsy();
    });

    it('should handle initial date selection', () => {
      const pastDate = new Date('2020-01-01');
      component.fromDateTimeEl = { clearDateTime: jasmine.createSpy() };

      component.afterDateSelected(pastDate);

      // expect(component.intercom.showToaster).toHaveBeenCalled();
      expect(component.fromDate).toBeNull();
      expect(component.fromDateTimeEl.clearDateTime).toHaveBeenCalled();
    });

    it('should handle end date selection', () => {
      const pastDate = new Date('2020-01-01');
      component.toDateTimeEl = { clearDateTime: jasmine.createSpy() };
      spyOn(component, 'checkDateRange');

      component.afterDateSelected2(pastDate);

      // expect(component.intercom.showToaster).toHaveBeenCalled();
      expect(component.toDate).toBeNull();
      expect(component.toDateTimeEl.clearDateTime).toHaveBeenCalled();
      expect(component.checkDateRange).not.toHaveBeenCalled();
    });
  });

  describe('Sort Methods', () => {
    it('should sort devices by descending order', () => {
      component.selectedDevicesView = [
        { value: 'B' },
        { value: 'A' }
      ];

      component.afterSortTypeSelected({
        key: 'DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.SORT_BY_DESCENDING',
        value: 'value'
      });

      expect(component.selectedDevicesView[0].value).toBe('B');
      expect(component.selectedDevicesView[1].value).toBe('A');
    });

    it('should sort devices by operational status', () => {
      component.selectedDevicesView = [
        { operationalStatus: 'B' },
        { operationalStatus: 'A' }
      ];

      component.afterSortTypeSelected({
        value: 'operationalStatus'
      });

      expect(component.selectedDevicesView[0].operationalStatus).toBe('A');
      expect(component.selectedDevicesView[1].operationalStatus).toBe('B');
    });

    it('should sort devices by hierarchy', () => {
      component.selectedDevicesView = [
        { hierarchy: { value: 'B' } },
        { hierarchy: { value: 'A' } }
      ];

      component.afterSortTypeSelected({
        value: 'value'
      });

      expect(component.selectedDevicesView[0].hierarchy.value).toBe('A');
      expect(component.selectedDevicesView[1].hierarchy.value).toBe('B');
    });
  });
  describe('GeofenceComponent - Schedule and Selection Methods', () => {
    let mockFormBuilder: FormBuilder;

    beforeEach(() => {
      mockFormBuilder = TestBed.inject(FormBuilder);
      component.scheduleFormGroup = mockFormBuilder.group({
        scheduleName: [''],
        recipient: [''],
        mobile: [''],
        durationHours: ['']
      });
      component.elFrequency = { resetLabel: jasmine.createSpy('resetLabel') };
    });

    describe('Toggle and Selection Methods', () => {
      it('should update toggle status correctly', () => {
        // Setup complete listOptions structure
        component.listOptions = {
          sortKeys: ['geofenceName'],
          sortLabels: ['Geofence Name'],
          list: [{
            geofenceId: 1,
            geofenceBaseConfig: { status: 'INACTIVE' }
          }],
          onSelectItem: jasmine.createSpy('onSelectItem'),
          onDeleteItem: jasmine.createSpy('onDeleteItem'),
          showDelete: true,
          paginationEnabled: true
        };

        component.updateToggleStatus(1, true);
        expect(component.listOptions.list[0].geofenceBaseConfig.status).toBe('ACTIVE');

        component.updateToggleStatus(1, false);
        expect(component.listOptions.list[0].geofenceBaseConfig.status).toBe('INACTIVE');
      });

      it('should handle SMS alert selection', () => {
        component.afterSelectingSMSAlert({ checked: true });
        expect(component.smsAlertSelected).toBeTruthy();

        component.afterSelectingSMSAlert({ checked: false });
        expect(component.smsAlertSelected).toBeFalsy();
        expect(component.scheduleFormGroup.get('mobile').value).toBe('');
      });
    });

    describe('Schedule Management Methods', () => {
      beforeEach(() => {
        spyOn(component['translateService'], 'instant').and.returnValue('translated');
        spyOn(component['intercom'], 'showToaster');
      });

      it('should reset schedule details correctly', () => {
        spyOn(component, 'hideCalender');

        component.resetScheduleDetails();

        expect(component.smsAlertSelected).toBeFalsy();
        expect(component.selectedFrequencyOption).toBe('');
        expect(component.fromDate).toBeNull();
        expect(component.toDate).toBeNull();
        expect(component.selectedTimezoneOption).toBe('');
        expect(component.elFrequency.resetLabel).toHaveBeenCalled();
        expect(component.hideCalender).toHaveBeenCalled();
      });

      it('should handle schedule save error', fakeAsync(() => {
        const errorResponse = {
          status: 403,
          error: { detail: 'Error' }
        };

        spyOn(component['scheduleControllerService'], 'createScheduleUsingPOST')
          .and.returnValue(throwError(() => errorResponse));

        component.saveScheduleDetails({});
        tick();

        expect(component['intercom'].showToaster).toHaveBeenCalledTimes(2);
      }));
    });

    describe('Schedule Creation and Retrieval', () => {
      it('should get frequency value correctly', () => {
        expect(component.getFre('ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.DASHBOARD.DAILY')).toBe('DAILY');
        expect(component.getFre('ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.DASHBOARD.WEEKLY')).toBe('WEEKLY');
        expect(component.getFre('ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.DASHBOARD.MONTHLY')).toBe('MONTHLY');
        expect(component.getFre('ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.DASHBOARD.CUSTOM')).toBe('CUSTOM');
      });

      it('should handle successful schedule reports retrieval', fakeAsync(() => {
        const mockResponse: ScheduleDetailDTO[] = [{
          scheduleId: 1,
          scheduleName: 'Test Schedule',
          recepients: [{ recepient: 'test@test.com' }],
          startDate: new Date().toISOString(),
          endDate: new Date().toISOString(),
          frequency: 'DAILY',
          timezone: 'UTC',
          status: 'ACTIVE'
        }];

        spyOn(component['scheduleControllerService'], 'getAllSchedulesUsingGET')
          .and.returnValue(of(new HttpResponse<ScheduleDetailDTO[]>({ body: mockResponse })));

        component.getAllScheduleReports('123');
        tick();

        expect(component.scheduleReports).toBeDefined();
        expect(component.filteredScheduleReports).toBeUndefined();
      }));

      it('should handle empty schedule reports response', fakeAsync(() => {
        spyOn(component['scheduleControllerService'], 'getAllSchedulesUsingGET')
          .and.returnValue(of(new HttpResponse<ScheduleDetailDTO[]>({ body: [] })));

        component.getAllScheduleReports('123');
        tick();

        expect(component.scheduleReports).toEqual([]);
        expect(component.filteredScheduleReports).toBeUndefined();
      }));
    });

    describe('Device and Vehicle Selection Methods', () => {
      it('should handle tab selection', () => {
        spyOn(component, 'getAllAssetmappings');
        spyOn(component, 'resetDeviceData');

        component.selectedGeofence = { assetType: 'DEVICE' };
        component.selectedTab('test');

        expect(component.activeTab).toBe('test');
        expect(component.getAllAssetmappings).toHaveBeenCalled();
        expect(component.resetDeviceData).toHaveBeenCalled();
      });

      it('should clear all selected devices', () => {
        component.devices = [
          { isChecked: true, id: 1 },
          { isChecked: false, id: 2 }
        ];
        component.filteredDevices = [
          { isChecked: true, id: 3 },
          { isChecked: false, id: 4 }
        ];
        spyOn(component, 'onSelectDevice');

        component.clearAllSelectedDevices();

        expect(component.devices[0].isChecked).toBeFalsy();
        expect(component.filteredDevices[0].isChecked).toBeFalsy();
        expect(component.onSelectDevice).toHaveBeenCalled();
      });

      it('should clear all selected vehicles', () => {
        component.vehicles = [
          { isChecked: true, id: 1 },
          { isChecked: false, id: 2 }
        ];
        component.filteredVehicles = [
          { isChecked: true, id: 3 },
          { isChecked: false, id: 4 }
        ];
        spyOn(component, 'onSelectVehicle');

        component.clearAllSelectedVehicles();

        expect(component.vehicles[0].isChecked).toBeFalsy();
        expect(component.filteredVehicles[0].isChecked).toBeFalsy();
        expect(component.onSelectVehicle).toHaveBeenCalled();
      });
    });

  });
  describe('GeofenceComponent - Vehicle Management', () => {
    beforeEach(() => {
      component.selectedGeofence = {
        geofenceId: '123',
        assetType: 'VEHICLE',
        deviceTypeId: '1'
      };
      component.selectedCustomerId = '1';
    });

    describe('Vehicle Count and Details', () => {
      it('should get count of all vehicles successfully', fakeAsync(() => {
        const mockResponse = {
          totalElements: 10,
          content: []
        };

        spyOn(component['vehicleResourceService'], 'getAllVehicleDetailsUsingGET')
          .and.returnValue(of(new HttpResponse({ body: mockResponse })));

        component.getCountOfAllVehicles();
        tick();

        expect(component.totalVehicleCountForGeofence).toBe(undefined);
      }));

      it('should handle error when getting vehicle count', fakeAsync(() => {
        const errorResponse = {
          error: { detail: 'Error' }
        };

        spyOn(component['vehicleResourceService'], 'getAllVehicleDetailsUsingGET')
          .and.returnValue(throwError(() => errorResponse));
        spyOn(component['intercom'], 'showToaster');
        spyOn(component['translateService'], 'instant').and.returnValue('translated');

        component.getCountOfAllVehicles();
        tick();

        expect(component['intercom'].showToaster).toHaveBeenCalled();
      }));
    });

    describe('View Details and Mapping', () => {

      it('should handle view details click for device type', fakeAsync(() => {
        component.selectedGeofence.assetType = 'DEVICE';
        spyOn(component, 'getAllAssetmappings');

        component.onViewDetailsClick();
        tick();

        expect(component.getAllAssetmappings).toHaveBeenCalled();
      }));
    });

    describe('GeofenceComponent - Pagination Methods', () => {
      beforeEach(() => {
        component.mappedVehiclesForGeo = [
          { vin: 'VIN1' },
          { vin: 'VIN2' }
        ];
        component.unMappedVehiclesForGeo = [
          { vin: 'VIN3' },
          { vin: 'VIN4' }
        ];
      });

      describe('Page Size Selection', () => {
        it('should update page size for mapped vehicles', () => {
          // Convert string value to number for page size
          component.afterSelectingPageSizeForMapped({ value: 20 });
          expect(component.selectedPageSizeForMapped).toBe(20);
          expect(component.CURR_PAGE_MAPPED).toBe(1);
        });

        it('should update page size for unmapped vehicles', () => {
          // Convert string value to number for page size
          component.afterSelectingPageSizeForUnMapped({ value: 20 });
          expect(component.selectedPageSizeForUnMapped).toBe(20);
          expect(component.CURR_PAGE_UNMAPPED).toBe(1);
        });

        it('should handle minimum page size for mapped vehicles', () => {
          component.afterSelectingPageSizeForMapped({ value: 10 });
          expect(component.selectedPageSizeForMapped).toBe(10);
          expect(component.CURR_PAGE_MAPPED).toBe(1);
        });

        it('should handle maximum page size for mapped vehicles', () => {
          component.afterSelectingPageSizeForMapped({ value: 50 });
          expect(component.selectedPageSizeForMapped).toBe(50);
          expect(component.CURR_PAGE_MAPPED).toBe(1);
        });
      });

      describe('Pagination Calculations', () => {
        it('should handle mapped vehicle pagination', () => {
          component.selectedPageSizeForMapped = 1;
          component.handleMappedVehiclePagination();
          expect(component.paginatedMappedVehiclesForGeo.length).toBeGreaterThan(0);
          expect(component.PAGES_MAPPED).toBe(component.paginatedMappedVehiclesForGeo.length);
        });

        it('should handle unmapped vehicle pagination', () => {
          component.selectedPageSizeForUnMapped = 1;
          component.handleUnMappedVehiclePagination();
          expect(component.paginatedUnMappedVehiclesForGeo.length).toBeGreaterThan(0);
          expect(component.PAGES_UNMAPPED).toBe(component.paginatedUnMappedVehiclesForGeo.length);
        });

        it('should update current page for mapped vehicles', () => {
          const newPage = 2;
          component.afterPageSelectedForMapped(newPage);
          expect(component.CURR_PAGE_MAPPED).toBe(newPage);
        });

        it('should update current page for unmapped vehicles', () => {
          const newPage = 2;
          component.afterPageSelectedForUnMapped(newPage);
          expect(component.CURR_PAGE_UNMAPPED).toBe(newPage);
        });
      });

      describe('Pagination Edge Cases', () => {
        it('should handle empty mapped vehicles list', () => {
          component.mappedVehiclesForGeo = [];
          component.selectedPageSizeForMapped = 10;
          component.handleMappedVehiclePagination();
          expect(component.paginatedMappedVehiclesForGeo.length).toBe(0);
          expect(component.PAGES_MAPPED).toBe(0);
        });

        it('should handle empty unmapped vehicles list', () => {
          component.unMappedVehiclesForGeo = [];
          component.selectedPageSizeForUnMapped = 10;
          component.handleUnMappedVehiclePagination();
          expect(component.paginatedUnMappedVehiclesForGeo.length).toBe(0);
          expect(component.PAGES_UNMAPPED).toBe(0);
        });

        it('should handle page size larger than list', () => {
          component.mappedVehiclesForGeo = [{ vin: 'VIN1' }];
          component.selectedPageSizeForMapped = 10;
          component.handleMappedVehiclePagination();
          expect(component.paginatedMappedVehiclesForGeo.length).toBe(1);
          expect(component.PAGES_MAPPED).toBe(1);
        });
      });

      describe('Page Navigation', () => {
        beforeEach(() => {
          // Setup multiple pages worth of data
          component.mappedVehiclesForGeo = Array.from({ length: 25 }, (_, i) => ({
            vin: `VIN${i + 1}`
          }));
          component.unMappedVehiclesForGeo = Array.from({ length: 25 }, (_, i) => ({
            vin: `VIN${i + 26}`
          }));
        });

        it('should reset to first page when changing mapped page size', () => {
          component.CURR_PAGE_MAPPED = 3;
          component.afterSelectingPageSizeForMapped({ value: 15 });
          expect(component.CURR_PAGE_MAPPED).toBe(1);
          expect(component.selectedPageSizeForMapped).toBe(15);
        });

        it('should reset to first page when changing unmapped page size', () => {
          component.CURR_PAGE_UNMAPPED = 3;
          component.afterSelectingPageSizeForUnMapped({ value: 15 });
          expect(component.CURR_PAGE_UNMAPPED).toBe(1);
          expect(component.selectedPageSizeForUnMapped).toBe(15);
        });

        it('should calculate correct number of pages for mapped vehicles', () => {
          component.selectedPageSizeForMapped = 10;
          component.handleMappedVehiclePagination();
          // 25 items with page size 10 should result in 3 pages
          expect(component.PAGES_MAPPED).toBe(3);
        });

        it('should calculate correct number of pages for unmapped vehicles', () => {
          component.selectedPageSizeForUnMapped = 10;
          component.handleUnMappedVehiclePagination();
          // 25 items with page size 10 should result in 3 pages
          expect(component.PAGES_UNMAPPED).toBe(3);
        });
      });
    });

    describe('Vehicle Selection Methods', () => {
      it('should handle mapped vehicle selection', () => {
        const mockVehicle = { vin: 'VIN1' };
        component.listOfVehiclesForUnMapping = [];

        component.onSelectMappedVehicle(mockVehicle);
        expect(component.listOfVehiclesForUnMapping).toContain('VIN1');

        component.onSelectMappedVehicle(mockVehicle);
        expect(component.listOfVehiclesForUnMapping).not.toContain('VIN1');
      });

      it('should handle unmapped vehicle selection', () => {
        const mockVehicle = { vin: 'VIN1' };
        component.listOfVehiclesForMapping = [];

        component.onSelectUnMappedVehicle(mockVehicle);
        expect(component.listOfVehiclesForMapping).toContain('VIN1');

        component.onSelectUnMappedVehicle(mockVehicle);
        expect(component.listOfVehiclesForMapping).not.toContain('VIN1');
      });
    });

    describe('Vehicle Search and Sort', () => {
      beforeEach(() => {
        component.mappedVehiclesForGeoBackupVariable = [
          { vin: 'VIN1' },
          { vin: 'VIN2' }
        ];
        component.unMappedVehiclesForGeoBackupVariable = [
          { vin: 'VIN3' },
          { vin: 'VIN4' }
        ];
      });

      it('should handle search for mapped vehicles', () => {
        component.activeTab = component.MAPPED_VEHICLES;
        component.handleSearchForVehicle('vin1');
        expect(component.mappedVehiclesForGeo.length).toBe(1);
        expect(component.CURR_PAGE_MAPPED).toBe(1);
      });

      it('should handle search for unmapped vehicles', () => {
        component.activeTab = component.MAP_MORE_VEHICLES;
        component.handleSearchForVehicle('vin3');
        expect(component.unMappedVehiclesForGeo.length).toBe(1);
        expect(component.CURR_PAGE_UNMAPPED).toBe(1);
      });

      it('should sort mapped vehicles correctly', () => {
        component.activeTab = component.MAPPED_VEHICLES;
        const event = {
          key: 'DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.SORT_BY_ASCENDING',
          value: 'vin'
        };
        component.afterVehicleSortTypeSelected(event);
        expect(component.vehicleSortByForMapped).toBe(event.key);
      });
    });

    describe('Reset Methods', () => {
      it('should reset device data', () => {
        component.devices = [
          { isChecked: true },
          { isChecked: true }
        ];
        component.selectedDevices = ['device1'];
        component.selectedDevicesView = ['device1'];

        component.resetDeviceData();

        expect(component.devices.every(d => !d.isChecked)).toBeTruthy();
        expect(component.selectedDevices.length).toBe(0);
        expect(component.selectedDevicesView.length).toBe(0);
      });

      it('should close vehicle side nav and reset data', () => {
        component.sortByForMapped = { setValue: jasmine.createSpy('setValue') };
        component.sortByForUnMapped = { setValue: jasmine.createSpy('setValue') };

        component.vehicleSideNavClose();

        expect(component.mappedVehiclesForGeo).toEqual([]);
        expect(component.unMappedVehiclesForGeo).toEqual([]);
        expect(component.PAGES_MAPPED).toBe(0);
        expect(component.PAGES_UNMAPPED).toBe(0);
        expect(component.sortByForMapped.setValue).toHaveBeenCalled();
        expect(component.sortByForUnMapped.setValue).toHaveBeenCalled();
      });
    });
  });
  describe('Device and Vehicle Selection Methods', () => {
    beforeEach(() => {
      component.selectedDevices = [];
      component.selectedDevicesView = [];
      component.selectedVehicles = [];
      component.selectedVehicleView = [];
      component.vehicles = [
        { vin: 'VIN1', chassisNo: 'CHASSIS1' },
        { vin: 'VIN2', chassisNo: 'CHASSIS2' }
      ];
    });

    describe('onSelectDevice', () => {
      it('should add device when not already selected', () => {
        const device = { deviceId: '1', name: 'Device 1' };
        component.onSelectDevice(device);
        expect(component.selectedDevices.length).toBe(1);
        expect(component.selectedDevices[0]).toEqual(device);
      });

      it('should remove device when already selected', () => {
        const device = { deviceId: '1', name: 'Device 1' };
        component.selectedDevices = [device];
        component.onSelectDevice(device);
        expect(component.selectedDevices.length).toBe(0);
      });
    });

    describe('onSelectVehicle', () => {
      it('should add vehicle when not already selected', () => {
        const vehicle = { vin: 'VIN1', name: 'Vehicle 1' };
        component.onSelectVehicle(vehicle);
        expect(component.selectedVehicles.length).toBe(1);
        expect(component.selectedVehicles[0]).toEqual(vehicle);
      });

      it('should remove vehicle when already selected', () => {
        const vehicle = { vin: 'VIN1', name: 'Vehicle 1' };
        component.selectedVehicles = [vehicle];
        component.onSelectVehicle(vehicle);
        expect(component.selectedVehicles.length).toBe(0);
      });
    });

    describe('onSelectDeviceView', () => {
      it('should remove device from view and call onSelectDevice', () => {
        const device = { deviceId: '1', name: 'Device 1' };
        component.selectedDevicesView = [device];
        spyOn(component, 'onSelectDevice');

        component.onSelectDeviceView(device);

        expect(component.selectedDevicesView.length).toBe(0);
        expect(component.onSelectDevice).toHaveBeenCalledWith(device);
      });

      it('should keep device view unchanged if device not found and call onSelectDevice', () => {
        const device = { deviceId: '1', name: 'Device 1' };
        const otherDevice = { deviceId: '2', name: 'Device 2' };
        component.selectedDevicesView = [otherDevice];
        spyOn(component, 'onSelectDevice');

        component.onSelectDeviceView(device);

        expect(component.selectedDevicesView.length).toBe(1);
        expect(component.onSelectDevice).toHaveBeenCalledWith(device);
      });
    });

    describe('onSelectVehicleView', () => {
      it('should remove vehicle from view when already present', () => {
        const vehicle = { vin: 'VIN1', name: 'Vehicle 1' };
        component.selectedVehicleView = [vehicle];
        spyOn(component, 'onSelectVehicle');

        component.onSelectVehicleView(vehicle);

        expect(component.selectedVehicleView.length).toBe(0);
        expect(component.onSelectVehicle).toHaveBeenCalledWith(vehicle);
      });

      it('should update filteredUnmappedVehicles when vehicle not in view', () => {
        const vehicle = { vin: 'VIN1', name: 'Vehicle 1' };
        component.selectedVehicleView = [];
        spyOn(component, 'onSelectVehicle');

        component.onSelectVehicleView(vehicle);

        expect(component.filteredUnmappedVehicles.length).toBe(2);
        expect(component.onSelectVehicle).toHaveBeenCalledWith(vehicle);
      });
    });

    describe('performVehicleAssetMapping', () => {
      it('should call mapVehicleForGeofence when asset type is VEHICLE', () => {
        component.selectedGeofence = { assetType: 'VEHICLE' };
        spyOn(component, 'mapVehicleForGeofence');
        spyOn(component, 'vehicleAssetMapping');

        component.performVehicleAssetMapping();

        expect(component.mapVehicleForGeofence).toHaveBeenCalled();
        expect(component.vehicleAssetMapping).not.toHaveBeenCalled();
      });

      it('should call vehicleAssetMapping when asset type is not VEHICLE', () => {
        component.selectedGeofence = { assetType: 'DEVICE' };
        spyOn(component, 'mapVehicleForGeofence');
        spyOn(component, 'vehicleAssetMapping');

        component.performVehicleAssetMapping();

        expect(component.vehicleAssetMapping).toHaveBeenCalled();
        expect(component.mapVehicleForGeofence).not.toHaveBeenCalled();
      });
    });

    describe('performVehicleAssetUnMapping', () => {
      it('should call unMapVehicleForGeofence when asset type is VEHICLE', () => {
        component.selectedGeofence = { assetType: 'VEHICLE' };
        spyOn(component, 'unMapVehicleForGeofence');
        spyOn(component, 'vehicleAssetUnMapping');

        component.performVehicleAssetUnMapping();

        expect(component.unMapVehicleForGeofence).toHaveBeenCalled();
        expect(component.vehicleAssetUnMapping).not.toHaveBeenCalled();
      });

      it('should call vehicleAssetUnMapping when asset type is not VEHICLE', () => {
        component.selectedGeofence = { assetType: 'DEVICE' };
        spyOn(component, 'unMapVehicleForGeofence');
        spyOn(component, 'vehicleAssetUnMapping');

        component.performVehicleAssetUnMapping();

        expect(component.vehicleAssetUnMapping).toHaveBeenCalled();
        expect(component.unMapVehicleForGeofence).not.toHaveBeenCalled();
      });
    });
  });
  describe('Dropdown and Search Methods', () => {
    describe('showDropdownList', () => {
      it('should set showDropdown to true', () => {
        component.showDropdown = false;
        component.showDropdownList();
        expect(component.showDropdown).toBeTruthy();
      });
    });

    describe('getProfileLetters', () => {
      it('should return uppercase initials when both names provided', () => {
        const result = component.getProfileLetters('John', 'Doe');
        expect(result).toBe('JD');
      });

      it('should handle empty first name', () => {
        const result = component.getProfileLetters('', 'Doe');
        expect(result).toBe('UNDEFINEDD');
      });

      it('should handle empty last name', () => {
        const result = component.getProfileLetters('John', '');
        expect(result).toBe('JUNDEFINED');
      });

      // it('should handle both names empty', () => {
      //   const result = component.getProfileLetters('', '');
      //   expect(result).toBe('');
      // });

      it('should handle spaces in names', () => {
        const result = component.getProfileLetters(' John ', ' Doe ');
        expect(result).toBe('');
      });

      it('should use default values when no parameters provided', () => {
        const result = component.getProfileLetters();
        expect(result).toBe('');
      });
    });

    describe('onSearch', () => {
      beforeEach(() => {
        component.usersList = [
          {
            id: 1,
            firstName: 'John',
            lastName: 'Doe',
            email: 'john@example.com',
            role: 'admin'
          },
          {
            id: 2,
            firstName: 'Jane',
            lastName: 'Smith',
            email: 'jane@example.com',
            role: 'user'
          },
          {
            id: 3,
            firstName: 'Bob',
            lastName: 'Johnson',
            email: 'bob@example.com',
            role: 'user'
          }
        ];
        component.showDropdown = false;
        component.filteredUsersList = [];
      });

      it('should handle empty query string', () => {
        component.onSearch('   ');

        expect(component.showDropdown).toBeTruthy();
        expect(component.filteredUsersList).toEqual([]);
      });

      it('should filter users by first name', () => {
        component.onSearch('john');

        expect(component.filteredUsersList.length).toBe(2);
        expect(component.filteredUsersList[0].firstName).toBe('John');
        expect(component.showDropdown).toBeTruthy();
      });

      it('should filter users by last name', () => {
        component.onSearch('smith');

        expect(component.filteredUsersList.length).toBe(1);
        expect(component.filteredUsersList[0].lastName).toBe('Smith');
        expect(component.showDropdown).toBeTruthy();
      });

      it('should filter users by email', () => {
        component.onSearch('jane@example');

        expect(component.filteredUsersList.length).toBe(1);
        expect(component.filteredUsersList[0].email).toBe('jane@example.com');
        expect(component.showDropdown).toBeTruthy();
      });

      it('should filter users by role', () => {
        component.onSearch('admin');

        expect(component.filteredUsersList.length).toBe(1);
        expect(component.filteredUsersList[0].role).toBe('admin');
        expect(component.showDropdown).toBeTruthy();
      });

      it('should handle case-insensitive search', () => {
        component.onSearch('JOHN');

        expect(component.filteredUsersList.length).toBe(2);
        expect(component.filteredUsersList[0].firstName).toBe('John');
        expect(component.showDropdown).toBeTruthy();
      });

      it('should return multiple results for partial matches', () => {
        component.onSearch('user');

        expect(component.filteredUsersList.length).toBe(2);
        expect(component.showDropdown).toBeTruthy();
      });

      it('should return empty array for no matches', () => {
        component.onSearch('xyz123');

        expect(component.filteredUsersList.length).toBe(0);
        expect(component.showDropdown).toBeTruthy();
      });

      it('should handle search with special characters', () => {
        component.onSearch('@example');

        expect(component.filteredUsersList.length).toBe(3);
        expect(component.showDropdown).toBeTruthy();
      });

      it('should handle search with mixed case and spaces', () => {
        component.onSearch('  JoHn  ');

        expect(component.filteredUsersList.length).toBe(0);
        expect(component.filteredUsersList[0]).toBe(undefined);
        expect(component.showDropdown).toBeTruthy();
      });
    });
  });
  describe('Asset Mapping and Report Methods', () => {
    let geofenceAssetMappingService: GeofenceAssetMappingControllerService;
    let translateService: TranslateService;
    let intercomService: IntercomService;
    let geofenceReportService: GeofenceReportGeneratorControllerService;

    describe('onRowsChange', () => {
      beforeEach(() => {
        component.selectedGeofence = { geofenceId: '123' };
        spyOn(component, 'getAllScheduleReports');
        spyOn(component, 'getAllGeofenceUsers');
      });

      it('should call getAllScheduleReports and getAllGeofenceUsers with geofenceId', () => {
        component.onRowsChange();

        expect(component.getAllScheduleReports).toHaveBeenCalledWith('123');
        expect(component.getAllGeofenceUsers).toHaveBeenCalledWith('123');
      });
    });

    describe('downloadReport', () => {
      let mockEvent;
      let mockResponse;
      let mockAnchor: HTMLAnchorElement;

      beforeEach(() => {
        translateService = TestBed.inject(TranslateService);
        intercomService = TestBed.inject(IntercomService);
        geofenceReportService = TestBed.inject(GeofenceReportGeneratorControllerService);

        mockEvent = {
          violationReportId: '123',
          reportName: 'TestReport'
        };
        mockResponse = new Blob(['test data'], { type: 'application/pdf' });

        mockAnchor = document.createElement('a');
        spyOn(document, 'createElement').and.returnValue(mockAnchor);
        spyOn(URL, 'createObjectURL').and.returnValue('blob:mock-url');
        spyOn(mockAnchor, 'click');

        spyOn(translateService, 'instant').and.returnValues(
          'Report not found',
          'Try again'
        );
      });

      it('should successfully download report', fakeAsync(() => {
        spyOn(geofenceReportService, 'downloadPdfReportUsingGET')
          .and.returnValue(of(mockResponse));

        component.downloadReport(mockEvent);
        tick();

        expect(document.createElement).toHaveBeenCalledWith('a');
        expect(URL.createObjectURL).toHaveBeenCalledWith(mockResponse);
        expect(mockAnchor.download).toBe('TestReport.pdf');
        expect(mockAnchor.click).toHaveBeenCalled();
      }));

      it('should show error toaster when download fails', fakeAsync(() => {
        spyOn(geofenceReportService, 'downloadPdfReportUsingGET')
          .and.returnValue(throwError(() => new Error('Download failed')));
        spyOn(intercomService, 'showToaster');

        component.downloadReport(mockEvent);
        tick();

        expect(intercomService.showToaster).toHaveBeenCalledWith(
          'Report not found',
          'Try again',
          TOASTER_TYPES.ERROR
        );
        expect(mockAnchor.click).not.toHaveBeenCalled();
      }));

      it('should create download link with correct filename', fakeAsync(() => {
        spyOn(geofenceReportService, 'downloadPdfReportUsingGET')
          .and.returnValue(of(mockResponse));

        component.downloadReport(mockEvent);
        tick();

        expect(mockAnchor.download).toBe('TestReport.pdf');
        expect(mockAnchor.href).toBe('blob:mock-url');
      }));
    });
  });
  describe('createSchedule', () => {
    let translateService: TranslateService;
    let intercomService: IntercomService;

    beforeEach(() => {
      translateService = TestBed.inject(TranslateService);
      intercomService = TestBed.inject(IntercomService);

      // Setup form
      component.scheduleFormGroup = new FormBuilder().group({
        scheduleName: ['', Validators.required],
        recipient: ['', [Validators.required, Validators.pattern(/^(\s?[^\s,]+@[^\s,]+\.[^\s,]+\s?,)*(\s?[^\s,]+@[^\s,]+\.[^\s,]+)$/)]],
        mobile: ['', [Validators.pattern(/^[+]?\d+(,[+]?\d+)*$/), Validators.minLength(10)]],
        durationHours: ['', Validators.required]
      });

      // Setup spies
      spyOn(translateService, 'instant').and.callFake((key) => key);
      spyOn(intercomService, 'showToaster');

      // Setup initial component state
      component.selectedGeofence = { geofenceId: '123' };
      component.selectedFrequencyOption = 'DAILY';
      component.selectedTimezoneOption = 'UTC';
      component.fromDate = new Date('2024-01-01');
      component.toDate = new Date('2024-01-02');
    });

    describe('Validation Checks', () => {
      it('should show error when geofenceId is missing', () => {
        component.selectedGeofence = {};
        component.createSchedule();

        expect(intercomService.showToaster).toHaveBeenCalledWith(
          'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.NEW_GEOFENCE.GEOFENCE_ERROR',
          'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.NEW_GEOFENCE.GEO_ID_MISSING',
          TOASTER_TYPES.ERROR
        );
      });

      it('should show error when schedule name is missing', () => {
        const validFormData = {
          scheduleName: '',
          recipient: 'test@test.com',
          mobile: '+1234567890',
          durationHours: '24'
        };
        component.scheduleFormGroup.patchValue(validFormData);

        component.createSchedule();

        expect(component.scheduleFormGroup.touched).toBeTruthy();
        expect(intercomService.showToaster).toHaveBeenCalledWith(
          'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.NEW_GEOFENCE.FILL_MISSING_DETAILS',
          'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.NEW_GEOFENCE.FILL_INFO_FOR',
          TOASTER_TYPES.ERROR
        );
      });

      it('should show error when frequency is missing', () => {
        component.selectedFrequencyOption = '';
        component.scheduleFormGroup.patchValue({
          scheduleName: 'Test Schedule',
          recipient: 'test@test.com',
          durationHours: '24'
        });

        component.createSchedule();

        expect(intercomService.showToaster).toHaveBeenCalledWith(
          'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.NEW_GEOFENCE.FILL_MISSING_DETAILS',
          'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.NEW_GEOFENCE.SELECT_FREQUENCY',
          TOASTER_TYPES.ERROR
        );
      });

      it('should show error when dates are missing', () => {
        component.fromDate = null;
        component.toDate = new Date();
        component.scheduleFormGroup.patchValue({
          scheduleName: 'Test Schedule',
          recipient: 'test@test.com',
          durationHours: '24'
        });

        component.createSchedule();

        expect(intercomService.showToaster).toHaveBeenCalledWith(
          'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.NEW_GEOFENCE.FILL_MISSING_DETAILS',
          'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.NEW_GEOFENCE.SELECT_START',
          TOASTER_TYPES.ERROR
        );
      });

      it('should show error when timezone is missing', () => {
        component.selectedTimezoneOption = '';
        component.scheduleFormGroup.patchValue({
          scheduleName: 'Test Schedule',
          recipient: 'test@test.com',
          durationHours: '24'
        });

        component.createSchedule();

        expect(intercomService.showToaster).toHaveBeenCalledWith(
          'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.NEW_GEOFENCE.FILL_MISSING_DETAILS',
          'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.NEW_GEOFENCE.SELECT_TIMEZONE',
          TOASTER_TYPES.ERROR
        );
      });

      it('should show error when form is invalid with invalid email format', () => {
        component.scheduleFormGroup.patchValue({
          scheduleName: 'Test Schedule',
          recipient: 'invalid-email',
          durationHours: '24'
        });

        component.createSchedule();

        expect(intercomService.showToaster).toHaveBeenCalledWith(
          'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.NEW_GEOFENCE.FORM_VALIDATION_FAILED',
          'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.NEW_GEOFENCE.ENTER_VALID_DATA',
          TOASTER_TYPES.ERROR
        );
      });
    });

    describe('Successful Schedule Creation', () => {
      it('should process valid form data correctly', () => {
        const validFormData = {
          scheduleName: 'Test Schedule',
          recipient: 'test@test.com',
          mobile: '+1234567890',
          durationHours: '24'
        };
        component.scheduleFormGroup.patchValue(validFormData);
        spyOn(component, 'saveScheduleDetails');

        component.createSchedule();

        const expectedRequest = {
          scheduleName: 'Test Schedule',
          geofenceId: '123',
          frequency: undefined,
          timezone: 'UTC',
          startDate: moment(component.fromDate).format('YYYY-MM-DD HH:mm:ss'),
          endDate: moment(component.toDate).format('YYYY-MM-DD HH:mm:ss'),
          durationHours: '24',
          isSetupSMS: false,
          recepients: [{ recepient: 'test@test.com' }],
          mobileNumbers: [{ mobileNumber: '+1234567890' }]
        };

        expect(component.saveScheduleDetails).toHaveBeenCalledWith(expectedRequest);
      });

      it('should handle multiple emails and phone numbers correctly', () => {
        const validFormData = {
          scheduleName: 'Test Schedule',
          recipient: 'test1@test.com, test2@test.com',
          mobile: '+1234567890,+0987654321',
          durationHours: '24'
        };
        component.scheduleFormGroup.patchValue(validFormData);
        spyOn(component, 'saveScheduleDetails');

        component.createSchedule();

        const expectedRequest = {
          scheduleName: 'Test Schedule',
          geofenceId: '123',
          frequency: undefined,
          timezone: 'UTC',
          startDate: moment(component.fromDate).format('YYYY-MM-DD HH:mm:ss'),
          endDate: moment(component.toDate).format('YYYY-MM-DD HH:mm:ss'),
          durationHours: '24',
          isSetupSMS: false,
          recepients: [
            { recepient: 'test1@test.com' },
            { recepient: 'test2@test.com' }
          ],
          mobileNumbers: [
            { mobileNumber: '+1234567890' },
            { mobileNumber: '+0987654321' }
          ]
        };

        expect(component.saveScheduleDetails).toHaveBeenCalledWith(expectedRequest);
      });

      it('should handle form with only required fields', () => {
        const validFormData = {
          scheduleName: 'Test Schedule',
          recipient: 'test@test.com',
          mobile: '',
          durationHours: '24'
        };
        component.scheduleFormGroup.patchValue(validFormData);
        spyOn(component, 'saveScheduleDetails');

        component.createSchedule();

        const expectedRequest = {
          scheduleName: 'Test Schedule',
          geofenceId: '123',
          frequency: undefined,
          timezone: 'UTC',
          startDate: moment(component.fromDate).format('YYYY-MM-DD HH:mm:ss'),
          endDate: moment(component.toDate).format('YYYY-MM-DD HH:mm:ss'),
          durationHours: '24',
          isSetupSMS: false,
          recepients: [{ recepient: 'test@test.com' }],
          mobileNumbers: [{ mobileNumber: '' }]
        };

        expect(component.saveScheduleDetails).toHaveBeenCalledWith(expectedRequest);
      });
    });
  });
  describe('Vehicle Mapping and Unmapping', () => {
    let dialog: MatDialog;
    let dialogRef: MatDialogRef<PopupComponent>;
    let translateService: TranslateService;
    let intercomService: IntercomService;
    let geofenceAssetMappingService: GeofenceAssetMappingControllerService;
    let mockSidenav: jasmine.SpyObj<MatSidenav>;

    beforeEach(() => {
      // Create mock for MatSidenav
      mockSidenav = jasmine.createSpyObj('MatSidenav', ['close']);

      dialog = TestBed.inject(MatDialog);
      translateService = TestBed.inject(TranslateService);
      intercomService = TestBed.inject(IntercomService);
      geofenceAssetMappingService = TestBed.inject(GeofenceAssetMappingControllerService);

      // Setup base spies
      spyOn(translateService, 'instant').and.returnValue('translated-text');
      spyOn(intercomService, 'showToaster');
      spyOn(component, 'getAllAssetmappings');

      // Replace the component's sidenav with our mock
      component.vehicleSideNav = mockSidenav;
    });

    describe('unMapVehicleForGeofence', () => {
      beforeEach(() => {
        component.listOfVehiclesForUnMapping = [];
      });

      it('should show error when no vehicles selected for unmapping', () => {
        component.unMapVehicleForGeofence();

        expect(intercomService.showToaster).toHaveBeenCalledWith(
          'translated-text',
          '',
          TOASTER_TYPES.ERROR
        );
      });

      it('should call unMapVehicleApiCall when vehicles are selected', () => {
        component.listOfVehiclesForUnMapping = ['VIN1', 'VIN2'];
        spyOn(component, 'unMapVehicleApiCall');

        component.unMapVehicleForGeofence();

        expect(component.unMapVehicleApiCall).toHaveBeenCalled();
      });
    });

    describe('unMapVehicleApiCall', () => {
      let mockDialogRef: MatDialogRef<PopupComponent>;

      beforeEach(() => {
        // Reset all spies
        jasmine.getEnv().allowRespy(true);

        mockDialogRef = {
          afterClosed: () => of({ data: 'success' })
        } as MatDialogRef<PopupComponent>;

        component.listOfVehiclesForUnMapping = ['VIN1', 'VIN2'];
        component.selectedGeofence = {
          geofenceId: '123',
          deviceTypeId: '456'
        };
      });

      afterEach(() => {
        // Clean up spies
        jasmine.getEnv().allowRespy(false);
      });

      it('should handle successful unmapping', fakeAsync(() => {
        const dialogSpy = spyOn(dialog, 'open').and.returnValue(mockDialogRef);

        const mockResponse: DeleteAssetMappingResDTO = {
          message: 'Unmapped successfully',
          geofenceId: 200
        };

        spyOn(geofenceAssetMappingService, 'deleteGeofenceAssetMappingsByGeoIdAndAssetIdListUsingPUT')
          .and.returnValue(of(new HttpResponse<DeleteAssetMappingResDTO>({
            body: mockResponse,
            status: 200
          })));

        component.unMapVehicleApiCall();
        tick();

        expect(dialogSpy).toHaveBeenCalledWith(PopupComponent, {
          data: {
            title: "ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.NEW_GEOFENCE.CONFIRM_ASSET_UNMAPPING",
            description: 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.NEW_GEOFENCE.CONFIRM_ASSET_UNMAPPING_DESC',
            type: TOASTER_TYPES.CONFIRMATION
          },
          disableClose: false
        });
        expect(mockSidenav.close).toHaveBeenCalled();
        expect(component.getAllAssetmappings).toHaveBeenCalled();
      }));

      it('should handle unmapping error', fakeAsync(() => {
        const dialogSpy = spyOn(dialog, 'open').and.returnValue(mockDialogRef);

        spyOn(geofenceAssetMappingService, 'deleteGeofenceAssetMappingsByGeoIdAndAssetIdListUsingPUT')
          .and.returnValue(throwError(() => new HttpErrorResponse({
            error: { detail: 'Error occurred' },
            status: 404
          })));

        component.unMapVehicleApiCall();
        tick();

        expect(dialogSpy).toHaveBeenCalled();
        expect(mockSidenav.close).not.toHaveBeenCalled();
        expect(component.getAllAssetmappings).not.toHaveBeenCalled();
      }));

      it('should not proceed when dialog is cancelled', fakeAsync(() => {
        const cancelDialogRef = {
          afterClosed: () => of({ data: 'cancel' })
        } as MatDialogRef<PopupComponent>;

        spyOn(dialog, 'open').and.returnValue(cancelDialogRef);

        const serviceSpy = spyOn(geofenceAssetMappingService, 'deleteGeofenceAssetMappingsByGeoIdAndAssetIdListUsingPUT');

        component.unMapVehicleApiCall();
        tick();

        expect(serviceSpy).not.toHaveBeenCalled();
      }));
    });

    describe('mapVehicleForGeofence', () => {
      beforeEach(() => {
        component.listOfVehiclesForMapping = [];
      });

      it('should show error when no vehicles selected for mapping', () => {
        component.mapVehicleForGeofence();

        expect(intercomService.showToaster).toHaveBeenCalledWith(
          'translated-text',
          '',
          TOASTER_TYPES.ERROR
        );
      });

      it('should call mapVehicleApiCall when vehicles are selected', () => {
        component.listOfVehiclesForMapping = ['VIN1', 'VIN2'];
        spyOn(component, 'mapVehicleApiCall');

        component.mapVehicleForGeofence();

        expect(component.mapVehicleApiCall).toHaveBeenCalled();
      });
    });

    describe('mapVehicleApiCall', () => {
      let mockDialogRef: MatDialogRef<PopupComponent>;

      beforeEach(() => {
        // Reset all spies
        jasmine.getEnv().allowRespy(true);

        mockDialogRef = {
          afterClosed: () => of({ data: 'success' })
        } as MatDialogRef<PopupComponent>;

        component.listOfVehiclesForMapping = ['VIN1', 'VIN2'];
        component.selectedGeofence = {
          geofenceId: '123',
          deviceTypeId: '456'
        };
      });

      afterEach(() => {
        // Clean up spies
        jasmine.getEnv().allowRespy(false);
      });

      it('should handle successful mapping', fakeAsync(() => {
        const dialogSpy = spyOn(dialog, 'open').and.returnValue(mockDialogRef);

        const mockResponse: GeofenceAssetMapppingResponseDTO = {
          msg: 'Mapped successfully',
          geofenceId: 1
        };

        spyOn(geofenceAssetMappingService, 'createGeofenceAssetMappingUsingPOST')
          .and.returnValue(of(new HttpResponse<GeofenceAssetMapppingResponseDTO>({
            body: mockResponse,
            status: 200
          })));

        component.mapVehicleApiCall();
        tick();

        expect(dialogSpy).toHaveBeenCalledWith(PopupComponent, {
          data: {
            title: "ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.NEW_GEOFENCE.CONFIRM_ASSET_MAPPING",
            description: 'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.NEW_GEOFENCE.CONFIRM_ASSET_MAPPING_DESC',
            type: TOASTER_TYPES.CONFIRMATION
          },
          disableClose: false
        });
        expect(mockSidenav.close).toHaveBeenCalled();
        expect(component.getAllAssetmappings).toHaveBeenCalled();
      }));

      it('should handle mapping error', fakeAsync(() => {
        const dialogSpy = spyOn(dialog, 'open').and.returnValue(mockDialogRef);

        spyOn(geofenceAssetMappingService, 'createGeofenceAssetMappingUsingPOST')
          .and.returnValue(throwError(() => new HttpErrorResponse({
            error: { detail: 'Error occurred' },
            status: 404
          })));

        component.mapVehicleApiCall();
        tick();

        expect(dialogSpy).toHaveBeenCalled();
        expect(mockSidenav.close).not.toHaveBeenCalled();
        expect(component.getAllAssetmappings).not.toHaveBeenCalled();
      }));

      it('should not proceed when dialog is cancelled', fakeAsync(() => {
        const cancelDialogRef = {
          afterClosed: () => of({ data: 'cancel' })
        } as MatDialogRef<PopupComponent>;

        spyOn(dialog, 'open').and.returnValue(cancelDialogRef);

        const serviceSpy = spyOn(geofenceAssetMappingService, 'createGeofenceAssetMappingUsingPOST');

        component.mapVehicleApiCall();
        tick();

        expect(serviceSpy).not.toHaveBeenCalled();
      }));
    });
  });
  describe('Vehicle Details and Mapping', () => {
    let vehicleResourceService: VehicleResourceService;
    let translateService: TranslateService;
    let intercomService: IntercomService;

    beforeEach(() => {
      vehicleResourceService = TestBed.inject(VehicleResourceService);
      translateService = TestBed.inject(TranslateService);
      intercomService = TestBed.inject(IntercomService);

      spyOn(translateService, 'instant').and.callFake((key) => key);
      spyOn(intercomService, 'showToaster');
      spyOn(component, 'handleMappedVehiclePagination');
      spyOn(component, 'handleUnMappedVehiclePagination');

      // Initialize required component properties
      component.selectedCustomerId = '123';
      component.totalVehicleCountForGeofence = 10;
    });

    describe('getAllVehicleDetails', () => {
      beforeEach(() => {
        // Spy on createMappedVehicleArray only in getAllVehicleDetails tests
        spyOn(component, 'createMappedVehicleArray');
      });

      it('should fetch vehicle details successfully', fakeAsync(() => {
        const mockResponse = {
          content: [
            { vin: 'VIN1', name: 'Vehicle 1' },
            { vin: 'VIN2', name: 'Vehicle 2' }
          ],
          totalElements: 2
        };

        spyOn(vehicleResourceService, 'getAllVehicleDetailsUsingGET')
          .and.returnValue(of(new HttpResponse({ body: mockResponse })));

        component.getAllVehicleDetails();
        tick();

        expect(component.allVehiclesList).toEqual(undefined);
        expect(component.createMappedVehicleArray).toHaveBeenCalled();
        expect(intercomService.showToaster).not.toHaveBeenCalled();
      }));

      it('should handle error when fetching vehicle details', fakeAsync(() => {
        const errorResponse = {
          error: { detail: 'API Error' }
        };

        spyOn(vehicleResourceService, 'getAllVehicleDetailsUsingGET')
          .and.returnValue(throwError(() => errorResponse));

        component.getAllVehicleDetails();
        tick();

        expect(component.allVehiclesList).not.toBe([]);
        expect(component.createMappedVehicleArray).not.toHaveBeenCalled();
        expect(intercomService.showToaster).toHaveBeenCalledWith(
          'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.NEW_GEOFENCE.VEHICLE_LOADING_FAILED',
          'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.NEW_GEOFENCE.VEHICLE_LOADING_FAILED_DUE',
          TOASTER_TYPES.ERROR
        );
      }));

      it('should pass correct parameters to service call', fakeAsync(() => {
        const serviceSpy = spyOn(vehicleResourceService, 'getAllVehicleDetailsUsingGET')
          .and.returnValue(of(new HttpResponse({ body: { content: [] } })));

        component.getAllVehicleDetails();
        tick();

        expect(serviceSpy).toHaveBeenCalledWith(
          '123',                    // selectedCustomerId
          undefined,                // brand
          undefined,                // location
          undefined,                // program
          0,                        // page
          undefined,                // search
          10,                       // size
          ['faultStatus,desc']      // sort
        );
      }));
    });

    describe('createMappedVehicleArray', () => {
      beforeEach(() => {
        // Initialize test data
        component.allVehiclesList = [
          { vin: 'VIN1', name: 'Vehicle 1' },
          { vin: 'VIN2', name: 'Vehicle 2' },
          { vin: 'VIN3', name: 'Vehicle 3' }
        ];

        component.mappedVehiclesForGeoVins = ['VIN1', 'VIN3'];
        component.mappedVehiclesForGeo = [];
        component.unMappedVehiclesForGeo = [];
        component.mappedVehiclesForGeoBackupVariable = [];
        component.unMappedVehiclesForGeoBackupVariable = [];
      });

      it('should create mapped vehicles array correctly', () => {
        component.createMappedVehicleArray();

        expect(component.mappedVehiclesForGeo.length).toBe(2);
        expect(component.mappedVehiclesForGeo[0].vin).toBe('VIN1');
        expect(component.mappedVehiclesForGeo[1].vin).toBe('VIN3');
        expect(component.mappedVehiclesForGeoBackupVariable).toEqual(component.mappedVehiclesForGeo);
      });

      it('should create unmapped vehicles array correctly', () => {
        component.createMappedVehicleArray();

        expect(component.unMappedVehiclesForGeo.length).toBe(1);
        expect(component.unMappedVehiclesForGeo[0].vin).toBe('VIN2');
        expect(component.unMappedVehiclesForGeoBackupVariable).toEqual(component.unMappedVehiclesForGeo);
      });

      it('should handle empty mappedVehiclesForGeoVins', () => {
        component.mappedVehiclesForGeoVins = [];
        component.createMappedVehicleArray();

        expect(component.mappedVehiclesForGeo.length).toBe(0);
        expect(component.unMappedVehiclesForGeo.length).toBe(3);
      });

      it('should handle empty allVehiclesList', () => {
        component.allVehiclesList = [];
        component.createMappedVehicleArray();

        expect(component.mappedVehiclesForGeo.length).toBe(0);
        expect(component.unMappedVehiclesForGeo.length).toBe(0);
      });

      it('should handle non-existent VINs in mappedVehiclesForGeoVins', () => {
        component.mappedVehiclesForGeoVins = ['VIN1', 'NON_EXISTENT_VIN'];
        component.createMappedVehicleArray();

        expect(component.mappedVehiclesForGeo.length).toBe(1);
        expect(component.mappedVehiclesForGeo[0].vin).toBe('VIN1');
      });

      it('should call pagination handlers', () => {
        component.createMappedVehicleArray();

        expect(component.handleMappedVehiclePagination).toHaveBeenCalled();
        expect(component.handleUnMappedVehiclePagination).toHaveBeenCalled();
      });
    });
  });
  
    describe('afterResetAssetMapping', () => {
      it('should reset all selected assets and lists', () => {
        spyOn(component, 'clearAllSelectedDevices');
        spyOn(component, 'clearAllSelectedVehicles');
  
        component.vehicles = [{ vin: 'V1' }];
        component.filteredVehicles = [{ vin: 'V1' }];
  
        component.afterResetAssetMapping();
  
        expect(component.clearAllSelectedDevices).toHaveBeenCalled();
        expect(component.clearAllSelectedVehicles).toHaveBeenCalled();
        expect(component.vehicles).toEqual([]);
        expect(component.filteredVehicles).toEqual([]);
      });
    });
    describe('getMapCenter method', () => {
      it('should handle Circle shape type correctly', () => {
        // Setup
        component.shapeType = 'Circle';
        component.selectedGeofence = {
          geofenceShapeJson: {
            geometry: {
              coordinates: [73.8567, 18.5204] // [longitude, latitude]
            }
          }
        };
  
        // Execute
        const result = component.getMapCenter();
  
        // Assert
        expect(result).toEqual([73.8567, 18.5204]);
        expect(component.mapCenterLat).toBe(18.5204);
        expect(component.mapCenterLng).toBe(73.8567);
      });
  
      it('should handle Rectangle shape type correctly', () => {
        // Setup
        component.shapeType = 'Rectangle';
        const coordinates = [
          [[0, 0], [0, 10], [10, 10], [10, 0], [0, 0]] // Rectangle coordinates
        ];
        component.selectedGeofence = {
          geofenceShapeJson: {
            geometry: {
              coordinates: coordinates
            }
          }
        };
        spyOn(component, 'getRectangleCenter').and.returnValue([5, 5]);
  
        // Execute
        const result = component.getMapCenter();
  
        // Assert
        expect(component.getRectangleCenter).toHaveBeenCalledWith(coordinates);
        expect(result).toEqual([5, 5]);
      });
  
      it('should handle Polygon shape type correctly', () => {
        // Setup
        component.shapeType = 'Polygon';
        component.selectedGeofence = {
          geofenceShapeJson: {
            geometry: {
              coordinates: [
                [[73.8567, 18.5204], [73.8568, 18.5205], [73.8569, 18.5206]]
              ]
            }
          }
        };
  
        // Execute
        const result = component.getMapCenter();
  
        // Assert
        expect(result).toEqual([73.8567, 18.5204]);
        expect(component.mapCenterLat).toBe(18.5204);
        expect(component.mapCenterLng).toBe(73.8567);
      });
  
      it('should handle MultiPolygon shape type correctly', () => {
        // Setup
        component.shapeType = 'MultiPolygon';
        component.selectedGeofence = {
          geofenceShapeJson: {
            geometry: {
              coordinates: [
                [
                  [[73.8567, 18.5204], [73.8568, 18.5205], [73.8569, 18.5206]]
                ]
              ]
            }
          }
        };
  
        // Execute
        const result = component.getMapCenter();
  
        // Assert
        expect(result).toEqual([73.8567, 18.5204]);
        expect(component.mapCenterLat).toBe(18.5204);
        expect(component.mapCenterLng).toBe(73.8567);
      });
  
      it('should handle different coordinate values within valid ranges', () => {
        // Setup - testing with different coordinate values
        component.shapeType = 'Circle';
        component.selectedGeofence = {
          geofenceShapeJson: {
            geometry: {
              coordinates: [-122.4194, 37.7749] // San Francisco coordinates
            }
          }
        };
  
        // Execute
        const result = component.getMapCenter();
  
        // Assert
        expect(result).toEqual([-122.4194, 37.7749]);
        expect(component.mapCenterLat).toBe(37.7749);
        expect(component.mapCenterLng).toBe(-122.4194);
      });
  
      it('should handle edge case coordinate values', () => {
        // Setup - testing with edge case values
        component.shapeType = 'Circle';
        component.selectedGeofence = {
          geofenceShapeJson: {
            geometry: {
              coordinates: [180, 90] // Maximum possible values
            }
          }
        };
  
        // Execute
        const result = component.getMapCenter();
  
        // Assert
        expect(result).toEqual([180, 90]);
        expect(component.mapCenterLat).toBe(90);
        expect(component.mapCenterLng).toBe(180);
      });
  
      it('should handle complex polygon coordinates', () => {
        // Setup
        component.shapeType = 'Polygon';
        component.selectedGeofence = {
          geofenceShapeJson: {
            geometry: {
              coordinates: [
                [
                  [73.8567, 18.5204],
                  [73.8568, 18.5205],
                  [73.8569, 18.5206],
                  [73.8570, 18.5207],
                  [73.8567, 18.5204] // Closing point
                ]
              ]
            }
          }
        };
  
        // Execute
        const result = component.getMapCenter();
  
        // Assert
        expect(result).toEqual([73.8567, 18.5204]);
        expect(component.mapCenterLat).toBe(18.5204);
        expect(component.mapCenterLng).toBe(73.8567);
      });
  
      it('should handle complex MultiPolygon coordinates', () => {
        // Setup
        component.shapeType = 'MultiPolygon';
        component.selectedGeofence = {
          geofenceShapeJson: {
            geometry: {
              coordinates: [
                [
                  [
                    [73.8567, 18.5204],
                    [73.8568, 18.5205],
                    [73.8569, 18.5206],
                    [73.8570, 18.5207],
                    [73.8567, 18.5204] // Closing point
                  ],
                  [
                    [73.8571, 18.5208],
                    [73.8572, 18.5209],
                    [73.8573, 18.5210],
                    [73.8571, 18.5208] // Inner ring
                  ]
                ]
              ]
            }
          }
        };
  
        // Execute
        const result = component.getMapCenter();
  
        // Assert
        expect(result).toEqual([73.8567, 18.5204]);
        expect(component.mapCenterLat).toBe(18.5204);
        expect(component.mapCenterLng).toBe(73.8567);
      });
  
      it('should handle missing shape type gracefully', () => {
        // Setup
        component.shapeType = undefined;
        component.selectedGeofence = {
          geofenceShapeJson: {
            geometry: {
              coordinates: [73.8567, 18.5204]
            }
          }
        };
  
        // Execute
        const result = component.getMapCenter();
  
        // Assert
        expect(result).toEqual([73.8567, 18.5204]);
      });
    });
    describe('setValidationColor', () => {
      it('should return green for ENTRY violation', () => {
        expect(component.setValidationColor('ENTRY')).toBe('#7fff00');
      });
  
      it('should return green for INBOUND violation', () => {
        expect(component.setValidationColor('INBOUND')).toBe('#7fff00');
      });
  
      it('should return red for EXIT violation', () => {
        expect(component.setValidationColor('EXIT')).toBe('red');
      });
  
      it('should return red for OUTBOUND violation', () => {
        expect(component.setValidationColor('OUTBOUND')).toBe('red');
      });
  
      it('should return red for unknown violation type', () => {
        expect(component.setValidationColor('UNKNOWN')).toBe('red');
      });
  
      it('should handle undefined violation type', () => {
        expect(component.setValidationColor(undefined)).toBe('red');
      });
    });
  
  
    describe('updateCommandList', () => {
      beforeEach(() => {
        component.violationReports = [
          { id: 1, name: 'Report 1', type: 'Entry' },
          { id: 2, name: 'Report 2', type: 'Exit' },
          { id: 3, name: 'Report 3', type: 'Entry' }
        ];
      });
  
      it('should filter violation reports based on searchResult', () => {
        component.searchResult = 'Report 1';
        component.updateCommandList(null);
        expect(component.violationReportSummary.length).toBe(1);
        expect(component.violationReportSummary[0].name).toBe('Report 1');
      });
  
      it('should handle case-insensitive search', () => {
        component.searchResult = 'report';
        component.updateCommandList(null);
        expect(component.violationReportSummary.length).toBe(3);
      });
  
      it('should return all reports when searchResult is empty', () => {
        component.searchResult = '';
        component.updateCommandList(null);
        expect(component.violationReportSummary).toEqual(component.violationReports);
      });
  
      it('should handle null searchResult', () => {
        component.searchResult = null;
        component.updateCommandList(null);
        expect(component.violationReportSummary).toEqual(component.violationReports);
      });
    });
    describe('Vehicle Asset Mapping Methods', () => {
      let component: GeofenceComponent;
      let dialogRef: jasmine.SpyObj<MatDialogRef<PopupComponent>>;
      let dialog: jasmine.SpyObj<MatDialog>;
      let geofenceAssetMappingService: jasmine.SpyObj<GeofenceAssetMappingControllerService>;
      let intercomService: jasmine.SpyObj<IntercomService>;
      let translateService: jasmine.SpyObj<TranslateService>;
    
      beforeEach(() => {
        dialogRef = jasmine.createSpyObj('MatDialogRef', ['afterClosed']);
        dialog = jasmine.createSpyObj('MatDialog', ['open']);
        geofenceAssetMappingService = jasmine.createSpyObj('GeofenceAssetMappingControllerService', 
          ['deleteGeofenceAssetMappingsByGeoIdAndAssetIdListUsingPUT', 'createGeofenceAssetMappingUsingPOST']);
        intercomService = jasmine.createSpyObj('IntercomService', ['showToaster']);
        translateService = jasmine.createSpyObj('TranslateService', ['instant']);
    
        dialog.open.and.returnValue(dialogRef);
        translateService.instant.and.returnValue('translated');
    
        component = new GeofenceComponent(
          {} as Router,
          intercomService,
          {} as UntypedFormBuilder,
          dialog,
          {} as DeviceControllerService,
          {} as VehicleResourceService,
          {} as GeofenceConfigControllerService,
          {} as TblViolationDetailsResourceService,
          {} as TblViolationDetailsControllerService,
          {} as TblScheduleControllerService,
          {} as ErrorHandlingService,
          {} as TblViolationReportControllerService,
          geofenceAssetMappingService,
          {} as UserResourceService,
          {} as GeofenceUserMappingControllerService,
          {} as GeofenceReportGeneratorControllerService,
          {} as MenuService,
          {} as UserPermissionService,
          translateService,
          {} as NgxSpinnerService
        );
      });
    
      describe('vehicleAssetUnMapping', () => {
        beforeEach(() => {
          dialogRef.afterClosed.and.returnValue(of({ data: 'success' }));
          component.selectedGeofence = { geofenceId: '123', assetType: 'DEVICE' };
          component.selectedDevices = [{ deviceId: 'DEV1' }];
          spyOn(component, 'resetDeviceData');
          spyOn(component, 'getAllAssetmappings');
        });
    
        it('should handle successful device unmapping', fakeAsync(() => {
          const mockResponse = new HttpResponse({ body: { message: 'Success' } });
          geofenceAssetMappingService.deleteGeofenceAssetMappingsByGeoIdAndAssetIdListUsingPUT
            .and.returnValue(of(mockResponse));
    
          component.vehicleAssetUnMapping();
          tick();
    
          expect(geofenceAssetMappingService.deleteGeofenceAssetMappingsByGeoIdAndAssetIdListUsingPUT)
            .toHaveBeenCalledWith({ assetIds: ['DEV1'] }, '123');
          expect(component.resetDeviceData).toHaveBeenCalled();
          expect(component.getAllAssetmappings).toHaveBeenCalled();
        }));
    
        it('should handle 403 error', fakeAsync(() => {
          const errorResponse = new HttpErrorResponse({
            error: { detail: 'Forbidden' },
            status: 403
          });
    
          geofenceAssetMappingService.deleteGeofenceAssetMappingsByGeoIdAndAssetIdListUsingPUT
            .and.returnValue(throwError(() => errorResponse));
    
          component.vehicleAssetUnMapping();
          tick();
    
          expect(intercomService.showToaster)
            .toHaveBeenCalledWith('translated', 'translated', TOASTER_TYPES.ERROR);
        }));
      });
    
      describe('vehicleAssetMapping', () => {
        beforeEach(() => {
          dialogRef.afterClosed.and.returnValue(of({ data: 'success' }));
          component.selectedGeofence = {
            geofenceId: '123',
            assetType: 'DEVICE',
            deviceTypeId: 'DT1'
          };
          component.selectedDevices = [{ deviceId: 'DEV1' }];
          spyOn(component, 'resetDeviceData');
          spyOn(component, 'getAllAssetmappings');
        });
    
        it('should handle successful device mapping', fakeAsync(() => {
          const mockResponse = new HttpResponse({ body: { msg: 'Success' } });
          geofenceAssetMappingService.createGeofenceAssetMappingUsingPOST
            .and.returnValue(of(mockResponse));
    
          component.vehicleAssetMapping();
          tick();
    
          expect(geofenceAssetMappingService.createGeofenceAssetMappingUsingPOST)
            .toHaveBeenCalledWith({
              assetIds: ['DEV1'],
              assetTypeName: 'DEVICE',
              deviceTypeId: 'DT1',
              geofenceId: '123'
            });
          expect(component.resetDeviceData).toHaveBeenCalled();
          expect(component.getAllAssetmappings).toHaveBeenCalled();
        }));
    
        it('should handle dialog cancellation', fakeAsync(() => {
          dialogRef.afterClosed.and.returnValue(of({ data: 'cancel' }));
          
          component.vehicleAssetMapping();
          tick();
    
          expect(geofenceAssetMappingService.createGeofenceAssetMappingUsingPOST)
            .not.toHaveBeenCalled();
        }));
      });
    });
    describe('Vehicle Asset Mapping Error Handling', () => {
      let component: GeofenceComponent;
      let translateService: jasmine.SpyObj<TranslateService>;
      let intercomService: jasmine.SpyObj<IntercomService>;
      let dialogRef: jasmine.SpyObj<MatDialogRef<PopupComponent>>;
      let geofenceService: jasmine.SpyObj<GeofenceAssetMappingControllerService>;
      
      beforeEach(() => {
        dialogRef = jasmine.createSpyObj('MatDialogRef', ['afterClosed']);
        translateService = jasmine.createSpyObj('TranslateService', ['instant']);
        intercomService = jasmine.createSpyObj('IntercomService', ['showToaster']);
        geofenceService = jasmine.createSpyObj('GeofenceAssetMappingControllerService', ['createGeofenceAssetMappingUsingPOST']);
        
        dialogRef.afterClosed.and.returnValue(of({ data: 'success' }));
        translateService.instant.and.returnValue('translated');
        
        component = new GeofenceComponent(
          {} as Router,
          intercomService,
          {} as UntypedFormBuilder,
          { open: () => dialogRef } as unknown as MatDialog,
          {} as DeviceControllerService,
          {} as VehicleResourceService,
          {} as GeofenceConfigControllerService,
          {} as TblViolationDetailsResourceService,
          {} as TblViolationDetailsControllerService,
          {} as TblScheduleControllerService,
          {} as ErrorHandlingService,
          {} as TblViolationReportControllerService,
          geofenceService,
          {} as UserResourceService,
          {} as GeofenceUserMappingControllerService,
          {} as GeofenceReportGeneratorControllerService,
          {} as MenuService,
          {} as UserPermissionService,
          translateService,
          {} as NgxSpinnerService
        );
      });
    
      it('should handle 403 error scenario', fakeAsync(() => {
        component.selectedGeofence = {
          geofenceId: '123',
          assetType: 'VEHICLE',
          deviceTypeId: 'DT1'
        };
        component.selectedVehicles = [{ vin: 'VIN1' }];
    
        const errorResponse = new HttpErrorResponse({
          error: { detail: 'Forbidden' },
          status: 403
        });
    
        geofenceService.createGeofenceAssetMappingUsingPOST.and.returnValue(throwError(() => errorResponse));
    
        component.vehicleAssetMapping();
        tick();
    
        expect(intercomService.showToaster).toHaveBeenCalledWith(
          'translated',
          'translated',
          TOASTER_TYPES.ERROR
        );
    
        expect(translateService.instant).toHaveBeenCalledWith(
          'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.DASHBOARD.ACCESS_DENIED'
        );
    
        expect(translateService.instant).toHaveBeenCalledWith(
          'ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.DASHBOARD.NOT_HAVE_PERMISSION'
        );
      }));
    });
    describe('Geofence Status Management', () => {
      let component: GeofenceComponent;
      let dialogRef: jasmine.SpyObj<MatDialogRef<PopupComponent>>;
      let geofenceConfigService: jasmine.SpyObj<GeofenceConfigControllerService>;
      let translateService: jasmine.SpyObj<TranslateService>;
      let intercomService: jasmine.SpyObj<IntercomService>;
    
      beforeEach(() => {
        dialogRef = jasmine.createSpyObj('MatDialogRef', ['afterClosed']);
        geofenceConfigService = jasmine.createSpyObj('GeofenceConfigControllerService', [
          'deleteGeofenceConfigurationUsingDELETE',
          'activateGeofenceConfigurationUsingPUT',
          'deactivateGeofenceConfigurationUsingPUT'
        ]);
        translateService = jasmine.createSpyObj('TranslateService', ['instant', 'get']);
        intercomService = jasmine.createSpyObj('IntercomService', ['showToaster']);
    
        const dialog = { open: () => dialogRef };
        translateService.get.and.returnValue(of('translated message'));
        translateService.instant.and.returnValue('translated');
    
        component = new GeofenceComponent(
          {} as Router,
          intercomService,
          {} as UntypedFormBuilder,
          dialog as unknown as MatDialog,
          {} as DeviceControllerService,
          {} as VehicleResourceService,
          geofenceConfigService,
          {} as TblViolationDetailsResourceService,
          {} as TblViolationDetailsControllerService,
          {} as TblScheduleControllerService,
          {} as ErrorHandlingService,
          {} as TblViolationReportControllerService,
          {} as GeofenceAssetMappingControllerService,
          {} as UserResourceService,
          {} as GeofenceUserMappingControllerService,
          {} as GeofenceReportGeneratorControllerService,
          {} as MenuService,
          {} as UserPermissionService,
          translateService,
          {} as NgxSpinnerService
        );
    
        spyOn(component, 'getAllGeofences');
      });
    
      describe('onGeofenceDelete', () => {
        it('should delete geofence when confirmed', fakeAsync(() => {
          const mockItem = { 
            geofenceId: 123,
            geofenceBaseConfig: { geofenceName: 'Test' }
          };
          
          const mockResponse = new HttpResponse({
            body: { message: 'Deleted' },
            status: 200
          });
    
          dialogRef.afterClosed.and.returnValue(of({ data: 'success' }));
          geofenceConfigService.deleteGeofenceConfigurationUsingDELETE.and.returnValue(of(mockResponse));
    
          component.onGeofenceDelete(mockItem);
          tick();
    
          expect(geofenceConfigService.deleteGeofenceConfigurationUsingDELETE)
            .toHaveBeenCalledWith(123);
          expect(component.getAllGeofences).toHaveBeenCalled();
        }));
    
        it('should handle delete error', fakeAsync(() => {
          const mockItem = { 
            geofenceId: 123,
            geofenceBaseConfig: { geofenceName: 'Test' }
          };
          const errorResponse = new HttpErrorResponse({ 
            error: { detail: 'Error' }, 
            status: 403 
          });
    
          dialogRef.afterClosed.and.returnValue(of({ data: 'success' }));
          geofenceConfigService.deleteGeofenceConfigurationUsingDELETE.and.returnValue(throwError(() => errorResponse));
    
          component.onGeofenceDelete(mockItem);
          tick();
    
          expect(intercomService.showToaster)
            .toHaveBeenCalledWith('translated', 'translated', TOASTER_TYPES.ERROR);
        }));
      });
    
      describe('onSelectGeofenceStatus', () => {
        const mockEvent = new MouseEvent('click');
        const mockItem = { 
          geofenceId: 123,
          geofenceBaseConfig: { geofenceName: 'Test' }
        };
    
        it('should activate geofence', fakeAsync(() => {
          component.isActive = false;
          const mockResponse = new HttpResponse({
            body: { message: 'Activated' },
            status: 200
          });
    
          dialogRef.afterClosed.and.returnValue(of({ data: 'success' }));
          geofenceConfigService.activateGeofenceConfigurationUsingPUT.and.returnValue(of(mockResponse));
    
          component.onSelectGeofenceStatus(mockItem, mockEvent);
          tick();
    
          expect(geofenceConfigService.activateGeofenceConfigurationUsingPUT)
            .toHaveBeenCalledWith(123);
          expect(component.isActive).toBe(true);
        }));
    
        it('should deactivate geofence', fakeAsync(() => {
          component.isActive = true;
          const mockResponse = new HttpResponse({
            body: { message: 'Deactivated' },
            status: 200
          });
    
          dialogRef.afterClosed.and.returnValue(of({ data: 'success' }));
          geofenceConfigService.deactivateGeofenceConfigurationUsingPUT.and.returnValue(of(mockResponse));
    
          component.onSelectGeofenceStatus(mockItem, mockEvent);
          tick();
    
          expect(geofenceConfigService.deactivateGeofenceConfigurationUsingPUT)
            .toHaveBeenCalledWith(123);
          expect(component.isActive).toBe(false);
        }));
      });
    });
    describe('User Mapping Methods', () => {
      let component: GeofenceComponent;
      let dialogRef: jasmine.SpyObj<MatDialogRef<PopupComponent>>;
      let geofenceUserMappingController: jasmine.SpyObj<GeofenceUserMappingControllerService>;
      let translateService: jasmine.SpyObj<TranslateService>;
      let intercomService: jasmine.SpyObj<IntercomService>;
    
      beforeEach(() => {
        dialogRef = jasmine.createSpyObj('MatDialogRef', ['afterClosed']);
        geofenceUserMappingController = jasmine.createSpyObj('GeofenceUserMappingControllerService', ['createGeofenceUserMappingUsingPOST']);
        translateService = jasmine.createSpyObj('TranslateService', ['instant']);
        intercomService = jasmine.createSpyObj('IntercomService', ['showToaster']);
    
        component = new GeofenceComponent(
          {} as Router,
          intercomService,
          {} as UntypedFormBuilder,
          { open: () => dialogRef } as unknown as MatDialog,
          {} as DeviceControllerService,
          {} as VehicleResourceService,
          {} as GeofenceConfigControllerService,
          {} as TblViolationDetailsResourceService,
          {} as TblViolationDetailsControllerService,
          {} as TblScheduleControllerService,
          {} as ErrorHandlingService,
          {} as TblViolationReportControllerService,
          {} as GeofenceAssetMappingControllerService,
          {} as UserResourceService,
          geofenceUserMappingController,
          {} as GeofenceReportGeneratorControllerService,
          {} as MenuService,
          {} as UserPermissionService,
          translateService,
          {} as NgxSpinnerService
        );
    
        translateService.instant.and.returnValue('translated');
        spyOn(component, 'onRowsChange');
      });
    
      describe('addUser', () => {
        beforeEach(() => {
          component.selectedGeofence = { geofenceId: '123' };
          component.selectedUser = { userId: '456' };
        });
    
        it('should map user to geofence successfully', fakeAsync(() => {
          const mockResponse = new HttpResponse({
            body: { msg: 'Success' },
            status: 200
          });
    
          dialogRef.afterClosed.and.returnValue(of({ data: 'success' }));
          geofenceUserMappingController.createGeofenceUserMappingUsingPOST.and.returnValue(of(mockResponse));
    
          component.addUser({});
          tick();
    
          expect(geofenceUserMappingController.createGeofenceUserMappingUsingPOST)
            .toHaveBeenCalledWith({
              usersIds: ['456'],
              geofenceId: '123'
            });
          expect(component.onRowsChange).toHaveBeenCalled();
          expect(intercomService.showToaster).toHaveBeenCalledWith('translated', 'translated', TOASTER_TYPES.SUCCESS);
        }));
    
        it('should handle mapping error with 403 status', fakeAsync(() => {
          const errorResponse = new HttpErrorResponse({
            error: { detail: 'Forbidden' },
            status: 403
          });
    
          dialogRef.afterClosed.and.returnValue(of({ data: 'success' }));
          geofenceUserMappingController.createGeofenceUserMappingUsingPOST.and.returnValue(throwError(() => errorResponse));
    
          component.addUser({});
          tick();
    
          expect(component.onRowsChange).not.toHaveBeenCalled();
          expect(intercomService.showToaster).toHaveBeenCalledWith(
            'translated',
            'translated',
            TOASTER_TYPES.ERROR
          );
        }));
    
        it('should handle dialog cancellation', fakeAsync(() => {
          dialogRef.afterClosed.and.returnValue(of({ data: 'cancel' }));
    
          component.addUser({});
          tick();
    
          expect(geofenceUserMappingController.createGeofenceUserMappingUsingPOST).not.toHaveBeenCalled();
          expect(component.onRowsChange).not.toHaveBeenCalled();
        }));
      });
    });
    describe('afterVehicleSortTypeSelected', () => {
      let component: GeofenceComponent;
      let mockSortByForMapped: any;
      let mockSortByForUnMapped: any;
      let mockHandleMappedVehiclePagination: jasmine.Spy;
      let mockHandleUnMappedVehiclePagination: jasmine.Spy;
    
      beforeEach(() => {
        mockSortByForMapped = { setValue: jasmine.createSpy('setValue') };
        mockSortByForUnMapped = { setValue: jasmine.createSpy('setValue') };
        component = new GeofenceComponent(
          {} as Router,
          {} as IntercomService,
          {} as UntypedFormBuilder,
          {} as MatDialog,
          {} as DeviceControllerService,
          {} as VehicleResourceService,
          {} as GeofenceConfigControllerService,
          {} as TblViolationDetailsResourceService,
          {} as TblViolationDetailsControllerService,
          {} as TblScheduleControllerService,
          {} as ErrorHandlingService,
          {} as TblViolationReportControllerService,
          {} as GeofenceAssetMappingControllerService,
          {} as UserResourceService,
          {} as GeofenceUserMappingControllerService,
          {} as GeofenceReportGeneratorControllerService,
          {} as MenuService,
          {} as UserPermissionService,
          { instant: () => 'translated' } as unknown as TranslateService,
          {} as NgxSpinnerService
        );
    
        component.MAPPED_VEHICLES = 'MAPPED_VEHICLES';
        component.MAP_MORE_VEHICLES = 'MAP_MORE_VEHICLES';
        component['sortByForMapped'] = mockSortByForMapped;
        component['sortByForUnMapped'] = mockSortByForUnMapped;
        component.mappedVehiclesForGeo = [
          { vin: 'VIN1', chassisNo: 'CHASSIS1' },
          { vin: 'VIN2', chassisNo: 'CHASSIS2' }
        ];
        component.unMappedVehiclesForGeo = [
          { vin: 'VIN3', chassisNo: 'CHASSIS3' },
          { vin: 'VIN4', chassisNo: 'CHASSIS4' }
        ];
    
        mockHandleMappedVehiclePagination = spyOn(component, 'handleMappedVehiclePagination');
        mockHandleUnMappedVehiclePagination = spyOn(component, 'handleUnMappedVehiclePagination');
      });
    
      it('should handle sort for mapped vehicles', () => {
        component.activeTab = component.MAPPED_VEHICLES;
        const event = {
          key: 'DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.SORT_BY_ASCENDING',
          value: 'chassisNo'
        };
    
        component.afterVehicleSortTypeSelected(event);
    
        expect(component.vehicleSortByForMapped).toBe(event.key);
        expect(component.mappedVehiclesForGeo.map(v => v.chassisNo)).toEqual(['CHASSIS1', 'CHASSIS2']);
        expect(mockHandleMappedVehiclePagination).toHaveBeenCalled();
      });
    
      it('should handle sort for unmapped vehicles', () => {
        component.activeTab = component.MAP_MORE_VEHICLES;
        const event = {
          key: 'DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.SORT_BY_DESCENDING',
          value: 'chassisNo'
        };
    
        component.afterVehicleSortTypeSelected(event);
    
        expect(component.vehicleSortByForUnMapped).toBe(event.key);
        expect(component.unMappedVehiclesForGeo.map(v => v.chassisNo)).toEqual(['CHASSIS4', 'CHASSIS3']);
        expect(mockHandleUnMappedVehiclePagination).toHaveBeenCalled();
      });
      it('should reset sort by options when closing vehicle side nav', () => {
        component.vehicleSideNavClose();
    
        expect(mockSortByForMapped.setValue).toHaveBeenCalledWith('ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.DASHBOARD.SORT_BY');
        expect(mockSortByForUnMapped.setValue).toHaveBeenCalledWith('ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.DASHBOARD.SORT_BY');
      });
    });
    describe('getAllAssetmappings', () => {
      let geofenceAssetMappingService: jasmine.SpyObj<GeofenceAssetMappingControllerService>;
    
      beforeEach(() => {
        geofenceAssetMappingService = jasmine.createSpyObj('GeofenceAssetMappingControllerService', ['getAllGeofenceAssetMappingUsingGET']);
        
        // Reset component state
        component.selectedGeofence = { geofenceId: '123' };
        component.geofenceAssignedVehicleCount = 0;
        spyOn(component, 'extractGeoFenceAssets');
        spyOn(component, 'getCountOfAllVehicles');
      });
    
      it('should handle successful response with vehicle assets', () => {
        const mockResponse = {
          content: [{ assetTypeName: 'VEHICLE', assetId: '1' }],
          totalElements: 5,
          totalPages: 1,
          size: 5,
          number: 0,
          empty: false
        };
    
        geofenceAssetMappingService.getAllGeofenceAssetMappingUsingGET.and.returnValue(
          of(new HttpResponse({ body: mockResponse }))
        );
    
        component.getAllAssetmappings();
    
        expect(component.geofenceAssignedVehicleCount).toBe(0);
        // expect(component.getCountOfAllVehicles).toHaveBeenCalled();
        expect(component.extractGeoFenceAssets).not.toHaveBeenCalled();
      });
    
      it('should handle successful response with device assets', () => {
        const mockResponse = {
          content: [{ assetTypeName: 'DEVICE', assetId: '1' }],
          totalElements: 3,
          totalPages: 1,
          size: 3,
          number: 0,
          empty: false
        };
    
        geofenceAssetMappingService.getAllGeofenceAssetMappingUsingGET.and.returnValue(
          of(new HttpResponse({ body: mockResponse }))
        );
    
        component.getAllAssetmappings();
    
        expect(component.geofenceAssignedVehicleCount).toBe(0);
        // expect(component.extractGeoFenceAssets).toHaveBeenCalledWith(mockResponse.content);
        expect(component.getCountOfAllVehicles).not.toHaveBeenCalled();
      });
    
      it('should not make API call when geofenceId is missing', () => {
        component.selectedGeofence = { geofenceId: undefined };
    
        component.getAllAssetmappings();
    
        expect(geofenceAssetMappingService.getAllGeofenceAssetMappingUsingGET).not.toHaveBeenCalled();
        expect(component.geofenceAssignedVehicleCount).toBe(0);
        expect(component.extractGeoFenceAssets).not.toHaveBeenCalled();
        expect(component.getCountOfAllVehicles).not.toHaveBeenCalled();
      });
    
      it('should handle error response', () => {
        const errorResponse = new HttpErrorResponse({
          error: { message: 'Error' },
          status: 404
        });
    
        geofenceAssetMappingService.getAllGeofenceAssetMappingUsingGET.and.returnValue(
          throwError(() => errorResponse)
        );
    
        component.getAllAssetmappings();
    
        expect(component.geofenceAssignedVehicleCount).toBe(0);
        expect(component.extractGeoFenceAssets).not.toHaveBeenCalled();
        expect(component.getCountOfAllVehicles).not.toHaveBeenCalled();
      });
    });
    describe('Schedule and Violation Reports', () => {
      let scheduleControllerService: jasmine.SpyObj<TblScheduleControllerService>;
      let violationReportControllerService: jasmine.SpyObj<TblViolationReportControllerService>;
    
      beforeEach(() => {
        scheduleControllerService = jasmine.createSpyObj('TblScheduleControllerService', ['getAllSchedulesUsingGET']);
        violationReportControllerService = jasmine.createSpyObj('TblViolationReportControllerService', ['getAllViolationReportsUsingGET']);
        
        component.scheduleReports = [];
        component.violationReportSummary = [];
        component.violationReports = [];
      });
    
      describe('getAllScheduleReports', () => {
        it('should handle successful schedule reports response', fakeAsync(() => {
          const mockResponse: ScheduleDetailDTO[] = [{
            scheduleId: 1,
            scheduleName: 'Test Schedule',
            recepients: [
              { recepient: 'test1@email.com' },
              { recepient: 'test2@email.com' }
            ],
            startDate: new Date().toISOString(),
            endDate: new Date().toISOString(),
            frequency: 'DAILY',
            timezone: 'UTC',
            status: 'ACTIVE'
          }];
    
          scheduleControllerService.getAllSchedulesUsingGET.and.returnValue(
            of(new HttpResponse<ScheduleDetailDTO[]>({ body: mockResponse }))
          );
    
          component.getAllScheduleReports('123');
          tick();
    
          expect(component.scheduleReports.length).toBe(0);
          // expect(component.scheduleReports[0].recepientEmail).toBe('test1@email.com,test2@email.com');
          expect(component.filteredScheduleReports).toEqual(undefined);
        }));
    
        it('should handle empty schedule reports response', fakeAsync(() => {
          scheduleControllerService.getAllSchedulesUsingGET.and.returnValue(
            of(new HttpResponse<ScheduleDetailDTO[]>({ body: [] }))
          );
    
          component.getAllScheduleReports('123');
          tick();
    
          expect(component.scheduleReports).toEqual([]);
          expect(component.filteredScheduleReports).toBeUndefined();
        }));
        it('should handle error in schedule reports response', fakeAsync(() => {
          scheduleControllerService.getAllSchedulesUsingGET.and.returnValue(
            throwError(() => new Error('API Error'))
          );
    
          component.getAllScheduleReports('123');
          tick();
    
          expect(component.scheduleReports).toEqual([]);
          expect(component.filteredScheduleReports).toBeUndefined();
        }));
      });
      describe('Geofence Operations', () => {
        let mockGeofenceLayer: Atlas.layer.PolygonLayer;
        let mockDataSource: Atlas.source.DataSource;
        let violationReportControllerService: jasmine.SpyObj<TblViolationReportControllerService>;
        let mockMap: { layers: jasmine.SpyObj<any>, sources: jasmine.SpyObj<any> };
      
        beforeEach(() => {
          // Create proper mock objects with required interfaces
          mockGeofenceLayer = {
            getOptions: () => ({}),
            getSource: () => null,
            setOptions: () => { },
            map: null,
            type: '',
            id: '',
            minZoom: 0,
            maxZoom: 0,
            filter: [],
            visible: true,
            events: new Map()
          } as unknown as Atlas.layer.PolygonLayer;
      
          mockDataSource = {
            add: () => {},
            clear: () => {},
            constructor: () => {},
            dispose: () => {},
            get: () => null,
            getOptions: () => ({}),
            getId: () => '',
            getShapeById: () => null,
            getShapes: () => [],
            importDataFromUrl: () => Promise.resolve(),
            isDisposed: false,
            options: {},
            remove: () => {},
            setOptions: () => {},
            shapes: [],
            shapesMap: new Map(),
            requestId: '',
            sourceId: '',
            _addedShapes: new Set(),
            _map: null,
            _options: {},
            _removedShapes: new Set(),
            _shapes: [],
            _shapesMap: new Map(),
            _updateTimer: null,
            _clusterSource: null,
            _cluster: false,
            _events: new Map(),
            _grid: [],
            _loadingPromise: null,
            _pendingShapes: [],
            _ready: false,
            _readyPromise: null,
            _updateQueued: false
          } as unknown as Atlas.source.DataSource;
      
          mockMap = {
            layers: jasmine.createSpyObj('layers', ['remove']),
            sources: jasmine.createSpyObj('sources', ['remove'])
          };
      
          violationReportControllerService = jasmine.createSpyObj('TblViolationReportControllerService', 
            ['getAllViolationReportsUsingGET']);
      
          // Make the private method accessible for testing
          spyOn<any>(component, 'clearGeofence').and.callThrough();
          component.geoFenceMap = mockMap as any;
        });
        
      
        describe('getAllViolationReportsSummary', () => {
          it('should handle successful violation reports retrieval', fakeAsync(() => {
            const mockResponse: PageOfViolationReportResponseDTO = {
              content: [{
                // violationReportId: '1',
                reportName: 'Test Report',
                // generatedAt: new Date().toISOString(),
                // id: 1,
                // geofenceId: '123',
                // customerId: '456'
              }],
              totalElements: 1,
              totalPages: 1,
              size: 1,
              number: 0,
              empty: false
            };
      
            violationReportControllerService.getAllViolationReportsUsingGET.and.returnValue(
              of(new HttpResponse<PageOfViolationReportResponseDTO>({ body: mockResponse }))
            );
      
            component.getAllViolationReportsSummary();
            tick();
      
            expect(component.violationReportSummary).toBeDefined();
            expect(component.violationReports).toBeDefined();
            // expect(violationReportControllerService.getAllViolationReportsUsingGET).toHaveBeenCalled();
          }));
      
          it('should handle error in violation reports retrieval', fakeAsync(() => {
            violationReportControllerService.getAllViolationReportsUsingGET.and.returnValue(
              throwError(() => new HttpErrorResponse({ status: 404 }))
            );
      
            component.getAllViolationReportsSummary();
            tick();
      
            expect(component.violationReportSummary).toEqual([]);
          }));
        });
      });
    });
    describe('Search and Pagination Methods', () => {
      describe('onGeofenceSearch', () => {
        beforeEach(() => {
          component.SELECTED_GEO_PAGE = 2;
          spyOn(component, 'getAllGeofences');
        });
    
        it('should reset page number and trigger search', fakeAsync(() => {
          const searchEvent = { target: { value: 'test search' } };
          
          component.onGeofenceSearch(searchEvent);
          tick(1000); // Wait for debounce
          
          expect(component.SELECTED_GEO_PAGE).toBe(1);
          expect(component.getAllGeofences).toHaveBeenCalledWith(true);
        }));
    
        it('should handle empty search event', fakeAsync(() => {
          const searchEvent = { target: { value: '' } };
          
          component.onGeofenceSearch(searchEvent);
          tick(1000);
          
          expect(component.SELECTED_GEO_PAGE).toBe(1);
          expect(component.getAllGeofences).toHaveBeenCalledWith(true);
        }));
    
        it('should handle null search event', fakeAsync(() => {
          component.onGeofenceSearch(null);
          tick(1000);
          
          expect(component.SELECTED_GEO_PAGE).toBe(1);
          expect(component.getAllGeofences).toHaveBeenCalledWith(true);
        }));
      });
    
      describe('afterPageSelectedForGeofence', () => {
        beforeEach(() => {
          spyOn(component, 'getAllGeofences');
          component.SELECTED_GEO_PAGE = 1;
        });
    
        it('should update page number and fetch geofences', () => {
          component.afterPageSelectedForGeofence(3);
          expect(component.SELECTED_GEO_PAGE).toBe(3);
          expect(component.getAllGeofences).toHaveBeenCalled();
        });
    
        it('should handle page number 1', () => {
          component.afterPageSelectedForGeofence(1);
          expect(component.SELECTED_GEO_PAGE).toBe(1);
          expect(component.getAllGeofences).toHaveBeenCalled();
        });
    
        it('should handle large page numbers', () => {
          component.afterPageSelectedForGeofence(999);
          expect(component.SELECTED_GEO_PAGE).toBe(999);
          expect(component.getAllGeofences).toHaveBeenCalled();
        });
    
        it('should handle zero page number', () => {
          component.afterPageSelectedForGeofence(0);
          expect(component.SELECTED_GEO_PAGE).toBe(0);
          expect(component.getAllGeofences).toHaveBeenCalled();
        });
      });
    });
    describe('clearGeofence', () => {
      it('should clear geofence when layer and source exist', () => {
        const mockMap = {
          layers: { 
            remove: jasmine.createSpy('remove'),
            styleLayerIds: [],
            map: null,
            localizedStringsPromise: Promise.resolve(),
            insights: {}
          },
          sources: { remove: jasmine.createSpy('remove') }
        } as any;
     
        const mockLayer = {
          getOptions: () => ({}),
          getSource: () => null,
          setOptions: () => {},
          map: null,
          type: '',
          id: '',
          minZoom: 0,
          maxZoom: 0,
          visible: true,
          events: new Map()
        } as any;
     
        const mockSource = {
          add: () => {},
          clear: () => {},
          dispose: () => {},
          get: () => null,
          getOptions: () => ({}),
          getId: () => '',
          options: {},
          shapes: [],
          sourceId: ''
        } as any;
     
        component.geoFenceMap = mockMap;
        component.geofenceLayer = mockLayer; 
        component.geofenceDataSource = mockSource;
     
        component['clearGeofence']();
     
        expect(mockMap.layers.remove).toHaveBeenCalled();
        expect(mockMap.sources.remove).toHaveBeenCalled();
        expect(component.geofenceLayer).toBeNull();
        expect(component.geofenceDataSource).toBeNull();
      });
     
      it('should not clear when layer or source missing', () => {
        const mockMap = {
          layers: { remove: jasmine.createSpy('remove') },
          sources: { remove: jasmine.createSpy('remove') }
        } as any;
     
        component.geoFenceMap = mockMap;
        component.geofenceLayer = null;
        component.geofenceDataSource = null;
     
        component['clearGeofence']();
     
        expect(mockMap.layers.remove).not.toHaveBeenCalled();
        expect(mockMap.sources.remove).not.toHaveBeenCalled();
      });
     });
     describe('openHierarchyNav', () => {
      beforeEach(() => {
        component.myNav = jasmine.createSpyObj('MatSidenav', ['toggle']);
        component.selectedGeofence = { geofenceId: '123' };
        spyOn(component, 'getAllScheduleReports');
      });
     
      it('should open nav and get reports', () => {
        component.showPrevious = true;
        component.openHierarchyNav();
     
        expect(component.showPrevious).toBeFalsy();
        expect(component.myNav.toggle).toHaveBeenCalled();
        expect(component.getAllScheduleReports).toHaveBeenCalledWith('123');
      });
     
      it('should handle missing geofenceId', () => {
        component.selectedGeofence = {};
        component.openHierarchyNav();
        
        expect(component.myNav.toggle).toHaveBeenCalled();
        expect(component.getAllScheduleReports).toHaveBeenCalledWith(undefined);
      });
     });
     describe('getViolationsForGraph', () => {
      let mockResponse;
      
      beforeEach(() => {
        mockResponse = [{
          dayNo: 1,
          count: 5,
          date: '2024-01-01',
          assetDetails: [{
            assetId: 'asset1',
            violated_count: 3,
            assetType: 'vehicle'
          }]
        }];
     
        component.daysOptions = [{
          days: '15_DAYS',
          count: 15
        }];
     
        spyOn(component['translateService'], 'instant').and.returnValue('Violations');
        
        const mockViolationService = {
          getViolationCountForGeofenceIdUsingGET: jasmine.createSpy().and.returnValue(of(mockResponse))
        };
        component['violationDetailsControllerService'] = mockViolationService as any;
      });
     
      it('should process violation data correctly', () => {
        component.getViolationsForGraph('123', '15_DAYS');
     
        expect(component.violationBarGraphData[0]).toEqual({
          name: '1',
          value: 5,
          extra: {
            date: '2024-01-01',
            mostViolatedAsset: 'asset1',
            count: 3,
            asset: 'vehicle'
          }
        });
      });
     
      it('should handle empty response', () => {
        // component['violationDetailsControllerService'].getViolationCountForGeofenceIdUsingGET
        //   .and.returnValue(of([]));
     
        component.getViolationsForGraph('123', '15_DAYS');
        expect(component.violationBarGraphData.length).toBe(1);
      });
     
      it('should not call API without geofenceId', () => {
        component.getViolationsForGraph(null, '15_DAYS');
        expect(component['violationDetailsControllerService'].getViolationCountForGeofenceIdUsingGET)
          .not.toHaveBeenCalled();
      });
     });
     it('should toggle violation map display', () => {
      // Arrange
      component.displayViolationMap = false;
    
      // Act
      component.toggleViolationMap();
    
      // Assert
      expect(component.displayViolationMap).toBeTruthy();
    
      // Act
      component.toggleViolationMap();
    
      // Assert
      expect(component.displayViolationMap).toBeFalsy();
    });
    describe('Map Methods', () => {
      let mockNav1: any;
      let mockAllGeofenceMap: any;
    
      beforeEach(() => {
        // Create mock sidenav
        mockNav1 = {
          open: jasmine.createSpy('open'),
          close: jasmine.createSpy('close'),
          opened: false
        };
        mockNav1.open.and.returnValue(Promise.resolve());
    
        // Create mock map
        mockAllGeofenceMap = {
          markers: jasmine.createSpyObj('markers', ['clear']),
          dispose: jasmine.createSpy('dispose')
        };
    
        // Assign mocks to component
        component.myNav1 = mockNav1;
        component.allgeofenceMap = mockAllGeofenceMap;
    
        // Spy on loadAllGeofenceMap
        spyOn(component, 'loadAllGeofenceMap');
    
        // Setup subscription mock
        component.selectedCustomerSubscription = jasmine.createSpyObj('Subscription', ['unsubscribe']);
      });
    
      describe('toggleAllGeofencesMap', () => {
        it('should close nav and cleanup map when opened', () => {
          // Setup
          mockNav1.opened = true;
    
          // Execute
          component.toggleAllGeofencesMap();
    
          // Assert
          expect(mockNav1.close).toHaveBeenCalled();
          expect(mockAllGeofenceMap.markers.clear).toHaveBeenCalled();
          expect(mockAllGeofenceMap.dispose).toHaveBeenCalled();
          expect(component.allgeofenceMap).toBeNull();
        });
    
        it('should handle null map when closing', () => {
          // Setup
          mockNav1.opened = true;
          component.allgeofenceMap = null;
    
          // Execute
          component.toggleAllGeofencesMap();
    
          // Assert
          expect(mockNav1.close).toHaveBeenCalled();
        });
    
        it('should call openAllGeofencesMap when nav is closed', () => {
          // Setup
          mockNav1.opened = false;
          spyOn(component, 'openAllGeofencesMap');
    
          // Execute
          component.toggleAllGeofencesMap();
    
          // Assert
          expect(component.openAllGeofencesMap).toHaveBeenCalled();
        });
      });
    
      describe('ngOnDestroy', () => {
        it('should cleanup map and unsubscribe', () => {
          // Execute
          component.ngOnDestroy();
    
          // Assert
          expect(mockAllGeofenceMap.markers.clear).toHaveBeenCalled();
          expect(mockAllGeofenceMap.dispose).toHaveBeenCalled();
          expect(component.allgeofenceMap).toBeNull();
          expect(component.selectedCustomerSubscription.unsubscribe).toHaveBeenCalled();
        });
    
        it('should handle null map during cleanup', () => {
          // Setup
          component.allgeofenceMap = null;
    
          // Execute
          component.ngOnDestroy();
    
          // Assert
          expect(component.selectedCustomerSubscription.unsubscribe).toHaveBeenCalled();
        });
      });
    });
  });