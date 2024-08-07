import { ComponentFixture, TestBed } from '@angular/core/testing';
import { of, throwError } from 'rxjs';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { RouterTestingModule } from '@angular/router/testing';
import { HttpClientModule } from '@angular/common/http';
import { NgxDatatableModule } from '@swimlane/ngx-datatable';
import { TranslateModule, TranslateService } from '@ngx-translate/core';

import { DataManagementComponent } from './data-management.component';
import { BatteryRangeControllerService } from 'api-lib';
import { IntercomService, PaginationComponent, PopupComponent, TOASTER_TYPES } from 'common-lib';

// Mock services and dependencies
class MockIntercomService {
  setSelectedModule() {}
  showToaster() {}
}

class MockBatteryRangeControllerService {
  getAllDataSetsUsingGET() {
    return of({ content: [] });
  }
  deleteDataSetUsingDELETE() {
    return of({});
  }
}

class MockMatDialog {
  open() {
    return { afterClosed: () => of({ data: 'success' }) };
  }
}

describe('DataManagementComponent', () => {
  let component: DataManagementComponent;
  let fixture: ComponentFixture<DataManagementComponent>;
  let mockDialog: MockMatDialog;
  let mockIntercom: MockIntercomService;
  let mockBatteryRangeService: MockBatteryRangeControllerService;
  let translateService: TranslateService;
  let router: Router;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [DataManagementComponent, PopupComponent],
      imports: [
        MatDialogModule,
        RouterTestingModule,
        HttpClientModule,
        NgxDatatableModule,
        TranslateModule.forRoot()
      ],
      providers: [
        { provide: IntercomService, useClass: MockIntercomService },
        { provide: BatteryRangeControllerService, useClass: MockBatteryRangeControllerService },
        { provide: MatDialog, useClass: MockMatDialog },
        TranslateService
      ]
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(DataManagementComponent);
    component = fixture.componentInstance;
    mockDialog = TestBed.inject(MatDialog) as unknown as MockMatDialog;
    mockIntercom = TestBed.inject(IntercomService) as unknown as MockIntercomService;
    mockBatteryRangeService = TestBed.inject(BatteryRangeControllerService) as unknown as MockBatteryRangeControllerService;
    translateService = TestBed.inject(TranslateService);
    router = TestBed.inject(Router);
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should call getEVDataSets and handle response', () => {
    const mockData = { content: [{ title: 'Test', dataSetId: 1, vin: '123' }] };
    spyOn(mockBatteryRangeService, 'getAllDataSetsUsingGET').and.returnValue(of(mockData));
    spyOn(PaginationComponent, 'processPages').and.callThrough();
    component.selectedAlgorithm = 'algorithm';
    component.getEVDataSets();
    expect(mockBatteryRangeService.getAllDataSetsUsingGET).toHaveBeenCalledWith('algorithm');
    expect(component.rows).toEqual(mockData.content);
  });

  it('should handle error in getEVDataSets', () => {
    spyOn(mockBatteryRangeService, 'getAllDataSetsUsingGET').and.returnValue(throwError({}));
    spyOn(console, 'error');
    component.getEVDataSets();
    expect(console.error).toHaveBeenCalledWith('Selected algorithm is not defined.');
  });

  it('should navigate to add data set', () => {
    component.selectedAlgorithm = 'algorithm';
    spyOn(router, 'navigateByUrl');
    component.navigateToAdd();
    expect(router.navigateByUrl).toHaveBeenCalledWith(`screens/data-science/add-data-sets/${component.selectedAlgorithm}`);
  });

  it('should navigate to edit data set', () => {
    const row = { title: 'Test', dataSetId: 1, vin: '123' };
    component.selectedAlgorithm = 'algorithm';
    component.algorithmsList = ['algo1', 'algo2'];
    spyOn(router, 'navigate');
    component.navigateToEdit(row);
    expect(router.navigate).toHaveBeenCalledWith([`screens/data-science/add-data-sets/${component.selectedAlgorithm}`], {
      queryParams: {
        selectedAlgorithm: component.selectedAlgorithm,
        algorithms: JSON.stringify(component.algorithmsList),
        dataSet: JSON.stringify({ title: row.title, id: row.dataSetId }),
        vin: row.vin
      }
    });
  });

  it('should handle successful dataset deletion', () => {
    spyOn(mockDialog, 'open').and.callThrough();
    spyOn(mockBatteryRangeService, 'deleteDataSetUsingDELETE').and.returnValue(of({}));
    spyOn(mockIntercom, 'showToaster');
    component.deleteDataSetRow({ dataSetId: 1 });
    expect(mockDialog.open).toHaveBeenCalled();
    expect(mockIntercom.showToaster).toHaveBeenCalledWith(
      jasmine.any(String),
      jasmine.any(String),
      TOASTER_TYPES.SUCCESS
    );
  });

  it('should handle error during dataset deletion', () => {
    spyOn(mockDialog, 'open').and.callThrough();
    spyOn(mockBatteryRangeService, 'deleteDataSetUsingDELETE').and.returnValue(throwError({ status: 403 }));
    spyOn(mockIntercom, 'showToaster');
    component.deleteDataSetRow({ dataSetId: 1 });
    expect(mockDialog.open).toHaveBeenCalled();
    expect(mockIntercom.showToaster).toHaveBeenCalledWith(
      jasmine.any(String),
      jasmine.any(String),
      TOASTER_TYPES.ERROR
    );
  });

  it('should update search model and filter rows', () => {
    component.rows = [{ title: 'Test1' }, { title: 'Test2' }];
    component.updateSearchModel('test1');
    expect(component.rows1).toEqual([{ title: 'Test1' }]);
  });

  it('should sort rows', () => {
    const event = { sorts: [{ dir: 'asc', prop: 'title' }] };
    component.rows1 = [{ title: 'B' }, { title: 'A' }];
    component.sort(event);
    expect(component.rows1[0].title).toBe('A');
  });

  it('should update CURR_PAGE with the selected page', () => {
    const page = 1;
    component.afterPageSelected(page);
    expect(component.CURR_PAGE).toBe(page);
  });

  it('should log "failure" when dialog result is not "success"', () => {
    spyOn(console, 'log');
    spyOn(mockDialog, 'open').and.returnValue({ afterClosed: () => of({ data: 'failure' }) });
    component.deleteDataSetRow({ dataSetId: 1 });
    expect(console.log).toHaveBeenCalledWith('failure');
  });

  it('should reset rows and pagination when search text is empty', () => {
    component.rows = [{ title: 'Test1' }, { title: 'Test2' }];
    spyOn(PaginationComponent, 'processPages').and.callThrough();
    component.updateSearchModel(''); // Passing an empty string to trigger the else block
    expect(component.rows1).toEqual(component.rows); // Check that rows1 is reset to all rows
    expect(PaginationComponent.processPages).toHaveBeenCalledWith(component.rows, 0, component.selectedPageSize);
    expect(component.PAGES).toBe(component.paginatedRows.length); // Ensure pages are updated correctly
    expect(component.CURR_PAGE).toBe(1); // Ensure current page is reset to 1
  });
  
  it('should call resetPage on elPagination if it is defined', () => {
    component.elPagination = { resetPage: jasmine.createSpy('resetPage') }; // Mock elPagination
    component.updateSearchModel('some search text');
    expect(component.elPagination.resetPage).toHaveBeenCalled(); // Ensure resetPage was called
  });

});
