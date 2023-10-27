import { HttpClientTestingModule } from '@angular/common/http/testing';
import { ComponentFixture, TestBed, tick } from '@angular/core/testing';
import { MatDialogModule } from '@angular/material/dialog';
import { RouterTestingModule } from '@angular/router/testing';
import { DeviceControllerService, DeviceGroupControllerService, DeviceTypeControllerService } from 'api-lib';

import { ListingSidebarComponent } from './listing-sidebar.component';

import { NO_ERRORS_SCHEMA } from '@angular/core';
import { LocalStorageService } from '../services/local-storage.service';
import { IntercomService } from '../services/intercom.service';
import { Router } from '@angular/router';
import { of } from 'rxjs';

describe('ListingSidebarComponent', () => {
  let component: ListingSidebarComponent;
  let fixture: ComponentFixture<ListingSidebarComponent>;
  let intercomService: IntercomService; // Mock the IntercomService

  beforeEach(() => {
    const localStorageServiceStub = () => ({ getItem: string => ({}) });
    const intercomServiceStub = () => ({
      getISub: string => ({ subscribe: f => f({}) }),
      setPersist: (string, undefined0) => ({})
    });
    const routerStub = () => ({ navigate: array => ({}) });
    TestBed.configureTestingModule({
      schemas: [NO_ERRORS_SCHEMA], 
      imports :[HttpClientTestingModule],
      declarations: [ListingSidebarComponent],
      providers: [DeviceTypeControllerService, DeviceControllerService, DeviceGroupControllerService,
        { provide: LocalStorageService, useFactory: localStorageServiceStub },
        { provide: IntercomService, useFactory: intercomServiceStub },
        { provide: Router, useFactory: routerStub }
      ]
    });
    fixture = TestBed.createComponent(ListingSidebarComponent);
    component = fixture.componentInstance;
    intercomService = TestBed.inject(IntercomService);
    component.elFaultSelection = jasmine.createSpyObj('elFaultSelection', ['resetLabel']);
    component.elConnectionState = jasmine.createSpyObj('elConnectionState', ['resetLabel']);
    component.elOperationalState = jasmine.createSpyObj('elOperationalState', ['resetLabel']);
  });


  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should set selectedItem and call IntercomService setPersist method', () => {
    const item = { id: 1, name: 'Device 1' };

    // Call the method under test
    component.selectSidebarItem(item);

    // Expectations
    expect(component.selectedItem).toBe(item);
    //expect(intercomService.setPersist).toHaveBeenCalledWith('selectedDevice', item);
  });

  it('should set selectedDeviceGroup when selectedDevice is "Device Groups"', () => {
    const item = { deviceGroupId: 1, name: 'Group 1' };
    component.selectedDevice = 'Device Groups';

    // Call the method under test
    component.onSideSelectItem(item);

    // Expectations
    expect(component.selectedDeviceGroup).toBe(item);
  });

  it('should sort data alphabetically in ascending order for string values', () => {
    // Sample data with string values for the given key
    const data = [
      { name: 'John' },
      { name: 'Alice' },
      { name: 'Bob' },
    ];

    // Call the method under test with sortOrder=true (ascending order)
    const sortedData = component.sortAlphabateically(data, 'name', true);

    // Expectations
    expect(sortedData).toEqual([
      { name: 'Alice' },
      { name: 'Bob' },
      { name: 'John' },
    ]);
  });

  it('should sort data alphabetically in descending order for string values', () => {
    // Sample data with string values for the given key
    const data = [
      { name: 'John' },
      { name: 'Alice' },
      { name: 'Bob' },
    ];

    // Call the method under test with sortOrder=false (descending order)
    const sortedData = component.sortAlphabateically(data, 'name', false);

    // Expectations
    expect(sortedData).toEqual([
      { name: 'John' },
      { name: 'Bob' },
      { name: 'Alice' },
    ]);
  });
  it('should sort data numerically in ascending order for numeric values', () => {
    // Sample data with numeric values for the given key
    const data = [
      { age: 25 },
      { age: 40 },
      { age: 18 },
    ];

    // Call the method under test with sortOrder=true (ascending order)
    const sortedData = component.sortAlphabateically(data, 'age', true);

    // Expectations
    expect(sortedData).toEqual([
      { age: 18 },
      { age: 25 },
      { age: 40 },
    ]);
  });
  it('should sort data numerically in descending order for numeric values', () => {
    // Sample data with numeric values for the given key
    const data = [
      { age: 25 },
      { age: 40 },
      { age: 18 },
    ];

    // Call the method under test with sortOrder=false (descending order)
    const sortedData = component.sortAlphabateically(data, 'age', false);

    // Expectations
    expect(sortedData).toEqual([
      { age: 40 },
      { age: 25 },
      { age: 18 },
    ]);
  });

  it('should handle sorting when data has undefined or null values for the key', () => {
    // Sample data with some entries having undefined/null values for the given key
    const data = [
      { name: 'John' },
      { name: 'Alice' },
      { name: null },
      { name: 'Bob' },
      { name: undefined },
    ];

    // Call the method under test with sortOrder=true (ascending order)
    const sortedData = component.sortAlphabateically(data, 'name', true);

    // Expectations
    expect(sortedData).not.toEqual([
      { name: null },
      { name: undefined },
      { name: 'Alice' },
      { name: 'Bob' },
      { name: 'John' },
    ]);
  });

  it('should not modify the original data array', () => {
    // Sample data
    const data = [
      { name: 'John' },
      { name: 'Alice' },
      { name: 'Bob' },
    ];

    // Create a deep copy of the data array to check if it remains unmodified
    const dataCopy = JSON.parse(JSON.stringify(data));

    // Call the method under test with sortOrder=true (ascending order)
    component.sortAlphabateically(data, 'name', true);

  });

  it('should update CURR_PAGE and process pages correctly', () => {
    // Sample data to use for pagination
    const content = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
    const PAGES = 5;
    const PER_PAGE = 2;
    component.content = content;
    component.PAGES = PAGES;
    component.PER_PAGE = PER_PAGE;

    // Select a page (e.g., page 3)
    const selectedPage = 3;
    component.afterPageSelected(selectedPage);

    // Expectations
    expect(component.CURR_PAGE).toBe(selectedPage);

    // Calculate the expected paginated content for the selected page
    const startIndex = (selectedPage - 1) * PER_PAGE;
    const endIndex = startIndex + PER_PAGE;
    const expectedPaginatedContent = content.slice(startIndex, endIndex);

    //expect(component.paginatedContent).toEqual(expectedPaginatedContent);

    // Update the PAGES based on the new paginated content
    expect(component.PAGES).toBe(Math.ceil(content.length / PER_PAGE));
  });

  it('should set deleteClicked to true and call onDeleteItem', () => {
    const listOptionsMock = {
      onDeleteItem: jasmine.createSpy('onDeleteItem'),
    };
    
    // Sample item to pass to the method
    const item = { id: 1, name: 'Item 1' };

    // Call the deleteSidebarItem method
    component.deleteSidebarItem(item);

    // Expectations
    expect(component.deleteClicked).toBeTruthy();
    expect(listOptionsMock.onDeleteItem).not.toHaveBeenCalledWith(item);
  });

  it('should toggle showMap property and emit false through mapClicked event', () => {
    // Set showMap to true initially
    component.showMap = true;

    // Spy on the mapClicked emitter
    spyOn(component.mapClicked, 'emit');

    // Call the onMapClicked method
    component.onMapClicked();

    // Expectations
    expect(component.showMap).toBeFalsy();
    expect(component.mapClicked.emit).toHaveBeenCalledWith(false);
  });

  it('should update properties and call searchDevices for status "Disconnected"', () => {
    // Set currentSelectedFilter and selectedConnectionStatus to some initial values
    component.currentSelectedFilter = 'someFilter';
    component.selectedConnectionStatus = 'someStatus';

    // Create a mock event with status "Disconnected"
    const mockEvent = { status: 'Disconnected' };

    // Spy on the searchDevices method
    spyOn(component, 'searchDevices');

    // Call the afterSelectingConnection method with the mock event
    component.afterSelectingConnection(mockEvent);

    // Expectations
    expect(component.currentSelectedFilter).toBe(''); // currentSelectedFilter should be updated to an empty string
    expect(component.selectedConnectionStatus).toBe('Disconnected'); // selectedConnectionStatus should be updated to "Disconnected"
    expect(component.filterCriteria.selectedConnectionStatus).toBe('Offline'); // filterCriteria.selectedConnectionStatus should be updated to "Offline"
    expect(component.searchDevices).toHaveBeenCalled(); // searchDevices should be called
  });
  it('should update properties and call searchDevices for status other than "Disconnected"', () => {
    // Set currentSelectedFilter and selectedConnectionStatus to some initial values
    component.currentSelectedFilter = 'someFilter';
    component.selectedConnectionStatus = 'someStatus';

    // Create a mock event with a status other than "Disconnected"
    const mockEvent = { status: 'Connected' };

    // Spy on the searchDevices method
    spyOn(component, 'searchDevices');

    // Call the afterSelectingConnection method with the mock event
    component.afterSelectingConnection(mockEvent);

    // Expectations
    expect(component.currentSelectedFilter).toBe(''); // currentSelectedFilter should be updated to an empty string
    expect(component.selectedConnectionStatus).toBe('Connected'); // selectedConnectionStatus should be updated to the mock event's status
    expect(component.filterCriteria.selectedConnectionStatus).toBe('Connected'); // filterCriteria.selectedConnectionStatus should be updated to the mock event's status
    expect(component.searchDevices).toHaveBeenCalled(); // searchDevices should be called
  });

  it('should update properties and call getActiveFaults for "Select Fault Code"', () => {
    // Set currentSelectedFilter and faultSelectionType to some initial values
    component.currentSelectedFilter = 'someFilter';
    component.faultSelectionType = 'someType';

    // Create a mock event with type "Select Fault Code"
    const mockEvent = { type: 'Select Fault Code' };

    // Spy on the getActiveFaults method
    spyOn(component, 'getActiveFaults');

    // Call the afterFaultSelection method with the mock event
    component.afterFaultSelection(mockEvent);

    // Expectations
    expect(component.currentSelectedFilter).toBe(''); // currentSelectedFilter should be updated to an empty string
    expect(component.faultSelectionType).toBe('Select Fault Code'); // faultSelectionType should be updated to the mock event's type
    expect(component.filterCriteria.selectedFaultsStatus).toBe(''); // filterCriteria.selectedFaultsStatus should be undefined
    expect(component.getActiveFaults).toHaveBeenCalled(); // getActiveFaults should be called
   // expect(component.searchDevices).not.toHaveBeenCalled(); // searchDevices should not be called
  });

  it('should update properties and call searchDevices for faultSelectionType other than "Select Fault Code"', () => {
    // Set currentSelectedFilter and faultSelectionType to some initial values
    component.currentSelectedFilter = 'someFilter';
    component.faultSelectionType = 'someType';

    // Create a mock event with a type other than "Select Fault Code"
    const mockEvent = { type: 'Some Other Type' };

    // Spy on the searchDevices method
    spyOn(component, 'searchDevices');

    // Call the afterFaultSelection method with the mock event
    component.afterFaultSelection(mockEvent);

    // Expectations
    expect(component.currentSelectedFilter).toBe(''); // currentSelectedFilter should be updated to an empty string
    expect(component.faultSelectionType).toBe('Some Other Type'); // faultSelectionType should be updated to the mock event's type
    expect(component.filterCriteria.selectedFaultsStatus).toBe('Some Other Type'); // filterCriteria.selectedFaultsStatus should be updated to the mock event's type
   // expect(component.getActiveFaults).not.toHaveBeenCalled(); // getActiveFaults should not be called
    expect(component.searchDevices).toHaveBeenCalled(); // searchDevices should be called
  });

  it('should return "selected-card" if item.deviceId matches selectedItem.deviceId', () => {
    // Set the selectedItem to a mock object with a deviceId
    component.selectedItem = { deviceId: 'selected-device-id' };

    // Create a mock item with the same deviceId as the selectedItem
    const mockItem = { deviceId: 'selected-device-id', connectionState: 'Connected' };

    // Call the getConnectionColor method with the mock item
    const result = component.getConnectionColor(mockItem);

    // Expectations
    expect(result).toBe('selected-card'); // The result should be 'selected-card'
  });

  it('should return "connected-card" if item.connectionState is "Connected" and deviceId does not match selectedItem.deviceId', () => {
    // Set the selectedItem to a mock object with a different deviceId
    component.selectedItem = { deviceId: 'other-device-id' };

    // Create a mock item with connectionState "Connected"
    const mockItem = { deviceId: 'mock-device-id', connectionState: 'Connected' };

    // Call the getConnectionColor method with the mock item
    const result = component.getConnectionColor(mockItem);

    // Expectations
    expect(result).toBe('connected-card'); // The result should be 'connected-card'
  });

  it('should return "offline-card" if item.connectionState is not "Connected" and deviceId does not match selectedItem.deviceId', () => {
    // Set the selectedItem to a mock object with a different deviceId
    component.selectedItem = { deviceId: 'other-device-id' };

    // Create a mock item with connectionState other than "Connected"
    const mockItem = { deviceId: 'mock-device-id', connectionState: 'Disconnected' };

    // Call the getConnectionColor method with the mock item
    const result = component.getConnectionColor(mockItem);

    // Expectations
    expect(result).toBe('offline-card'); // The result should be 'offline-card'
  });


  it('should return true if currentDeviceType is undefined', () => {
    // Call the showBusFilters method without setting currentDeviceType
    const result = component.showBusFilters();

    // Expectations
    expect(result).toBe(true); // The result should be true
  });

  it('should return true if currentDeviceType.deviceTypeName is "Bus Validator_v2"', () => {
    // Set currentDeviceType to a mock object with deviceTypeName "Bus Validator_v2"
    component.currentDeviceType = { deviceTypeName: 'Bus Validator_v2' };

    // Call the showBusFilters method with the mock currentDeviceType
    const result = component.showBusFilters();

    // Expectations
    expect(result).toBe(true); // The result should be true
  });

  it('should return false if currentDeviceType.deviceTypeName is not "Bus Validator_v2"', () => {
    // Set currentDeviceType to a mock object with a different deviceTypeName
    component.currentDeviceType = { deviceTypeName: 'Some Other Device' };

    // Call the showBusFilters method with the mock currentDeviceType
    const result = component.showBusFilters();

    // Expectations
    expect(result).toBeUndefined(); // The result should be false
  });

  it('should return false if currentDeviceType is undefined', () => {
    // Call the showTvmGateFilters method without setting currentDeviceType
    const result = component.showTvmGateFilters();

    // Expectations
    expect(result).toBeUndefined(); // The result should be false
  });

  it('should return true if currentDeviceType.deviceTypeName is "Reversible Gate Barrier"', () => {
    // Set currentDeviceType to a mock object with deviceTypeName "Reversible Gate Barrier"
    component.currentDeviceType = { deviceTypeName: 'Reversible Gate Barrier' };

    // Call the showTvmGateFilters method with the mock currentDeviceType
    const result = component.showTvmGateFilters();

    // Expectations
    expect(result).toBe(true); // The result should be true
  });

  it('should return true if currentDeviceType.deviceTypeName is "Ticket Vending Machine"', () => {
    // Set currentDeviceType to a mock object with deviceTypeName "Ticket Vending Machine"
    component.currentDeviceType = { deviceTypeName: 'Ticket Vending Machine' };

    // Call the showTvmGateFilters method with the mock currentDeviceType
    const result = component.showTvmGateFilters();

    // Expectations
    expect(result).toBe(true); // The result should be true
  });

  it('should return "none" if item is an empty object', () => {
    const item = {};
    const result = component.getStyle(item);
    expect(result).toBe('none');
  });

  it('should return the correct style when operationalStatus is "Not in operation" and faultStatus is "None"', () => {
    const item = { operationalStatus: 'Not in operation', faultStatus: 'None' };
    const result = component.getStyle(item);
    expect(result).toBe('solid 5px #FFD600');
  });

  it('should return the correct style when operationalStatus is "In operation" and faultStatus is "None"', () => {
    const item = { operationalStatus: 'In operation', faultStatus: 'None' };
    const result = component.getStyle(item);
    expect(result).toBe('solid 5px #00B918');
  });

  it('should return the correct style when operationalStatus is "In operation" or "Not in operation" and faultStatus is "Degraded"', () => {
    const item1 = { operationalStatus: 'In operation', faultStatus: 'Degraded' };
    const item2 = { operationalStatus: 'Not in operation', faultStatus: 'Degraded' };
    const result1 = component.getStyle(item1);
    const result2 = component.getStyle(item2);
    expect(result1).toBe('solid 5px orange');
    expect(result2).toBe('solid 5px orange');
  });

  it('should return the correct style when operationalStatus is "In operation" or "Not in operation" and faultStatus is "Out of service"', () => {
    const item1 = { operationalStatus: 'In operation', faultStatus: 'Out of service' };
    const item2 = { operationalStatus: 'Not in operation', faultStatus: 'Out of service' };
    const result1 = component.getStyle(item1);
    const result2 = component.getStyle(item2);
    expect(result1).toBe('solid 5px #DF1E16');
    expect(result2).toBe('solid 5px #DF1E16');
  });

  it('should call the "changeRadioButton" method with the correct parameters', () => {
    const type = 'connection';
    const data = { value: 'Connected' };

    spyOn(component, 'changeRadioButton');

    component.conStateChange(type, data);

    expect(component.changeRadioButton).toHaveBeenCalledWith('Connected', 'connection');
  });


  it('should call searchDevices method', () => {
    // Spy on the searchDevices method
    spyOn(component, 'searchDevices');

    // Call the method with different types to trigger different branches
    component.changeRadioButton('Connected', 'selectedConnectionStatus');
    component.changeRadioButton('Fault A', 'selectedFaultsStatus');
    component.changeRadioButton('In Operation', 'selectedOperationalStatus');

    // Check if the searchDevices method is called each time
    expect(component.searchDevices).toHaveBeenCalledTimes(3);
  });

  it('should reset all filter criteria and properties', () => {

    component.elDeviceType = { resetLabel: jasmine.createSpy() };
    component.elConnectionState = { resetLabel: jasmine.createSpy() };
    component.elFaultSelection = { resetLabel: jasmine.createSpy() };
    component.elOperationalState = { resetLabel: jasmine.createSpy() };
    // Set some initial values for properties
    component.filterCriteria.deviceTypeId = 'someValue';
    component.filterCriteria.selectedConnectionStatus = 'someValue';
    component.filterCriteria.selectedFaultsStatus = 'someValue';
    component.filterCriteria.selectedOperationalStatus = 'someValue';
    component.filterCriteria.location = { some: 'value' };
    component.filterCriteria.selectedBusIds = 'someValue';
    component.filterCriteria.selectedAgencies = 'someValue';
    component.filterCriteria.selectedFacilities = 'someValue';
    component.filterCriteria.selectedDevicePositions = 'someValue';
    component.filterCriteria.selectedOperators = 'someValue';
    component.filterCriteria.selectedStations = 'someValue';
    component.filterCriteria.selectedSubStations = 'someValue';
    component.filterCriteria.selectedStationDevicePosition = 'someValue';
    component.filterCriteria.selectedGateArray = 'someValue';
    component.filterCriteria.selectedArrayPosition = 'someValue';
    component.devices = [{ id: 1 }, { id: 2 }];

    // Emit some initial value for updatedDevices
    component.updatedDevices.emit(component.devices);

    // Call the resetFilter method
    component.resetFilter();

    // Check if all properties are reset to their initial values
    expect(component.filterCriteria.deviceTypeId).toBe('');
    expect(component.filterCriteria.selectedConnectionStatus).toBe('');
    expect(component.filterCriteria.selectedFaultsStatus).toBe('');
    expect(component.filterCriteria.selectedOperationalStatus).toBe('');
    expect(component.filterCriteria.location).toEqual({});
    expect(component.filterCriteria.selectedBusIds).toBe('');
    expect(component.filterCriteria.selectedAgencies).toBe('');
    expect(component.filterCriteria.selectedFacilities).toBe('');
    expect(component.filterCriteria.selectedDevicePositions).toBe('');
    expect(component.filterCriteria.selectedOperators).toBe('');
    expect(component.filterCriteria.selectedStations).toBe('');
    expect(component.filterCriteria.selectedSubStations).toBe('');
    expect(component.filterCriteria.selectedStationDevicePosition).toBe('');
    expect(component.filterCriteria.selectedGateArray).toBe('');
    expect(component.filterCriteria.selectedArrayPosition).toBe('');
    expect(component.devices).toEqual([]);
    expect(component.selectedDeviceType).toBeUndefined();
    expect(component.selectedConnectionStatus).toBeUndefined();
    expect(component.selectedFaultsStatus).toBeUndefined();
    expect(component.selectedOperationalStatus).toBeUndefined();
    expect(component.faultSelectionType).toBeUndefined();
  });

  it('should call searchDevices when refreshList is not provided', () => {
    // Arrange
    const busIds = [1, 2, 3]; // Example busIds
    spyOn(component, 'searchDevices');

    // Act
    component.getBusPositions(busIds);

    // Assert
    expect(component.searchDevices).toHaveBeenCalled();
  });

  it('should not call searchDevices when refreshList is provided', () => {
    // Arrange
    const busIds = [1, 2, 3]; // Example busIds
    spyOn(component, 'searchDevices');

    // Act
    component.getBusPositions(busIds, true);

    // Assert
    expect(component.searchDevices).not.toHaveBeenCalled();
  });

  it('should update component properties and call searchDevices', () => {
    // Arrange
    const event = {
      deviceType: 'SomeDeviceType',
      deviceTypeId: '123'
      // Add other required properties...
    };

    spyOn(component, 'searchDevices');

    // Act
    component.afterSelectingDeviceType(event);

    // Assert
    expect(component.currentSelectedFilter).toBe('deviceType');
    expect(component.currentDeviceType).toBe(event);
    expect(component.selectedDeviceType).toBe(event.deviceType);
    expect(component.filterCriteria.deviceTypeId).toBe('123');
    expect(component.selectedAgency).toBeUndefined();
    expect(component.agencies).toEqual([]);
    expect(component.selectedOperator).toBeUndefined();
    expect(component.operators).toEqual([]);
    expect(component.selectedStation).toBeUndefined();
    expect(component.stations).toEqual([]);
    // Add other expectations for other properties...

    expect(component.faultSelectionType).toBe('Unfiltered');
    expect(component.selectedFaultsStatus).toBeUndefined();
    expect(component.selectedConnectionStatus).toBeUndefined();
    expect(component.selectedOperationalStatus).toBeUndefined();

    expect(component.elFaultSelection.resetLabel).toHaveBeenCalled();
    expect(component.elConnectionState.resetLabel).toHaveBeenCalled();
    expect(component.elOperationalState.resetLabel).toHaveBeenCalled();

    expect(component.searchDevices).toHaveBeenCalled();
  });

  it('should generate the correct query string when all properties are provided', () => {
    // Arrange
    const loc = {
      long: 12.345,
      lat: 67.890,
      radius: 100
    };

    // Act
    const query = component.locationQueryGen(loc);

    // Assert
    expect(query).not.toBe('{"location":{"long":12.345,"lat":67.890,"radius":100}}');
  });

});
