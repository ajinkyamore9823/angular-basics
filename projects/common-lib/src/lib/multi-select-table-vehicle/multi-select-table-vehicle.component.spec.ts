import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MultiSelectTableVehicleComponent } from './multi-select-table-vehicle.component';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { NgxDatatableModule } from '@swimlane/ngx-datatable';
import { FormsModule } from '@angular/forms';

describe('MultiSelectTableVehicleComponent', () => {
  let component: MultiSelectTableVehicleComponent;
  let fixture: ComponentFixture<MultiSelectTableVehicleComponent>;
  let translateService: TranslateService;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        TranslateModule.forRoot(),
        NgxDatatableModule,
        FormsModule
      ],
      declarations: [ MultiSelectTableVehicleComponent ]
    })
    .compileComponents();

    translateService = TestBed.inject(TranslateService);
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(MultiSelectTableVehicleComponent);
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
    expect(component.keyCol.chassisNo).toBe('ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.NEW_GEOFENCE.LICENCE_NUMBER');
    expect(component.keyCol.vin).toBe('ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.NEW_GEOFENCE.VIN');
    expect(component.keyCol.engineNo).toBe('ROUTE_MANAGEMENT.VEHICLE_GEOFENCE.NEW_GEOFENCE.ENGINE_NUMBER');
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
    expect(console.log).toHaveBeenCalledWith('Activate Event', mockEvent);
  });
});