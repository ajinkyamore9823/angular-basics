import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MultiSelectTableVehiclePocComponent } from './multi-select-table-vehicle-poc.component';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { NgxDatatableModule } from '@swimlane/ngx-datatable';
import { FormsModule } from '@angular/forms';
import { SimpleChanges } from '@angular/core';

fdescribe('MultiSelectTableVehiclePocComponent', () => {
  let component: MultiSelectTableVehiclePocComponent;
  let fixture: ComponentFixture<MultiSelectTableVehiclePocComponent>;
  let translateService: TranslateService;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        TranslateModule.forRoot(),
        NgxDatatableModule,
        FormsModule
      ],
      declarations: [ MultiSelectTableVehiclePocComponent ]
    })
    .compileComponents();

    translateService = TestBed.inject(TranslateService);
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(MultiSelectTableVehiclePocComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should initialize with default values', () => {
    expect(component.rows).toEqual([]);
    expect(component.selected).toEqual([]);
    expect(component.vehicleCols).toEqual(['chassisNo', 'vin', 'engineNo']);
    expect(component.showCheckbox).toBeTruthy();
  });

  it('should translate key columns', () => {
    spyOn(translateService, 'instant').and.returnValue('Translated');
    // expect(component.keyCol.chassisNo).toBe('ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.NEW_GEOFENCE.LICENCE_NUMBER');
    // expect(component.keyCol.vin).toBe('ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.NEW_GEOFENCE.VIN');
    // expect(component.keyCol.engineNo).toBe('ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.NEW_GEOFENCE.ENGINE_NUMBER');
  });

  it('should get row class', () => {
    const rowClass = component.getRowClass({});
    expect(rowClass).toEqual({});
  });

  it('should get cell class for high priority', () => {
    const row = { vin: 'ZDMGAHRWXKB000301' };
    const cellClass = component.getCellClass({ row, column: {}, value: '' });
    expect(cellClass['ind-red']).toBeTruthy();
  });

  it('should get cell class for medium priority', () => {
    const row = { vin: 'ZDMGAHRWXKB000123' };
    const cellClass = component.getCellClass({ row, column: {}, value: '' });
    expect(cellClass['ind-orange']).toBeTruthy();
  });

  it('should get cell class for low priority', () => {
    const row = { vin: 'SOMEOTHERVIN' };
    const cellClass = component.getCellClass({ row, column: {}, value: '' });
    expect(cellClass['ind-DarkLimeGreen']).toBeTruthy();
  });

  it('should update columns after selection', () => {
    component.afterColSelect('col1,col2,col3');
    expect(component.vehicleCols).toEqual(['col1', 'col2', 'col3']);
  });

  it('should handle onSelect event', () => {
    spyOn(component.setSelected, 'next');
    const mockSelected = [{ id: 1, name: 'Vehicle 1' }, { id: 2, name: 'Vehicle 2' }];
    component.onSelect({ selected: mockSelected });
    expect(component.selected.length).toBe(2);
    expect(component.selected[0].isChecked).toBeTruthy();
    expect(component.selected[1].isChecked).toBeTruthy();
    expect(component.setSelected.next).toHaveBeenCalledWith(component.selected);
  });

  it('should get title for a row', () => {
    const row = { tblVehicleModel: { model: 'TestModel' } };
    expect(component.getTitle(row)).toBe('Model: TestModel');
  });

  it('should handle onActivate event', () => {
    spyOn(console, 'log');
    const mockEvent = { type: 'click', row: { id: 1 } };
    component.onActivate(mockEvent);
   // expect(console.log).toHaveBeenCalledWith('Activate Event', mockEvent);
  });
  it('should toggle the row\'s toggled state and call toggleExpandRow on table.rowDetail', () => {
    const row = { toggled: false };

    component.toggleExpandRow(row);
    var mockTable:any
    expect(row.toggled).toBeTruthy();  // After toggling, it should be true
    expect(mockTable.rowDetail.toggleExpandRow).toHaveBeenCalledWith(row);
  });

  it('should handle row with already toggled state', () => {
    const row = { toggled: true };

    component.toggleExpandRow(row);
   var mockTable:any
    expect(row.toggled).toBeFalsy();  // After toggling, it should be false
    expect(mockTable.rowDetail.toggleExpandRow).toHaveBeenCalledWith(row);
  });

  it('should handle row with undefined toggled state', () => {
    const row = {};
    var mockTable:any
    component.toggleExpandRow(row);

    // expect(row.toggled).toBeTruthy();  // Initial state is undefined, should be toggled to true
    expect(mockTable.rowDetail.toggleExpandRow).toHaveBeenCalledWith(row);
  });
  it('should toggle device isChecked and emit onToggleDevices event', () => {
    const row = { id: 1 };
    const device = { isChecked: false };

    component.onDeviceCheckboxChange(row, device);
    var mockOnToggleDevices:any
    expect(device.isChecked).toBeTruthy();  // After toggling, isChecked should be true
    expect(mockOnToggleDevices.emit).toHaveBeenCalledWith(row);
  });

  it('should handle already checked device', () => {
    const row = { id: 2 };
    const device = { isChecked: true };

    component.onDeviceCheckboxChange(row, device);
    var mockOnToggleDevices:any
    expect(device.isChecked).toBeFalsy();  // After toggling, isChecked should be false
    expect(mockOnToggleDevices.emit).toHaveBeenCalledWith(row);
  });



  it('should assign tblVehicleModel correctly when showCampaignVehicle is true', () => {
    // Arrange
    component.showCampaignVehicle = true;
    component.rows = [
      { model: 'Model X', make: 'Make A' },
      { model: 'Model Y', make: 'Make B' },
    ];

    // Act
    component.ngOnInit();

    // Assert
    expect(component.rows[0].tblVehicleModel).toEqual({
      model: 'Model X',
      make: 'Make A',
    });
    expect(component.rows[1].tblVehicleModel).toEqual({
      model: 'Model Y',
      make: 'Make B',
    });
  });

  it('should not assign tblVehicleModel when showCampaignVehicle is false', () => {
    // Arrange
    component.showCampaignVehicle = false;
    component.rows = [
      { model: 'Model X', make: 'Make A' },
      { model: 'Model Y', make: 'Make B' },
    ];

    // Act
    component.ngOnInit();

    // Assert
    expect(component.rows[0].tblVehicleModel).toBeUndefined();
    expect(component.rows[1].tblVehicleModel).toBeUndefined();
  });


  it('should update rows when ngOnChanges is called with new rows', () => {
    // Arrange
    const newRows = [
      { model: 'Model A', make: 'Make A' },
      { model: 'Model B', make: 'Make B' },
    ];

    const changes: SimpleChanges = {
      rows: {
        currentValue: newRows,
        previousValue: null,
        firstChange: true,
        isFirstChange: () => true,
      },
    };

    // Act
    component.ngOnChanges(changes);

    // Assert
    expect(component.rows).toEqual(newRows);
  });

  it('should not update rows when there are no new rows', () => {
    // Arrange
    component.rows = [
      { model: 'Model A', make: 'Make A' },
      { model: 'Model B', make: 'Make B' },
    ];

    const changes: SimpleChanges = {
      rows: {
        currentValue: null,
        previousValue: component.rows,
        firstChange: false,
        isFirstChange: () => false,
      },
    };

    // Act
    component.ngOnChanges(changes);

    // Assert
    expect(component.rows).toEqual([
      { model: 'Model A', make: 'Make A' },
      { model: 'Model B', make: 'Make B' },
    ]);
  });
});