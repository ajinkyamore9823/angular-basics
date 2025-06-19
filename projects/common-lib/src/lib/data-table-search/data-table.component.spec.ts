import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DataTableSearchComponent } from './data-table.component';
import { IntercomService } from '../services/intercom.service';
import { Router } from '@angular/router';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { MatDialogModule } from '@angular/material/dialog';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { Sort } from '@angular/material/sort';




describe('DataTableSearchComponent', () => {
  let component: DataTableSearchComponent;
  let fixture: ComponentFixture<DataTableSearchComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [DataTableSearchComponent],
      imports: [
        HttpClientTestingModule,
        MatDialogModule,

        MatSnackBarModule,


      ],
      providers: [IntercomService, Router

      ],
    });
    fixture = TestBed.createComponent(DataTableSearchComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('isSelected', () => {
    it('should return true when componentName is "OTA-SCM" and vin[1] matches', () => {
      component.selectedItem = [
        { vin: ['A', '12345'], signalName: 'Signal1' }
      ];

      const element = {
        componentName: 'OTA-SCM',
        vin: ['X', '12345']
      };

      expect(component.isSelected(element)).toBeTruthy();
    });

    it('should return false when componentName is "OTA-SCM" and vin[1] does not match', () => {
      component.selectedItem = [
        { vin: ['A', '67890'], signalName: 'Signal1' }
      ];

      const element = {
        componentName: 'OTA-SCM',
        vin: ['X', '12345']
      };

      expect(component.isSelected(element)).toBeFalsy();
    });

    it('should return true when componentName is not "OTA-SCM" and signalName matches', () => {
      component.selectedItem = [
        { vin: ['A', '67890'], signalName: 'Signal1' }
      ];

      const element = {
        componentName: 'OtherComponent',
        signalName: 'Signal1'
      };

      expect(component.isSelected(element)).toBeTruthy();
    });

    it('should return false when componentName is not "OTA-SCM" and signalName does not match', () => {
      component.selectedItem = [
        { vin: ['A', '67890'], signalName: 'Signal1' }
      ];

      const element = {
        componentName: 'OtherComponent',
        signalName: 'Signal2'
      };

      expect(component.isSelected(element)).toBeFalsy();
    });
  });


  describe('Column methods', () => {

    it('should return correct index for getColumnIndex()', () => {
      component.columns = [
        { field: 'id', visible: true },
        { field: 'name', visible: true },
        { field: 'status', visible: true }
      ];

      const column = { field: 'name', visible: true };
      const index = component.getColumnIndex(column);

      expect(index).toBe(1);
    });

    it('should toggle column visibility and call updateDisplayedColumns()', () => {
      const column = { field: 'id', visible: true };
      spyOn(component, 'updateDisplayedColumns');

      component.toggleColumnVisibility(column);

      expect(column.visible).toBeFalsy();
      expect(component.updateDisplayedColumns).toHaveBeenCalled();
    });

    it('should toggle showColumnSelector value', () => {
      component.showColumnSelector = false;

      component.toggleColumnSelector();

      expect(component.showColumnSelector).toBeTruthy();

      component.toggleColumnSelector();

      expect(component.showColumnSelector).toBeFalsy();
    });

  });

  describe('Utility methods', () => {

    it('should clear filters and emit empty filterKeys in clearFilters()', () => {
      component.filtersModel = ['some filter'];
      component.filterKeys = { key: 'value' };
      spyOn(component.onSearchTrigger, 'emit');

      component.clearFilters();

      expect(component.filtersModel).toEqual([]);
      expect(component.filterKeys).toEqual({});
      expect(component.onSearchTrigger.emit).toHaveBeenCalledWith({});
    });

    it('should clear filters without emitting in afterTabClearFilters()', () => {
      component.filtersModel = ['tab filter'];
      component.filterKeys = { key: 'tabValue' };

      component.afterTabClearFilters();

      expect(component.filtersModel).toEqual([]);
      expect(component.filterKeys).toEqual({});
    });

    it('should emit sort data in sortData()', () => {
      const sortEvent: Sort = { active: 'name', direction: 'asc' };
      spyOn(component.onSortTrigger, 'emit');

      component.sortData(sortEvent);

      expect(component.onSortTrigger.emit).toHaveBeenCalledWith(sortEvent);
    });
    it('should compare values correctly in compare()', () => {
      expect(component.compare(5, 10, true)).toBeLessThan(0);
      expect(component.compare(10, 5, true)).toBeGreaterThan(0);
      expect(component.compare('a', 'b', true)).toBeLessThan(0);
      expect(component.compare('b', 'a', false)).toBeLessThan(0);
    });

    it('should return true for even positions in isEvenPosition()', () => {
      expect(component.isEvenPosition(2)).toBeTruthy();
      expect(component.isEvenPosition(3)).toBeFalsy();
    });

    it('should return true if column is sortable in isSortable()', () => {
      const col = { field: 'name', sortable: true };
      expect(component.isSortable(col)).toBeTruthy();
    });

    it('should return true if column is searchable in isSearchable()', () => {
      const col = { field: 'name', searchable: true };
      expect(component.isSearchable(col)).toBeTruthy();
    });

  });


  describe('Event emitters', () => {

    it('should emit element on releaseNoteClicked', () => {
      const mockElement = { id: 1 };
      const mockEvent = { stopPropagation: jasmine.createSpy('stopPropagation') };
      spyOn(component.releaseNoteClicked, 'emit');

      component.onRelaseNotesClick(mockEvent, mockElement);

      expect(mockEvent.stopPropagation).toHaveBeenCalled();
      expect(component.releaseNoteClicked.emit).toHaveBeenCalledWith(mockElement);
    });

    it('should emit element on statusHistoryClicked', () => {
      const mockElement = { id: 2 };
      const mockEvent = { stopPropagation: jasmine.createSpy('stopPropagation') };
      spyOn(component.statusHistoryClicked, 'emit');

      component.onstatusHistoryClick(mockEvent, mockElement);

      expect(mockEvent.stopPropagation).toHaveBeenCalled();
      expect(component.statusHistoryClicked.emit).toHaveBeenCalledWith(mockElement);
    });

    it('should emit element on singleCheckboxClicked', () => {
      const mockElement = { id: 3 };
      const mockEvent = { stopPropagation: jasmine.createSpy('stopPropagation') };
      spyOn(component.singleCheckboxClicked, 'emit');

      component.onSingleCheckboxClick(mockEvent, mockElement);

      expect(mockEvent.stopPropagation).toHaveBeenCalled();
      expect(component.singleCheckboxClicked.emit).toHaveBeenCalledWith(mockElement);
    });

    it('should toggle isSelectedAll and emit value on onSelectAllCheckboxClick', () => {
      const mockEvent = { stopPropagation: jasmine.createSpy('stopPropagation') };
      spyOn(component.onSelectAllCheckboxClicked, 'emit');
      component.isSelectedAll = false;

      component.onSelectAllCheckboxClick();

      expect(mockEvent.stopPropagation).toHaveBeenCalled();
      expect(component.isSelectedAll).toBeTruthy();
      expect(component.onSelectAllCheckboxClicked.emit).toHaveBeenCalledWith(true);
    });

    it('should emit event on onDownloadPackageClicked', () => {
      const mockEvent = { file: 'package.zip' };
      spyOn(component.onDownloadPackageClicked, 'emit');

      component.downloadPackage(mockEvent);

      expect(component.onDownloadPackageClicked.emit).toHaveBeenCalledWith(mockEvent);
    });

    it('should emit element on rowClicked in naviagate()', () => {
      const mockElement = { id: 4 };
      const mockEvent = { stopPropagation: jasmine.createSpy('stopPropagation') };
      spyOn(component.rowClicked, 'emit');

      component.naviagate(mockEvent, mockElement);

      expect(mockEvent.stopPropagation).toHaveBeenCalled();
      expect(component.rowClicked.emit).toHaveBeenCalledWith(mockElement);
    });

  });


  it('should update selectedFilterType and emit option.name on onComponentFilterChange()', () => {
    const mockOption = { name: 'Pending Approval' };
    spyOn(component.approvalTypeFilterChange, 'emit');

    component.onComponentFilterChange(mockOption);

    expect(component.selectedFilterType).toBe('Pending Approval');
    expect(component.approvalTypeFilterChange.emit).toHaveBeenCalledWith('Pending Approval');
  });


  describe('getSelectedSignal', () => {
    it('should return false if componentName is "OTA-SCM"', () => {
      const row = { componentName: 'OTA-SCM', data: { signalName: 'SignalX' } };

      const result = component.getSelectedSignal(row);

      expect(result).toBeFalsy();
    });

    it('should return true if signalName matches in selectedItem', () => {
      component.selectedItem = [
        { data: { signalName: 'SignalX' } }
      ];
      const row = { componentName: 'OtherComponent', data: { signalName: 'SignalX' } };

      const result = component.getSelectedSignal(row);

      expect(result).toBeTruthy();
    });

    it('should return false if signalName does not match in selectedItem', () => {
      component.selectedItem = [
        { data: { signalName: 'SignalA' } }
      ];
      const row = { componentName: 'OtherComponent', data: { signalName: 'SignalB' } };

      const result = component.getSelectedSignal(row);

      expect(result).toBeFalsy();
    });

    it('should return false if selectedItem is undefined', () => {
      component.selectedItem = undefined;
      const row = { componentName: 'OtherComponent', data: { signalName: 'SignalX' } };

      const result = component.getSelectedSignal(row);

      expect(result).toBeFalsy();
    });
  });


  describe('getPackageId', () => {
    it('should return the correct pkgVersionId from element', () => {
      const mockElement = { data: { pkgVersionId: '12345' } };
      const result = component.getPackageId(mockElement);
      expect(result).toBe('12345');
    });
  });

  describe('packageSelected', () => {
    it('should set selectedPackageVersion and emit the element', () => {
      const mockElement = { data: { pkgVersionId: '67890' } };
      spyOn(component.packageSelectedEvent, 'emit');

      component.packageSelected(mockElement);

      expect(component.selectedPackageVersion).toBe('67890');
      expect(component.packageSelectedEvent.emit).toHaveBeenCalledWith(mockElement);
    });
  });





});
