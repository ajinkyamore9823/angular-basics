import { ComponentFixture, TestBed , tick, flush, fakeAsync} from '@angular/core/testing';
import { EditVehiclesDriverComponent } from './edit-vehicles-driver.component';
import { FormBuilder, ReactiveFormsModule, FormsModule } from '@angular/forms';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import { of, BehaviorSubject, throwError } from 'rxjs';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { DriverScoreControllerService, FilterVehiclesResourceService, PlanTripControllerService } from 'api-lib';
import { IntercomService } from 'common-lib';
import { VehicleFiltersResponseDTO } from 'api-lib/model/vehicleFiltersResponseDTO';
import { ChangeDetectorRef } from '@angular/core';
import { RouterTestingModule } from '@angular/router/testing';
import { ActivatedRoute, Router } from '@angular/router';
import { EditConfirmationPopupComponent } from '../../components/edit-confirmation-popup/edit-confirmation-popup.component';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonToggleModule } from '@angular/material/button-toggle';
import { HttpResponse, HttpEventType } from '@angular/common/http';
import { PlanTripDTO } from 'api-lib/model/planTripDTO';
import { PlanTripResponseDTO } from 'api-lib/model/planTripResponseDTO';

describe('EditVehiclesDriverComponent', () => {
  let component: EditVehiclesDriverComponent;
  let fixture: ComponentFixture<EditVehiclesDriverComponent>;
  let mockDialog: jasmine.SpyObj<MatDialog>;
  let mockChangeDetectorRef: jasmine.SpyObj<ChangeDetectorRef>;
  let mockFilterVehiclesResourceService: jasmine.SpyObj<FilterVehiclesResourceService>;
  let mockIntercomService: jasmine.SpyObj<IntercomService>;
  let mockPlanTripControllerService: jasmine.SpyObj<PlanTripControllerService>;
  let mockTranslateService: jasmine.SpyObj<TranslateService>;
  let mockDriverScoreControllerService: jasmine.SpyObj<DriverScoreControllerService>;
  
  let mockRouter: jasmine.SpyObj<Router>;
  
  beforeEach(async () => {
    const intercomServiceSpy = jasmine.createSpyObj('IntercomService', ['setSelectedModule', 'getISub']);
    const translateServiceSpy = jasmine.createSpyObj('TranslateService', ['instant']);
    mockDialog = jasmine.createSpyObj('MatDialog', ['open']);
    mockChangeDetectorRef = jasmine.createSpyObj('ChangeDetectorRef', ['detectChanges']);
    mockFilterVehiclesResourceService = jasmine.createSpyObj('FilterVehiclesResourceService', ['getFilteredVehiclesListUsingPOST']);
    mockIntercomService = jasmine.createSpyObj('IntercomService', ['setSelectedModule', 'showToaster', 'getISub']);
    mockPlanTripControllerService = jasmine.createSpyObj('PlanTripControllerService', ['getTripByTripIdUsingGET']);
    mockTranslateService = jasmine.createSpyObj('TranslateService', ['instant']);
    mockIntercomService = jasmine.createSpyObj('IntercomService', ['setSelectedModule', 'showToaster', 'getISub']);
    mockPlanTripControllerService = jasmine.createSpyObj('PlanTripControllerService', ['getTripByTripIdUsingGET']);
    mockDriverScoreControllerService = jasmine.createSpyObj('DriverScoreControllerService', ['getDriverDetailsUsingGET']);

    mockRouter = jasmine.createSpyObj('Router', ['navigate']);
    mockIntercomService.getISub.and.returnValue(new BehaviorSubject({ customerId: '123' }));

    
    mockPlanTripControllerService.getTripByTripIdUsingGET.and.returnValue(of(new HttpResponse<PlanTripDTO>({
      body: {
        tripId : 1,
        tripName: 'Test Trip',
        
      }
    })));

    await TestBed.configureTestingModule({
      declarations: [ EditVehiclesDriverComponent ],
      imports: [
        ReactiveFormsModule,
        FormsModule,
        TranslateModule.forRoot(),
        RouterTestingModule,
        NoopAnimationsModule,
        MatSelectModule,
        MatButtonToggleModule
      ],
      providers: [
        FormBuilder,
        { provide: MatDialog, useValue: mockDialog },
        { provide: ChangeDetectorRef, useValue: mockChangeDetectorRef },
        { provide: IntercomService, useValue: mockIntercomService },
        { provide: FilterVehiclesResourceService, useValue: mockFilterVehiclesResourceService },
        { provide: PlanTripControllerService, useValue: mockPlanTripControllerService },
        { provide: DriverScoreControllerService, useValue: {} },
        { provide: TranslateService, useValue: mockTranslateService },
        { provide: DriverScoreControllerService, useValue: mockDriverScoreControllerService },
        { provide: Router, useValue: mockRouter },
        {
          provide: ActivatedRoute,
          useValue: {
            queryParams: of({ tripId: '1' })
          }
        },
        TranslateService,
      ]
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(EditVehiclesDriverComponent);
    component = fixture.componentInstance;
    const planTripControllerServiceMock = {
      getTripByTripIdUsingGET: jasmine.createSpy('getTripByTripIdUsingGET').and.returnValue(of({
        tripName: 'Test Trip',
        vehicleDriverMappings: [
          { vin: 'VIN123', driverId: 'Driver1', registrationNo: 'Reg123' },
          { vin: 'VIN456', driverId: 'Driver2', registrationNo: 'Reg456' }
        ]
      }))
    };
    
    
    component.selectedVins = [];
    component.assignedVins = [];
    component.selectedVinsAndDriver = [];
    component.selectedTableData = [];
    component.filterApiRes = [];
    component.selectedFilters = [];
    component.allFilterNameArray = [];
    component.isListView = true;

    component.vehicleForm = new FormBuilder().group({
      vehicleType: ['Car'] 
    });

    jasmine.getEnv().allowRespy(true);
    
    spyOn(component, 'createForm');
    spyOn(component, 'getTripDetailsByTripId');
    spyOn(component, 'getMasterFilter');
    spyOn(component, 'getDriverList');
    fixture.detectChanges();
    component.data = { tripId: '1' }; 
    spyOn(component, 'getVinList');
    component.vehicleForm = new FormBuilder().group({
      vehicleType: ['Car']
    });
    component.selectedCustomerId = '123';
    component['filterVehiclesResourceService'] = mockFilterVehiclesResourceService;
    fixture.detectChanges(); 
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('onInputChange', () => {
    it('should update searchText and call getVinList when input is empty', () => {
      component.onInputChange('');
      expect(component.searchText).toBe('');
      expect(component.CURR_PAGE).toBe(1);
      expect(component.getVinList).toHaveBeenCalled();
    });
  
    it('should update searchText but not call getVinList when input is not empty', () => {
      component.onInputChange('test');
      expect(component.searchText).toBe('test');
      expect(component.getVinList).not.toHaveBeenCalled();
    });
  });

  describe('manageFilter', () => {
    it('should update selectedFilters based on filterApiRes', () => {
      component.filterApiRes = [
        {
          filterName: 'testFilter',
          filterParameters: [
            { isActive: true, paramName: 'param1' },
            { isActive: false, paramName: 'param2' },
          ]
        }
      ];
      component.selectedFilters = [{ filterName: 'testFilter', testFilter: [] }];
      component.manageFilter();
      expect(component.selectedFilters[0]['testFilter']).toEqual(['param1']);
    });
  });

  describe('toggleSelection', () => {
    beforeEach(() => {
      component.allFilterNameArray = ['All'];
      component.selectedFilters = [{ filterName: 'testFilter', testFilter: [] }];
    });

    it('should handle "select all" case when checked', () => {
      const event = { checked: true };
      const element = { paramName: 'All' };
      const parentObj = { filterName: 'testFilter', filterParameters: [{ paramName: 'param1' }, { paramName: 'param2' }] };
      component.toggleSelection(event, element, parentObj, 0);
      expect(component.selectedFilters[0]['testFilter']).toEqual(['param1', 'param2']);
    });

    it('should handle "select all" case when unchecked', () => {
      const event = { checked: false };
      const element = { paramName: 'All' };
      const parentObj = { filterName: 'testFilter' };
      component.toggleSelection(event, element, parentObj, 0);
      expect(component.selectedFilters[0]['testFilter']).toEqual([]);
    });

    it('should handle normal filter selection', () => {
      const event = { checked: true };
      const element = { paramName: 'param1' };
      const parentObj = { filterName: 'testFilter' };
      component.toggleSelection(event, element, parentObj, 0);
      expect(component.selectedFilters[0]['testFilter']).toEqual(['param1']);
    });
  });

  describe('toggleView', () => {
    it('should toggle isListView', () => {
      component.isListView = true;
      component.toggleView();
      expect(component.isListView).toBeFalsy();
    });
  });

  describe('onAssignClick', () => {

    it('should not update data when dialog result is false', () => {
      const mockDialogRef = {
        afterClosed: () => of(false),
        close: jasmine.createSpy('close'),
        backdropClick: () => of(null),
        keydownEvents: () => of(null),
        updatePosition: jasmine.createSpy('updatePosition'),
        updateSize: jasmine.createSpy('updateSize'),
      } as any;

      mockDialog.open.and.returnValue(mockDialogRef);
      
      component.selectedVinsAndDriver = [{ vin: '123', registrationNo: 'ABC123' }];
      const initialTableData = [...component.selectedTableData];
      component.onAssignClick();
      
      expect(mockDialog.open).toHaveBeenCalledWith(EditConfirmationPopupComponent);
      expect(component.selectedTableData).toEqual(initialTableData);
      expect(component.isVehicleSelected).toBeFalsy();
      expect(component.assignedVins).toEqual([]);
      expect(mockChangeDetectorRef.detectChanges).not.toHaveBeenCalled();
    });
  });

  describe('isAssignBtnDisabled', () => {
    it('should return false when selectedVins and assignedVins have different lengths', () => {
      component.selectedVins = ['1', '2'];
      component.assignedVins = ['1'];
      expect(component.isAssignBtnDisabled()).toBeFalsy();
    });

    it('should return true when all selectedVins are in assignedVins', () => {
      component.selectedVins = ['1', '2'];
      component.assignedVins = ['1', '2'];
      expect(component.isAssignBtnDisabled()).toBeTruthy();
    });

    it('should return false when not all selectedVins are in assignedVins', () => {
      component.selectedVins = ['1', '2', '3'];
      component.assignedVins = ['1', '2'];
      expect(component.isAssignBtnDisabled()).toBeFalsy();
    });
  });
  describe('onRowCheckboxClick', () => {
    it('should remove item if it exists', () => {
      const item = { vin: '123', driverId: '456', registrationNumber: 'ABC123', make: 'Toyota', model: 'Corolla' };
      component.selectedVinsAndDriver = [{ vin: '123', driverId: '456', registrationNo: 'ABC123', make: 'Toyota Corolla' }];
      component.onRowCheckboxClick(item);
      expect(component.selectedVinsAndDriver.length).toBe(0);
      expect(component.isVehicleSelected).toBeTruthy();
    });

    it('should add item if it does not exist', () => {
      const item = { vin: '123', driverId: '456', registrationNumber: 'ABC123', make: 'Toyota', model: 'Corolla' };
      component.selectedVinsAndDriver = [];
      component.onRowCheckboxClick(item);
      expect(component.selectedVinsAndDriver.length).toBe(1);
      expect(component.selectedVinsAndDriver[0]).toEqual({
        vin: '123',
        driverId: '456',
        registrationNo: 'ABC123',
        make: 'Toyota Corolla'
      });
    });
  });

  describe('deselectVehicle', () => {
    it('should update selectedTableData and assignedVins', () => {
      component.selectedVinsAndDriver = [{ vin: '123', registrationNo: 'ABC123' }];
      component.deselectVehicle();
      expect(component.selectedTableData).toEqual([{ vin: '123', registrationNumber: 'ABC123', registrationNo: 'ABC123' }]);
      expect(component.assignedVins).toEqual(['123']);
      expect(component.isVehicleSelected).toBeTruthy();
    });
  });

  describe('afterPageSelected', () => {
    it('should update CURR_PAGE and call getVinList', () => {
      component.afterPageSelected(2);
      expect(component.CURR_PAGE).toBe(2);
      expect(component.getVinList).toHaveBeenCalled();
    });
  });
  describe('getFilterString', () => {
    it('should return correct filter string', () => {
      component.selectedFilters = [
        { filterName: 'vehicle_type', vehicle_type: [] },
        { filterName: 'make', make: ['Toyota', 'Honda'] }
      ];
      component.allFilterNameArray = [];
      
      
      const result = component.getFilterString();
      expect(result).toBe('{"$and":[{"vehicle_type":{"$in":["Car"]}},{"make":{"$in":["Toyota","Honda"]}}]}');
    });
  });

  describe('onApplyFilterClick', () => {
    it('should reset CURR_PAGE and call getVinList', () => {
      component.onApplyFilterClick();
      expect(component.CURR_PAGE).toBe(1);
      expect(component.getVinList).toHaveBeenCalled();
    });
  });

  describe('afterSelectingPageSize', () => {
    it('should update selectedPageSize and CURR_PAGE, and call getVinList', () => {
      component.afterSelectingPageSize({ value: 20 });
      expect(component.selectedPageSize).toBe(20);
      expect(component.CURR_PAGE).toBe(1);
      expect(component.getVinList).toHaveBeenCalled();
    });
  });


  describe('onRestClick', () => {
    it('should call createFilterArr', () => {
      spyOn(component, 'createFilterArr');
      component.onRestClick();
      expect(component.createFilterArr).toHaveBeenCalled();
    });
  });

  describe('onRestClick', () => {
    it('should call createFilterArr', () => {
      spyOn(component, 'createFilterArr');
      component.onRestClick();
      expect(component.createFilterArr).toHaveBeenCalled();
    });
  });

  

  describe('searchBtnClick', () => {
    it('should reset CURR_PAGE and call getVinList', () => {
      
  
      component.searchBtnClick();
      expect(component.CURR_PAGE).toBe(1);
      expect(component.getVinList).toHaveBeenCalled();
    });
  });


  describe('onDriverSelect', () => {
    it('should update selectedVinsAndDriver when driver is not already assigned', () => {
      component.selectedVinsAndDriver = [{ vin: '123', driverId: '456' }];
      const event = { value: { driverId: '789', driverName: 'New Driver' } };
      const row = { vin: '123' };

      component.onDriverSelect(event, row);

      expect(component.selectedVinsAndDriver[0].driverId).toBe('789');
      expect(component.selectedVinsAndDriver[0].driverName).toBe('New Driver');
    });

    it('should show error when driver is already assigned', () => {
      component.selectedVinsAndDriver = [{ vin: '123', driverId: '789' }];
      const event = { value: { driverId: '789', driverName: 'Existing Driver' } };
      const row = { vin: '456' };

      mockTranslateService.instant.and.returnValue('Error');
      component.onDriverSelect(event, row);

      expect(mockIntercomService.showToaster).toHaveBeenCalled();
    });
  });

  describe('onCloseDriver', () => {
    it('should reset driverList and clear driverSearchText', () => {
      component.driverListOriginal = [{ id: 1, name: 'Driver 1' }, { id: 2, name: 'Driver 2' }];
      component.driverList = [{ id: 1, name: 'Driver 1' }];
      component.driverSearchText = 'Driver';

      component.onCloseDriver();

      expect(component.driverList).toEqual(component.driverListOriginal);
      expect(component.driverSearchText).toBe('');
    });
  });

  describe('filterDriver', () => {
    it('should filter driverList based on input', () => {
      component.driverListOriginal = [
        { driverName: 'John Doe' },
        { driverName: 'Jane Smith' },
        { driverName: 'Bob Johnson' }
      ];

      component.filterDriver('john');

      expect(component.driverList.length).toBe(2);
      expect(component.driverList[0].driverName).toBe('John Doe');
    });
  });

  describe('getValue', () => {
    it('should return correct driver when vin is in selectedVinsAndDriver', () => {
      component.selectedVinsAndDriver = [{ vin: '123', driverId: '456' }];
      component.driverListOriginal = [{ driverId: '456', name: 'Driver 1' }];

      const result = component.getValue({ vin: '123' });

      expect(result).toEqual({ driverId: '456', name: 'Driver 1' });
    });
  });

  describe('getLabelForDriver', () => {
    it('should return correct driver name when vin is in selectedVinsAndDriver', () => {
      component.selectedVinsAndDriver = [{ vin: '123', driverId: '456' }];
      component.driverListOriginal = [{ driverId: '456', driverName: 'Driver 1' }];

      const result = component.getLabelForDriver({ vin: '123' });

      expect(result).toBe('Driver 1');
    });
  });

  describe('onFilterSelection', () => {
    it('should update selectedFilterOption', () => {
      component.onFilterSelection('Option 1');
      expect(component.selectedFilterOption).toBe('Option 1');
    });
  });

  describe('createFilterArr', () => {
    it('should create selected filters array based on filter API response', () => {
      component.filterApiRes = [
        { filterName: 'make', filterDisplayName: 'Make' },
        { filterName: 'model', filterDisplayName: 'Model' }
      ];

      component.createFilterArr();

      expect(component.selectedFilters).toEqual([
        { filterName: 'make', make: [] },
        { filterName: 'model', model: [] }
      ]);
    });
  });
  describe('ngOnInit', () => {
    it('should initialize component and subscribe to selectedCustomer', () => {
      const mockCustomerData = new BehaviorSubject({ customerId: '123' });
      mockIntercomService.getISub.and.returnValue(mockCustomerData);

      component.ngOnInit();

      expect(mockIntercomService.setSelectedModule).toHaveBeenCalledWith('trip-mgmt');
      expect(component.createForm).toHaveBeenCalled();
      expect(component.getTripDetailsByTripId).toHaveBeenCalledWith('1');
      expect(component.getMasterFilter).toHaveBeenCalled();
      expect(component.getDriverList).toHaveBeenCalled();
      expect(component.getVinList).toHaveBeenCalled();
    });
  });


  describe('goToEditTripPlanning', () => {
    it('should navigate to edit trip planning page with correct query params', () => {
      // Set up the component's data property
      component.data = { tripId: '1' };  // This should match what's actually in the component
  
      component.goToEditTripPlanning();
  
      expect(mockRouter.navigate).toHaveBeenCalledWith(
        ['/screens/trip-planning/edit-trip-vehicle-details'],
        { queryParams: { tripId: '1' } }  // Update this to match the actual tripId
      );
    });
  });

  describe('saveVehiclesDetails', () => {
    it('should be defined', () => {
      expect(component.saveVehiclesDetails).toBeDefined();
    });
  });
  
  // Individual test for onAssignClick
  it('should update data when onAssignClick is called and dialog result is true', fakeAsync(() => {
    const mockDialogRef = {
      afterClosed: () => of(true)
    };
    mockDialog.open.and.returnValue(mockDialogRef as any);
    
    component.selectedVinsAndDriver = [{ vin: '123', driverId: '456', registrationNo: 'ABC123' }];
    component.onAssignClick();
    tick();
    
    expect(component.selectedTableData).toEqual([{ vin: '123', driverId: '456', registrationNo: 'ABC123', registrationNumber: 'ABC123' }]);
    expect(component.isVehicleSelected).toBeTruthy();
    expect(component.assignedVins).toEqual(['123']);
  }));
  
  // Individual test for getDriverList
  it('should fetch and update driver list when getDriverList is called', async () => {
    const fixture = TestBed.createComponent(EditVehiclesDriverComponent);
    const component = fixture.componentInstance;
    const mockDriverScoreControllerService = {
      getDriverDetailsUsingGET: jasmine.createSpy().and.returnValue(of([
        { driverId: 1, driverName: 'Driver 1' },
        { driverId: 2, driverName: 'Driver 2' }
      ]))
    };
  
    component['driverScoreControllerService'] = mockDriverScoreControllerService as any;
    component.selectedCustomerId = '123';
  
    await component.getDriverList();
  
    expect(component.driverList.length).toBe(2);
    expect(component.driverList[0].driverName).toBe('Driver 1');
    expect(component.driverListOriginal.length).toBe(2);
  });
});