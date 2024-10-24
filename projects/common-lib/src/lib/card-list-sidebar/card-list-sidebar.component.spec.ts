import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CardListSidebarComponent } from './card-list-sidebar.component';
import { VehicleResourceService } from 'api-lib';
import { LocalStorageService } from '../services/local-storage.service';
import { IntercomService } from '../services/intercom.service';
import { HttpClientModule } from '@angular/common/http';
import { MatDialogModule } from '@angular/material/dialog';
import { RouterTestingModule } from '@angular/router/testing';
import { ActivatedRoute } from '@angular/router';
import { of, Subscription } from 'rxjs';
import { NO_ERRORS_SCHEMA, SimpleChanges } from '@angular/core';
import { PaginationComponent } from '../pagination/pagination.component';
import { TranslateModule, TranslateService } from '@ngx-translate/core';

// describe('CardListSidebarComponent', () => {
//   let component: CardListSidebarComponent;
//   let fixture: ComponentFixture<CardListSidebarComponent>;
//   let vehicleResourceService: VehicleResourceService;
//   let localStorageService: LocalStorageService;
//   let intercomService: IntercomService;

//   beforeEach(async () => {
//     await TestBed.configureTestingModule({
//       declarations: [ CardListSidebarComponent ],
//       imports: [
//         HttpClientModule,
//         MatDialogModule,
//         RouterTestingModule
//       ],
//       providers: [
//         VehicleResourceService,
//         LocalStorageService,
//         IntercomService
//       ]
//     })
//     .compileComponents();
//   });

//   beforeEach(() => {
//     // Inject the dependencies
//     vehicleResourceService = TestBed.inject(VehicleResourceService);
//     localStorageService = TestBed.inject(LocalStorageService);
//     intercomService = TestBed.inject(IntercomService);
//     fixture = TestBed.createComponent(CardListSidebarComponent);
//     component = fixture.componentInstance;
//     fixture.detectChanges();
//   });

//   // it('should create', () => {
//   //   expect(component).toBeTruthy();
//   // });
// });




describe('CardListSidebarComponent', () => {
  let component: CardListSidebarComponent;
  let fixture: ComponentFixture<CardListSidebarComponent>;
  let mockVehicleResourceService;
  let mockLocalStorageService;
  let mockIntercomService;
  let mockActivatedRoute;

  beforeEach(async () => {
    mockVehicleResourceService = jasmine.createSpyObj(['getVehicleUsingGET']);
    mockLocalStorageService = jasmine.createSpyObj(['getItem', 'setItem']);
    mockIntercomService = jasmine.createSpyObj(['getISub', 'getPersist']);
    mockActivatedRoute = {
      paramMap: of(new Map().set('fleetId', '123'))
    };

    await TestBed.configureTestingModule({
      declarations: [CardListSidebarComponent],
      providers: [
        { provide: VehicleResourceService, useValue: mockVehicleResourceService },
        { provide: LocalStorageService, useValue: mockLocalStorageService },
        { provide: IntercomService, useValue: mockIntercomService },
        { provide: ActivatedRoute, useValue: mockActivatedRoute },
        TranslateService
      ],
      imports: [
        TranslateModule.forRoot()
      ],
      schemas: [NO_ERRORS_SCHEMA]
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CardListSidebarComponent);
    component = fixture.componentInstance;

    // Mock localStorage getItem return value
    mockLocalStorageService.getItem.and.returnValue(JSON.stringify('trip-mgmt'));

    // Mock IntercomService subscription
    mockIntercomService.getISub.and.returnValue(of({ customerId: '12345' }));

    // Mock VehicleResourceService method
    mockVehicleResourceService.getVehicleUsingGET.and.returnValue(of([]));

    // Mock IntercomService getPersist
    mockIntercomService.getPersist.and.returnValue(null);
    component.listOptions = {
      sortKeys: ['vin'],
      sortLabels: ['VIN'],
      list: [
        { vin: 'ABC123', name: 'Vehicle 1' },
        { vin: 'DEF456', name: 'Vehicle 2' },
        { vin: 'GHI789', name: 'Vehicle 3' }
      ],
      onSelectItem: jasmine.createSpy('onSelectItem'),
      paginationEnabled: true,
      showDelete: false,
      onDeleteItem: jasmine.createSpy('onDeleteItem')
    };

    fixture.detectChanges(); // Trigger initial data binding
  });

  afterEach(() => {
    if (component.selectedCustomerSubscription) {
      component.selectedCustomerSubscription.unsubscribe();
    }
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should initialize selectedModule and call getVehicleList on ngOnInit', () => {
    spyOn(component, 'getVehicleList');

    component.ngOnInit();

    expect(component.selectedModule).toEqual('trip-mgmt');
    expect(component.showvehicles).toBeTruthy();
    expect(mockIntercomService.getISub).toHaveBeenCalledWith('selectedCustomer');
    expect(component.selectedCustomerId).toEqual('12345');
    expect(component.getVehicleList).toHaveBeenCalledWith('123');
  });

  it('should call unsubscribe on ngOnDestroy', () => {
    component.selectedCustomerSubscription = new Subscription();
    spyOn(component.selectedCustomerSubscription, 'unsubscribe');

    component.ngOnDestroy();

    expect(component.selectedCustomerSubscription.unsubscribe).toHaveBeenCalled();
  });

  it('should call getVehicleList with correct fleetId from route params', () => {
    spyOn(component, 'getVehicleList');

    component.ngOnInit();

    expect(component.getVehicleList).toHaveBeenCalledWith('123');
  });
  describe('ngOnChanges', () => {
    it('should update content and select sidebar item when listOptions change', () => {
      const mockListOptions = {
        currentValue: {
          list: [{ id: 1, name: 'Vehicle 1' }, { id: 2, name: 'Vehicle 2' }]
        }
      };
      const changes: SimpleChanges = {
        listOptions: mockListOptions as any
      };
      spyOn(component, 'selectSidebarItem');
      mockIntercomService.getPersist.and.returnValue({ id: 1, name: 'Vehicle 1' });

      component.ngOnChanges(changes);

      expect(component.content).toEqual(mockListOptions.currentValue.list);
      expect(component.selectSidebarItem).toHaveBeenCalledWith({ id: 1, name: 'Vehicle 1' });
    });
  });

  describe('afterPageSelected', () => {
    it('should update current page and paginated content', () => {
      component.content = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
      component.PAGES = 2;
      component.PER_PAGE = 5;
      spyOn(PaginationComponent, 'processPages').and.returnValue([[1, 2, 3, 4, 5], [6, 7, 8, 9, 10]]);

      component.afterPageSelected(2);

      expect(component.CURR_PAGE).toBe(2);
      expect(component.paginatedContent).toEqual([[1, 2, 3, 4, 5], [6, 7, 8, 9, 10]]);
      expect(component.PAGES).toBe(2);
    });
  });

  describe('selectSidebarItem', () => {
    it('should update selectedVehicle and call onSelectItem for trip-mgmt module', () => {
      const mockItem = { id: 1, name: 'Test Vehicle' };
      component.selectedModule = 'trip-mgmt';

      component.selectSidebarItem(mockItem);

      expect(component.selectedVehicle).toEqual(mockItem);
      expect(mockLocalStorageService.setItem).toHaveBeenCalledWith('selectedVehicle', JSON.stringify(mockItem));
      expect(component.listOptions.onSelectItem).toHaveBeenCalledWith(mockItem);
    });

    it('should update selectedVehicle and call onSelectItem for trip-mgmt11 module', () => {
      const mockItem = { id: 1, name: 'Test Vehicle' };
      component.selectedModule = 'trip-mgmt11';

      component.selectSidebarItem(mockItem);

      expect(component.selectedVehicle).toEqual(mockItem);
      expect(mockLocalStorageService.setItem).toHaveBeenCalledWith('selectedVehicle', JSON.stringify(mockItem));
      expect(component.listOptions.onSelectItem).toHaveBeenCalledWith(mockItem);
    });
  });

  describe('onFilterClicked', () => {
    it('should toggle showFilter', () => {
      component.showFilter = false;
      component.onFilterClicked();
      expect(component.showFilter).toBe(true);

      component.onFilterClicked();
      expect(component.showFilter).toBe(false);
    });
  });

  describe('sortAlphabetically', () => {
    it('should sort data alphabetically in ascending order', () => {
      const data = [{ name: 'C' }, { name: 'A' }, { name: 'B' }];
      const result = component.sortAlphabateically(data, 'name', true);
      expect(result).toEqual([{ name: 'A' }, { name: 'B' }, { name: 'C' }]);
    });

    it('should sort data alphabetically in descending order', () => {
      const data = [{ name: 'A' }, { name: 'C' }, { name: 'B' }];
      const result = component.sortAlphabateically(data, 'name', false);
      expect(result).toEqual([{ name: 'C' }, { name: 'B' }, { name: 'A' }]);
    });

    it('should sort numeric data in ascending order', () => {
      const data = [{ value: 3 }, { value: 1 }, { value: 2 }];
      const result = component.sortAlphabateically(data, 'value', true);
      expect(result).toEqual([{ value: 1 }, { value: 2 }, { value: 3 }]);
    });

    it('should sort numeric data in descending order', () => {
      const data = [{ value: 1 }, { value: 3 }, { value: 2 }];
      const result = component.sortAlphabateically(data, 'value', false);
      expect(result).toEqual([{ value: 3 }, { value: 2 }, { value: 1 }]);
    });

    it('should handle missing keys gracefully', () => {
      const data = [{ name: 'A' }, { name: 'B' }, {}];
      const result = component.sortAlphabateically(data, 'name', true);
      expect(result).toEqual([{ name: 'A' }, { name: 'B' }, {}]);
    });
  });

  describe('afterSearch', () => {
    beforeEach(() => {
      component.listOptions = {
        sortKeys: ['vin'],
        sortLabels: ['VIN'],
        list: [
          { vin: 'ABC123', name: 'Vehicle 1' },
          { vin: 'DEF456', name: 'Vehicle 2' },
          { vin: 'GHI789', name: 'Vehicle 3' }
        ],
        onSelectItem: jasmine.createSpy('onSelectItem'),
        paginationEnabled: true,
        showDelete: false,
        onDeleteItem: jasmine.createSpy('onDeleteItem')
      };
      component.content = component.listOptions.list;
      spyOn(component, 'sortAlphabateically').and.callThrough();
      spyOn(PaginationComponent, 'processPages').and.returnValue([component.content]);
    });


    it('should update content and pagination when search is empty', () => {
      component.afterSearch({ search: '', value: component.listOptions.list });

      expect(component.content).toEqual(component.listOptions.list);
      expect(component.paginatedContent).toEqual([component.listOptions.list]);
      expect(component.PAGES).toBe(1);
    });
    

    it('should handle search when pagination is disabled', () => {
      component.listOptions.paginationEnabled = false;
      component.afterSearch({ search: 'ABC', value: [{ vin: 'ABC123', name: 'Vehicle 1' }] });

      expect(component.content).toEqual([{ vin: 'ABC123', name: 'Vehicle 1' }]);
      expect(component.sortAlphabateically).toHaveBeenCalled();
    });
  });

  describe('getConnectionColor', () => {
    it('should return "selected-card" for matching vehicleId in trip-mgmt module', () => {
      component.selectedModule = 'trip-mgmt';
      component.selectedVehicle = { vehicleId: 123 };
      const item = { vehicleId: 123 };

      const result = component.getConnectionColor(item);

      expect(result).toBe('selected-card');
    });

    it('should return empty string for non-matching vehicleId in trip-mgmt module', () => {
      component.selectedModule = 'trip-mgmt';
      component.selectedVehicle = { vehicleId: 123 };
      const item = { vehicleId: 456 };

      const result = component.getConnectionColor(item);

      expect(result).toBe('');
    });

    it('should return "selected-card" for matching tripId in trip-mgmt11 module', () => {
      component.selectedModule = 'trip-mgmt11';
      component.selectedVehicle = { tripId: 'ABC123' };
      const item = { tripId: 'ABC123' };

      const result = component.getConnectionColor(item);

      expect(result).toBe('selected-card');
    });

    it('should return empty string for non-matching tripId in trip-mgmt11 module', () => {
      component.selectedModule = 'trip-mgmt11';
      component.selectedVehicle = { tripId: 'ABC123' };
      const item = { tripId: 'DEF456' };

      const result = component.getConnectionColor(item);

      expect(result).toBe('');
    });
  });

  describe('getBorderColor', () => {
    it('should return red border for "Out of Service" status', () => {
      const item = { faultStatus: 'Out of Service' };
      expect(component.getBorderColor(item)).toBe('5px solid #df1e16');
    });

    it('should return orange border for "Degraded" status', () => {
      const item = { faultStatus: 'Degraded' };
      expect(component.getBorderColor(item)).toBe('5px solid #ffa400');
    });

    it('should return green border for any other status', () => {
      const item = { faultStatus: 'Normal' };
      expect(component.getBorderColor(item)).toBe('5px solid #239237');
    });

    it('should handle case-insensitive status', () => {
      const item = { faultStatus: 'out of service' };
      expect(component.getBorderColor(item)).toBe('5px solid #df1e16');
    });

    it('should handle undefined faultStatus', () => {
      const item = {};
      expect(component.getBorderColor(item)).toBe('5px solid #239237');
    });
  });
  describe('afterSearch', () => {
    it('should handle empty search with pagination enabled', () => {
      spyOn(PaginationComponent, 'processPages').and.returnValue([[{ vin: 'ABC123' }]]);
      component.afterSearch({ search: '', value: component.listOptions.list });
      expect(component.content).toEqual(component.listOptions.list);
      expect(component.paginatedContent).toEqual([[{ vin: 'ABC123' }]]);
      expect(component.PAGES).toBe(1);
    });

    it('should handle non-empty search with pagination enabled', () => {
      spyOn(PaginationComponent, 'processPages').and.returnValue([[{ vin: 'ABC123' }]]);
      component.afterSearch({ search: 'ABC', value: [{ vin: 'ABC123', name: 'Vehicle 1' }] });
      expect(component.content).toEqual([{ vin: 'ABC123', name: 'Vehicle 1' }]);
      expect(component.paginatedContent).toEqual([[{ vin: 'ABC123' }]]);
      expect(component.PAGES).toBe(1);
    });

    it('should handle empty search result with pagination enabled', () => {
      spyOn(PaginationComponent, 'processPages').and.returnValue([]);
      component.afterSearch({ search: 'XYZ', value: [] });
      expect(component.content).toEqual([]);
      expect(component.paginatedContent).toEqual([]);
      expect(component.PAGES).toBe(0);
    });

    it('should handle search with pagination disabled', () => {
      component.listOptions.paginationEnabled = false;
      component.afterSearch({ search: 'ABC', value: [{ vin: 'ABC123', name: 'Vehicle 1' }] });
      expect(component.content).toEqual([{ vin: 'ABC123', name: 'Vehicle 1' }]);
    });

    it('should sort content when sortKeys are provided', () => {
      component.listOptions.sortKeys = ['vin'];
      component.afterSearch({ search: '', value: [
        { vin: 'DEF456', name: 'Vehicle 2' },
        { vin: 'ABC123', name: 'Vehicle 1' },
      ]});
      expect(component.content[0].vin).toBe('ABC123');
    });

    it('should sort content when no sortKeys are provided', () => {
      component.listOptions.sortKeys = [];
      component.afterSearch({ search: '', value: [
        { name: 'Vehicle B' },
        { name: 'Vehicle A' },
      ]});
      expect(component.content[0].name).toBe('Vehicle 1');
    });
  });

  // Additional tests to cover other methods and edge cases

  describe('sortAlphabateically', () => {
    it('should sort strings alphabetically', () => {
      const data = [{ name: 'C' }, { name: 'A' }, { name: 'B' }];
      const result = component.sortAlphabateically(data, 'name', true);
      expect(result.map(item => item.name)).toEqual(['A', 'B', 'C']);
    });

    it('should sort numbers', () => {
      const data = [{ value: 3 }, { value: 1 }, { value: 2 }];
      const result = component.sortAlphabateically(data, 'value', true);
      expect(result.map(item => item.value)).toEqual([1, 2, 3]);
    });

    it('should handle descending order', () => {
      const data = [{ name: 'A' }, { name: 'C' }, { name: 'B' }];
      const result = component.sortAlphabateically(data, 'name', false);
      expect(result.map(item => item.name)).toEqual(['C', 'B', 'A']);
    });
  });

  describe('getConnectionColor', () => {
    it('should return "selected-card" for matching vehicleId in trip-mgmt module', () => {
      component.selectedModule = 'trip-mgmt';
      component.selectedVehicle = { vehicleId: 123 };
      expect(component.getConnectionColor({ vehicleId: 123 })).toBe('selected-card');
    });

    it('should return "" for non-matching vehicleId in trip-mgmt module', () => {
      component.selectedModule = 'trip-mgmt';
      component.selectedVehicle = { vehicleId: 123 };
      expect(component.getConnectionColor({ vehicleId: 456 })).toBe('');
    });

    it('should return "selected-card" for matching tripId in trip-mgmt11 module', () => {
      component.selectedModule = 'trip-mgmt11';
      component.selectedVehicle = { tripId: 'ABC123' };
      expect(component.getConnectionColor({ tripId: 'ABC123' })).toBe('selected-card');
    });
  });

  describe('getBorderColor', () => {
    it('should return red border for "Out of Service" status', () => {
      expect(component.getBorderColor({ faultStatus: 'Out of Service' })).toBe('5px solid #df1e16');
    });

    it('should return orange border for "Degraded" status', () => {
      expect(component.getBorderColor({ faultStatus: 'Degraded' })).toBe('5px solid #ffa400');
    });

    it('should return green border for any other status', () => {
      expect(component.getBorderColor({ faultStatus: 'Normal' })).toBe('5px solid #239237');
    });
  });

  it('should set showtrips to true when selectedModule is trip-mgmt11', () => {
    mockLocalStorageService.getItem.and.returnValue(JSON.stringify('trip-mgmt11'));
    component.selectedModule = 'trip-mgmt11';
  
    component.ngOnInit();
  
    expect(component.showtrips).toBe(true);
  });

  it('should sort alphabetically when searchModel is not empty and listOptions.paginationEnabled is true', () => {
    component.listOptions = {
      paginationEnabled: true,
      sortKeys: [],
      sortLabels: [], 
      list: [
        { id: 1, name: 'Vehicle 2' },
        { id: 2, name: 'Vehicle 1' },
        { id: 3, name: 'Vehicle 3' }
      ],
      onSelectItem: jasmine.createSpy('onSelectItem'),
      onDeleteItem: jasmine.createSpy('onDeleteItem'),
      showDelete: false 
    };
    mockLocalStorageService.getItem.and.returnValue(JSON.stringify('trip-mgmt'));
    const search = { search: 'a', value: component.listOptions.list };
    spyOn(component, 'sortAlphabateically');
  
    component.afterSearch(search);
  
    expect(component.sortAlphabateically).toHaveBeenCalledTimes(1);
    expect(component.sortAlphabateically).toHaveBeenCalledWith(component.listOptions.list, 'id');
  });

  it('should sort alphabetically when listOptions.paginationEnabled is false and searchModel is not empty', () => {
    component.listOptions = {
      paginationEnabled: false,
      sortKeys: [],
      sortLabels: [],
      list: [
        { id: 1, name: 'Vehicle 2', otherKey: 'otherValue' },
        { id: 2, name: 'Vehicle 1', otherKey: 'otherValue' },
        { id: 3, name: 'Vehicle 3', otherKey: 'otherValue' }
      ],
      onSelectItem: jasmine.createSpy('onSelectItem'),
      onDeleteItem: jasmine.createSpy('onDeleteItem'),
      showDelete: false
    };
    mockLocalStorageService.getItem.and.returnValue(JSON.stringify('trip-mgmt'));
    const search = { search: 'a', value: component.listOptions.list };
    spyOn(component, 'sortAlphabateically');
    component.sortIndex = 1; 
  
    component.afterSearch(search);
  
    expect(component.sortAlphabateically).toHaveBeenCalledTimes(1);
    expect(component.sortAlphabateically).toHaveBeenCalledWith(component.listOptions.list, 'name');
  });

});
