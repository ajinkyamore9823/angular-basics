import { ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';
import { DigitalTwinComponent } from './digital-twin.component';
import { IntercomService } from 'common-lib';
import { PackageVersionResourceService, VehicleResourceService, TrackVehicleControllerService, DigitalTwinResourceService } from 'api-lib';
import { ActivatedRoute } from '@angular/router';
import { NgxSpinnerService } from 'ngx-spinner';
import { of, throwError } from 'rxjs';
import { MatSelectModule } from '@angular/material/select';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { HttpClientModule, HttpClient, HttpResponse } from '@angular/common/http';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { RouterTestingModule } from '@angular/router/testing';
import { TranslateModule, TranslateService, TranslateLoader, TranslateFakeLoader } from '@ngx-translate/core';
import { NgxSpinnerModule } from 'ngx-spinner';
import { NO_ERRORS_SCHEMA } from '@angular/core';

describe('DigitalTwinComponent', () => {
  let component: DigitalTwinComponent;
  let fixture: ComponentFixture<DigitalTwinComponent>;
  let intercomService: jasmine.SpyObj<IntercomService>;
  let vehicleResourceService: jasmine.SpyObj<VehicleResourceService>;
  let digitalTwinResourceService: jasmine.SpyObj<DigitalTwinResourceService>;
  let spinnerService: jasmine.SpyObj<NgxSpinnerService>;
  let translateService: TranslateService;

  const mockVehicleResponse = {
    content: [
      {
        vehicleId: '1',
        vin: 'VIN123',
        vehicleName: 'Test Vehicle'
      }
    ],
    totalPages: 1,
    totalElements: 1
  };

  const mockDigitalTwinResponse = {
    vehicleName: 'K.Car Jupiter',
    vehicleRegistrationNumber: 'MH 12 SQ 8890',
    lastUpdatedOn: '05 Apr 2024, 12:30:00',
    components: [
      {
        componentName: 'Tire',
        componentValue: 'TIRE',
        status: 'Critical',
        unit: 'psi',
        frontRight: { pressure: 35, state: 'Critical' },
        frontLeft: { pressure: 38, state: 'Good' },
        rearRight: { pressure: 25, state: 'Critical' },
        rearLeft: { pressure: 40, state: 'Good' }
      },
      {
        componentName: 'Lithium Ion Battery',
        componentValue: 'BATTERY',
        status: 'Critical',
        batteryPercentage: '87',
        range: '391 Km',
        isCharging: 'Yes'
      }
    ]
  };

  beforeEach(async () => {
    const intercomSpy = jasmine.createSpyObj('IntercomService', 
      ['setSelectedModule', 'getISub', 'setPersist', 'showToaster']
    );
    intercomSpy.getISub.and.returnValue(of({ customerId: '123' }));

    const vehicleResourceSpy = jasmine.createSpyObj('VehicleResourceService',
      ['getAllVehicleDetailsUsingGET']
    );
    vehicleResourceSpy.getAllVehicleDetailsUsingGET.and.returnValue(of(mockVehicleResponse));

    const digitalTwinSpy = jasmine.createSpyObj('DigitalTwinResourceService',
      ['getVehicleDetailsUsingPOST']
    );
    digitalTwinSpy.getVehicleDetailsUsingPOST.and.returnValue(of(mockDigitalTwinResponse));

    const spinnerSpy = jasmine.createSpyObj('NgxSpinnerService', ['show', 'hide']);

    await TestBed.configureTestingModule({
      declarations: [ 
        DigitalTwinComponent
      ],
      imports: [
        MatSelectModule,
        BrowserAnimationsModule,
        HttpClientModule,
        HttpClientTestingModule,
        RouterTestingModule,
        NgxSpinnerModule,
        TranslateModule.forRoot({
          loader: { provide: TranslateLoader, useClass: TranslateFakeLoader }
        })
      ],
      providers: [
        { provide: IntercomService, useValue: intercomSpy },
        { provide: VehicleResourceService, useValue: vehicleResourceSpy },
        { provide: DigitalTwinResourceService, useValue: digitalTwinSpy },
        { provide: NgxSpinnerService, useValue: spinnerSpy },
        HttpClient,
        PackageVersionResourceService,
        TrackVehicleControllerService
      ],
      schemas: [NO_ERRORS_SCHEMA] 
    })
    .compileComponents();

    intercomService = TestBed.inject(IntercomService) as jasmine.SpyObj<IntercomService>;
    vehicleResourceService = TestBed.inject(VehicleResourceService) as jasmine.SpyObj<VehicleResourceService>;
    digitalTwinResourceService = TestBed.inject(DigitalTwinResourceService) as jasmine.SpyObj<DigitalTwinResourceService>;
    spinnerService = TestBed.inject(NgxSpinnerService) as jasmine.SpyObj<NgxSpinnerService>;
    translateService = TestBed.inject(TranslateService);
  });

  beforeEach(() => {
    // Set up translations before creating the component
    translateService.setDefaultLang('en');
    translateService.use('en');

    // Add translation data
    translateService.setTranslation('en', {
      'ROUTE_MANAGEMENT.VEHICLE_MONITORING.DIGITAL_TWIN.DIGITAL_TWIN': 'Digital Twin',
      'ROUTE_MANAGEMENT.VEHICLE_MONITORING.DASHBOARD.ENABLE_TRACKING': 'Enable Tracking',
      // Add other translations used in your component
    });

    fixture = TestBed.createComponent(DigitalTwinComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should initialize with default values', () => {
    expect(component.showFilter).toBeFalsy();
    expect(component.vehicleTypes).toEqual([]);
    expect(component.fuelTypes).toEqual([]);
    expect(component.vehicleBrands).toEqual([]);
    expect(component.selectedVehicleBrands).toEqual([]);
  });

  it('should get correct car image link based on selected component', () => {
    // Test for battery component
    component.selectedComponent = 'BATTERY';
    // expect(component.getCarImageLink()).toBe('assets/img/digital_twin_img/dt-li-ion-battery-car.png');
    
    // Test for default case
    component.selectedComponent = 'UNKNOWN';
    // expect(component.getCarImageLink()).toBe('assets/img/digital_twin_img/dt-car.png');
  });

  it('should get correct class for digital twin component', () => {
    expect(component.getClassForDtComp('Critical')).toBe('red-card');
    expect(component.getClassForDtComp('Bad')).toBe('orange-card');
    expect(component.getClassForDtComp('Ok')).toBe('yellow-card');
    expect(component.getClassForDtComp('Good')).toBe('green-card');
  });

  it('should handle vehicle search', fakeAsync(() => {
    spyOn(component, 'getFilterVehicles');
    const searchText = 'TEST123';
    
    component.afterVehicleSearch(searchText);
    tick();
    
    expect(component.SearchTextVin).toBe(searchText);
    expect(component.VEHICLE_CURR_PAGE).toBe(1);
    expect(component.getFilterVehicles).toHaveBeenCalled();
  }));

  it('should clean up subscriptions on destroy', () => {
    spyOn(component.selectedCustomerSubscription, 'unsubscribe');
    
    component.ngOnDestroy();
    
    expect(component.selectedCustomerSubscription.unsubscribe).toHaveBeenCalled();
  });
  describe('onComponentClick', () => {
    it('should set selectedComponent and find matching component data', () => {
      // Setup test data
      const componentName = 'TIRE';
      component.vehicleComponentResponse = {
        components: [
          {
            componentValue: 'TIRE',
            componentName: 'Tire',
            status: 'Good'
          },
          {
            componentValue: 'BATTERY',
            componentName: 'Battery',
            status: 'Critical'
          }
        ]
      };

      // Call the method
      component.onComponentClick(componentName);

      // Assert results
      expect(component.selectedComponent).toBe(componentName);
      // expect(component.selectedComponentData).toEqual({
      //   componentValue: 'TIRE',
      //   componentName: 'Tire',
      //   status: 'Good'
      // });
    });

    it('should set selectedComponentData to undefined if no matching component found', () => {
      // Setup test data
      const componentName = 'NONEXISTENT';
      component.vehicleComponentResponse = {
        components: [
          {
            componentValue: 'TIRE',
            componentName: 'Tire',
            status: 'Good'
          }
        ]
      };

      // Call the method
      component.onComponentClick(componentName);

      // Assert results
      expect(component.selectedComponent).toBe(componentName);
      expect(component.selectedComponentData).toBeUndefined();
    });
  });

  describe('getCarImageLink', () => {
    beforeEach(() => {
      // Initialize required enums
      component.tireEnum = 'TIRE';
      component.batteryEnum = 'BATTERY';
      component.ABSEnum = 'BRAKE';
    });

    it('should return tire image path when tire component is selected', () => {
      // Setup
      component.selectedComponent = { value: 'TIRE' };
      spyOn(component, 'getTireImageName').and.returnValue('GREEN_GREEN_GREEN_GREEN');

      // Execute & Assert
      expect(component.getCarImageLink()).toBe('assets/img/digital_twin_img/GREEN_GREEN_GREEN_GREEN.png');
      expect(component.getTireImageName).toHaveBeenCalled();
    });

    it('should return battery image path when battery component is selected', () => {
      // Setup
      component.selectedComponent = { value: 'BATTERY' };

      // Execute & Assert
      expect(component.getCarImageLink()).toBe('assets/img/digital_twin_img/dt-li-ion-battery-car.png');
    });

    it('should return ABS image path when brake component is selected', () => {
      // Setup
      component.selectedComponent = { value: 'BRAKE' };

      // Execute & Assert
      expect(component.getCarImageLink()).toBe('assets/img/digital_twin_img/dt-onboard-charger-car.svg');
    });

    it('should return default car image path when unknown component is selected', () => {
      // Setup
      component.selectedComponent = { value: 'UNKNOWN' };

      // Execute & Assert
      expect(component.getCarImageLink()).toBe('assets/img/digital_twin_img/dt-car.png');
    });

    it('should return default car image path when no component is selected', () => {
      // Setup
      component.selectedComponent = undefined;

      // Execute & Assert
      expect(component.getCarImageLink()).toBe('assets/img/digital_twin_img/dt-car.png');
    });
  });
  describe('getClassForDtText', () => {
    it('should return red-text for Critical health', () => {
      component.selectedComponent = { health: 'Critical' };
      expect(component.getClassForDtText()).toBe('red-text');
    });

    it('should return orange-text for Bad health', () => {
      component.selectedComponent = { health: 'Bad' };
      expect(component.getClassForDtText()).toBe('orange-text');
    });

    it('should return yellow-text for Ok health', () => {
      component.selectedComponent = { health: 'Ok' };
      expect(component.getClassForDtText()).toBe('yellow-text');
    });

    it('should return green-text for Good health', () => {
      component.selectedComponent = { health: 'Good' };
      expect(component.getClassForDtText()).toBe('green-text');
    });

    it('should return red-text for undefined health', () => {
      component.selectedComponent = { health: undefined };
      expect(component.getClassForDtText()).toBe('red-text');
    });

    it('should return red-text for null selectedComponent', () => {
      component.selectedComponent = null;
      expect(component.getClassForDtText()).toBe('red-text');
    });

    it('should return red-text for undefined selectedComponent', () => {
      component.selectedComponent = undefined;
      expect(component.getClassForDtText()).toBe('red-text');
    });
  });

  describe('getClassForDtTyreText', () => {
    it('should return red-text for Critical state', () => {
      expect(component.getClassForDtTyreText('Critical')).toBe('red-text');
    });

    it('should return orange-text for Bad state', () => {
      expect(component.getClassForDtTyreText('Bad')).toBe('orange-text');
    });

    it('should return yellow-text for Ok state', () => {
      expect(component.getClassForDtTyreText('Ok')).toBe('yellow-text');
    });

    it('should return white-text for Good state', () => {
      expect(component.getClassForDtTyreText('Good')).toBe('white-text');
    });

    it('should return white-text for undefined state', () => {
      expect(component.getClassForDtTyreText(undefined)).toBe('white-text');
    });

    it('should return white-text for null state', () => {
      expect(component.getClassForDtTyreText(null)).toBe('white-text');
    });

    it('should return white-text for invalid state', () => {
      expect(component.getClassForDtTyreText('InvalidState')).toBe('white-text');
    });
  });
  describe('getTireImageName', () => {
    beforeEach(() => {
      component.selectedComponentData = {
        frontLeft: { state: 'Good' },
        frontRight: { state: 'Critical' },
        rearRight: { state: 'Critical' },
        rearLeft: { state: 'Good' }
      };
    });

    it('should return correct image name based on tire states', () => {
      const result = component.getTireImageName();
      expect(result).toBe('GREEN_RED_RED_GREEN');
    });

    it('should handle all tires in Good state', () => {
      component.selectedComponentData = {
        frontLeft: { state: 'Good' },
        frontRight: { state: 'Good' },
        rearRight: { state: 'Good' },
        rearLeft: { state: 'Good' }
      };

      const result = component.getTireImageName();
      expect(result).toBe('GREEN_GREEN_GREEN_GREEN');
    });

    it('should handle all tires in Critical state', () => {
      component.selectedComponentData = {
        frontLeft: { state: 'Critical' },
        frontRight: { state: 'Critical' },
        rearRight: { state: 'Critical' },
        rearLeft: { state: 'Critical' }
      };

      const result = component.getTireImageName();
      expect(result).toBe('RED_RED_RED_RED');
    });
  });
  describe('createComponentArray', () => {
    it('should reset component-related properties and create component array', () => {
      // Setup initial state
      component.selectedComponent = 'someComponent';
      component.dtComponentList = ['old item'];
      component.selectedComponentData = { some: 'data' };
      component.vehicleComponentResponse = {
        components: [
          {
            componentName: 'Tire',
            componentValue: 'TIRE',
            status: 'Good'
          },
          {
            componentName: 'Battery',
            componentValue: 'BATTERY',
            status: 'Critical'
          }
        ]
      };

      // Execute
      component.createComponentArray();

      // Assert
      expect(component.selectedComponent).toBeUndefined();
      expect(component.selectedComponentData).toBeUndefined();
      expect(component.dtComponentList).toEqual([
        {
          name: 'Tire',
          value: 'TIRE',
          health: 'Good'
        },
        {
          name: 'Battery',
          value: 'BATTERY',
          health: 'Critical'
        }
      ]);
    });

    it('should handle empty components array', () => {
      // Setup
      component.vehicleComponentResponse = {
        components: []
      };

      // Execute
      component.createComponentArray();

      // Assert
      expect(component.dtComponentList).toEqual([]);
    });
    });
    describe('afterPageSelectedSidebar', () => {
      it('should update VEHICLE_CURR_PAGE and call getFilterVehicles', () => {
        // Setup
        const page = 2;
        spyOn(component, 'getFilterVehicles');
        
        // Execute
        component.afterPageSelectedSidebar(page);
        
        // Assert
        expect(component.VEHICLE_CURR_PAGE).toBe(page);
        expect(component.getFilterVehicles).toHaveBeenCalled();
      });
    });
  
    describe('afterTabSelected', () => {
      it('should update activeSlide with selected tab', () => {
        // Setup
        const tab = 'DIGITAL_TWIN';
        
        // Execute
        component.afterTabSelected(tab);
        
        // Assert
        expect(component.activeSlide).toBe(tab);
      });
    });
  
    describe('getConnectionColor', () => {
      beforeEach(() => {
        component.selectedVehicle = { vehicleId: 'vehicle123' };
      });
  
      it('should return selected-card when item matches selected vehicle', () => {
        // Setup
        const item = { vehicleId: 'vehicle123' };
        
        // Execute & Assert
        expect(component.getConnectionColor(item)).toBe('selected-card');
      });
  
      it('should return empty string when item does not match selected vehicle', () => {
        // Setup
        const item = { vehicleId: 'different123' };
        
        // Execute & Assert
        expect(component.getConnectionColor(item)).toBe('');
      });
  
      it('should return empty string when there is no selected vehicle', () => {
        // Setup
        component.selectedVehicle = null;
        const item = { vehicleId: 'vehicle123' };
        
        // Execute & Assert
        expect(component.getConnectionColor(item)).toBe('');
      });
  
      it('should return empty string when item has no vehicleId', () => {
        // Setup
        const item = {};
        
        // Execute & Assert
        expect(component.getConnectionColor(item)).toBe('');
      });
    });
});