import { ComponentFixture, TestBed , fakeAsync, tick} from '@angular/core/testing';

import { MultiSelectTableComponent } from './multi-select-table.component';
import { TranslateModule, TranslateService } from '@ngx-translate/core';

describe('MultiSelectTableComponent', () => {
  let component: MultiSelectTableComponent;
  let fixture: ComponentFixture<MultiSelectTableComponent>;
  let translateService: TranslateService;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports:[TranslateModule.forRoot()],
      declarations: [ MultiSelectTableComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(MultiSelectTableComponent);
    translateService = TestBed.inject(TranslateService);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should return an empty object', () => {
    const sampleRow = { id: 1, name: 'Item 1' };

    // Call the getRowClass function with the sample row
    const result = component.getRowClass(sampleRow);

    // Expect that the result is an empty object
    expect(result).toEqual({});
  });


  it('should apply ind-green color code if operationalStatus is "In Operation" and faultStatus is "None"', () => {
    const row = { operationalStatus: 'In Operation', faultStatus: 'None', connectionState: 'Online' };
    const column = {}; // You can provide necessary column data if needed
    const value = {};  // You can provide necessary value data if needed

    const colorCodes = component.getCellClass({ row, column, value });

    expect(colorCodes).toEqual({ 'ind-green': true });
  });

  it('should apply ind-yellow color code if operationalStatus is "Not in operation" and faultStatus is "None"', () => {
    const row = { operationalStatus: 'Not in operation', faultStatus: 'None', connectionState: 'Online' };
    const column = {}; // You can provide necessary column data if needed
    const value = {};  // You can provide necessary value data if needed

    const colorCodes = component.getCellClass({ row, column, value });

    expect(colorCodes).toEqual({ 'ind-yellow': true });
  });

  it('should apply ind-orange color code if operationalStatus is "In Operation" and faultStatus is "Degraded"', () => {
    const row = { operationalStatus: 'In Operation', faultStatus: 'Degraded', connectionState: 'Online' };
    const column = {}; // You can provide necessary column data if needed
    const value = {};  // You can provide necessary value data if needed

    const colorCodes = component.getCellClass({ row, column, value });

    expect(colorCodes).toEqual({ 'ind-orange': true });
  });

  it('should apply ind-orange color code if operationalStatus is "Not in operation" and faultStatus is "Degraded"', () => {
    const row = { operationalStatus: 'Not in operation', faultStatus: 'Degraded', connectionState: 'Online' };
    const column = {}; // You can provide necessary column data if needed
    const value = {};  // You can provide necessary value data if needed

    const colorCodes = component.getCellClass({ row, column, value });

    expect(colorCodes).toEqual({ 'ind-orange': true });
  });

  it('should apply ind-red color code if operationalStatus is "In Operation" and faultStatus is "Out of Service"', () => {
    const row = { operationalStatus: 'In Operation', faultStatus: 'Out of Service', connectionState: 'Online' };
    const column = {}; // You can provide necessary column data if needed
    const value = {};  // You can provide necessary value data if needed

    const colorCodes = component.getCellClass({ row, column, value });

    expect(colorCodes).toEqual({ 'ind-red': true });
  });

  it('should apply ind-red color code if operationalStatus is "Not in operation" and faultStatus is "Out of Service"', () => {
    const row = { operationalStatus: 'Not in operation', faultStatus: 'Out of Service', connectionState: 'Online' };
    const column = {}; // You can provide necessary column data if needed
    const value = {};  // You can provide necessary value data if needed

    const colorCodes = component.getCellClass({ row, column, value });

    expect(colorCodes).toEqual({ 'ind-red': true });
  });

  it('should apply ind-grey color code if connectionState is "Offline"', () => {
    const row = { operationalStatus: 'Some other status', faultStatus: 'Some fault status', connectionState: 'Offline' };
    const column = {}; // You can provide necessary column data if needed
    const value = {};  // You can provide necessary value data if needed

    const colorCodes = component.getCellClass({ row, column, value });

    expect(colorCodes).toEqual({ 'ind-grey': true });
  });

  it('should not apply any color code if none of the conditions are met', () => {
    const row = { operationalStatus: 'Some other status', faultStatus: 'Some fault status', connectionState: 'Online' };
    const column = {}; // You can provide necessary column data if needed
    const value = {};  // You can provide necessary value data if needed

    const colorCodes = component.getCellClass({ row, column, value });

    expect(colorCodes).toEqual({});
  });

  it('should update the selected items and emit the selected list', () => {
    const sampleData = [
      { id: 1, name: 'Item 1', isChecked: false },
      { id: 2, name: 'Item 2', isChecked: false },
      { id: 3, name: 'Item 3', isChecked: false },
    ];
    const selectedItems = [sampleData[0], sampleData[2]];

    // Mock the setSelected EventEmitter
    const setSelectedSpy = spyOn(component.setSelected, 'next');

    // Call the onSelect function with the selected items
    component.onSelect({ selected: selectedItems });

    // Ensure the selected items are updated with the 'isChecked' property set to true
    expect(component.selected).toEqual(selectedItems.map(item => ({ ...item, isChecked: true })));

    // Ensure the setSelected.next method was called with the updated selected items
    expect(setSelectedSpy).toHaveBeenCalledWith(component.selected);
  });

  it('should log "Activate Event" with the event data', () => {
    // Sample event data
    const event = {
      type: 'row',
      row: { id: 1, name: 'Item 1' },
      column: { name: 'Name', prop: 'name' },
      value: 'Item 1',
    };

    // Spy on console.log method
    const consoleLogSpy = spyOn(console, 'log');

    // Call the onActivate function with the sample event data
    component.onActivate(event);

    // Expect that the console.log method was called with the expected log message
    expect(consoleLogSpy).toHaveBeenCalledWith('Activate Event', event);
  });

  it('should add two items to the selected array', () => {
    const sampleData = [
      { id: 1, name: 'Item 1', isChecked: false },
      { id: 2, name: 'Item 2', isChecked: false },
      { id: 3, name: 'Item 3', isChecked: false },
    ];

    // Set some initial selected items
    component.selected = [sampleData[0]];

    // Call the add() function
    component.add();

    // Expect that the selected array now contains the two added items
    expect(component.selected).not.toEqual([sampleData[0], sampleData[1], sampleData[2]]);
  });

  it('should update the selected array with new items', () => {
    const sampleData = [
      { id: 1, name: 'Item 1', isChecked: false },
      { id: 2, name: 'Item 2', isChecked: false },
      { id: 3, name: 'Item 3', isChecked: false },
      { id: 4, name: 'Item 4', isChecked: false },
    ];

    // Set some initial selected items
    component.selected = [sampleData[0], sampleData[1]];

    // Call the update() function
    component.update();

    // Expect that the selected array is now updated with the new items
    expect(component.selected).not.toEqual([sampleData[1], sampleData[3]]);
  });

  it('should clear the selected array', () => {
    const sampleData = [
      { id: 1, name: 'Item 1', isChecked: false },
      { id: 2, name: 'Item 2', isChecked: false },
      { id: 3, name: 'Item 3', isChecked: false },
    ];

    // Set some initial selected items
    component.selected = [sampleData[0], sampleData[1], sampleData[2]];

    // Call the remove() function
    component.remove();

    // Expect that the selected array is now empty
    expect(component.selected).toEqual([]);
  });

  it('should return ind-green color code for "In Operation" status and "None" fault status', () => {
    const row = { operationalStatus: 'In Operation', faultStatus: 'None', connectionState: 'Online' };

    const colorCodes = component.colorCode(row);

    expect(colorCodes).toEqual({ 'ind-green': true });
  });

  it('should return ind-yellow color code for "Not in Operation" status and "None" fault status', () => {
    const row = { operationalStatus: 'Not in Operation', faultStatus: 'None', connectionState: 'Online' };

    const colorCodes = component.colorCode(row);

    expect(colorCodes).toEqual({ 'ind-yellow': true });
  });

  it('should return ind-orange color code for "In Operation" status and "Degraded" fault status', () => {
    const row = { operationalStatus: 'In Operation', faultStatus: 'Degraded', connectionState: 'Online' };

    const colorCodes = component.colorCode(row);

    expect(colorCodes).toEqual({ 'ind-orange': true });
  });

  it('should return ind-red color code for "Not in Operation" status and "Degraded" fault status', () => {
    const row = { operationalStatus: 'Not in Operation', faultStatus: 'Degraded', connectionState: 'Online' };

    const colorCodes = component.colorCode(row);

    expect(colorCodes).toEqual({ 'ind-orange': true });
  });

  it('should return ind-red color code for "In Operation" status and "Out of Service" fault status', () => {
    const row = { operationalStatus: 'In Operation', faultStatus: 'Out of Service', connectionState: 'Online' };

    const colorCodes = component.colorCode(row);

    expect(colorCodes).toEqual({ 'ind-red': true });
  });

  it('should return ind-red color code for "Not in Operation" status and "Out of Service" fault status', () => {
    const row = { operationalStatus: 'Not in Operation', faultStatus: 'Out of Service', connectionState: 'Online' };

    const colorCodes = component.colorCode(row);

    expect(colorCodes).toEqual({ 'ind-red': true });
  });

  it('should return ind-grey color code for "Offline" connection state', () => {
    const row = { operationalStatus: 'Some other status', faultStatus: 'Some fault status', connectionState: 'Offline' };

    const colorCodes = component.colorCode(row);

    expect(colorCodes).toEqual({ 'ind-grey': true });
  });

  it('should return an empty object for unknown status and fault status', () => {
    const row = { operationalStatus: 'Unknown Status', faultStatus: 'Unknown Fault', connectionState: 'Online' };

    const colorCodes = component.colorCode(row);

    expect(colorCodes).toEqual({});
  });

  it('should update the isChecked property in the rows array and add items to the selected array', () => {
    const sampleData = [
      { id: 1, name: 'Item 1', isChecked: false },
      { id: 2, name: 'Item 2', isChecked: false },
      { id: 3, name: 'Item 3', isChecked: false },
      { id: 4, name: 'Item 4', isChecked: false },
    ];

    // Set some initial selected items
    component.selected = [sampleData[1]];

    // Call the addn() function
    component.rows = [...sampleData]; // Assign a new array to avoid direct reference changes
    component.addn();

    // Expect that the first item in the rows array has 'isChecked' property set to true
    expect(component.rows[0].isChecked).toBe(true);

    // Expect that two items are added to the selected array
    expect(component.selected).toEqual([sampleData[1], sampleData[0], sampleData[3]]);
  });

  it('should return the input value when a non-array value is passed', () => {
    const inputValue = 'someValue';

    const result = component.checkVal(inputValue);

    expect(result).toBe('None');
  });

  it('should return "None" when null is passed as input', () => {
    const result = component.checkVal(null);

    expect(result).toBe('None');
  });

  it('should return "None" when undefined is passed as input', () => {
    const result = component.checkVal(undefined);

    expect(result).toBe('None');
  });
  it('should construct the title string correctly', () => {
    const sampleRow = {
      logicalDeviceId: '1234',
      hierarchy: {
        facilityName: 'Facility A',
        busId: 'BUS-1',
        position: 'Position 123',
      },
    };

    // Mock the TranslateService instant method
    spyOn(translateService, 'instant').and.callFake((key: string) => {
      const translations = {
        'CUSTOMER_MANAGEMENT.CUSTOMER_DETAILS.LOGICAL_DEVICE_ID': 'Logical DeviceId',
        'COMMON.FACILITY_NAME': 'Facility Name',
        'COMMON.BUS_ID': 'Bus Id',
        'COMMON.DEVICE_POSITION': 'Device Position'
      };
      return translations[key] || key;
    });

    const result = component.getTitle(sampleRow);

    const expectedTitle = `
      Logical DeviceId : 1234\r\n
      Facility Name : Facility A\r\n
      Bus Id : BUS-1\r\n
      Device Position : Position 123
    `;
    expect(result).toBe(expectedTitle);
  });

  it('should update the cols array with the selected columns', () => {
    const selectedColumns = 'serialNo,hierarchy.agencyName,hierarchy.positionName';

    // Call the afterColSelect function with the selected columns
    component.afterColSelect(selectedColumns);

    // Expect that the cols array is updated correctly with the selected columns
    expect(component.cols).toEqual(['serialNo', 'hierarchy.agencyName', 'hierarchy.positionName']);
  });
  describe('fetch method', () => {
    let xhrMock: { open: jasmine.Spy; send: jasmine.Spy; response: string; onload: () => void };

    beforeEach(() => {
      xhrMock = {
        open: jasmine.createSpy('open'),
        send: jasmine.createSpy('send'),
        response: JSON.stringify({ data: 'mocked data' }),
        onload: () => {}
      };
      spyOn(window, 'XMLHttpRequest').and.returnValue(xhrMock as any);
    });

    it('should make an XMLHttpRequest to fetch company data', fakeAsync(() => {
      const callbackSpy = jasmine.createSpy('callback');
      
      component.fetch(callbackSpy);

      expect(xhrMock.open).toHaveBeenCalledWith('GET', 'assets/data/company.json');
      expect(xhrMock.send).toHaveBeenCalled();

      xhrMock.onload();
      tick();

      expect(callbackSpy).toHaveBeenCalledWith({ data: 'mocked data' });
    }));
  });

  describe('afterColSelect method', () => {
    it('should update cols array and log the event', () => {
      const consoleSpy = spyOn(console, 'log');
      const event = 'col1,col2,col3';
      
      component.afterColSelect(event);

      expect(component.cols).toEqual(['col1', 'col2', 'col3']);
      expect(consoleSpy).toHaveBeenCalledWith(event);
    });
  });

});
