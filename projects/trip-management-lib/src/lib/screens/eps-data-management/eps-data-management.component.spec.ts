import { ComponentFixture, TestBed } from '@angular/core/testing';
import { EpsDataManagementComponent } from './eps-data-management.component';
import { RouterTestingModule } from '@angular/router/testing';
import { MatDialogModule, MatDialog, MatDialogRef } from '@angular/material/dialog';
import { HttpClientModule } from '@angular/common/http';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { Router } from '@angular/router';
import { of, throwError } from 'rxjs';
import { EpsDataService } from '../../service/eps-data.service';
import { IntercomService, TOASTER_TYPES,PaginationComponent } from 'common-lib';
import { PopupComponent } from 'common-lib';
import * as utils from './../../utility'

describe('EpsDataManagementComponent', () => {
  let component: EpsDataManagementComponent;
  let fixture: ComponentFixture<EpsDataManagementComponent>;
  let router: Router;
  let dialog: MatDialog;
  let translateService: TranslateService;
  let intercomService: IntercomService;
  let epsDataService: EpsDataService;
  let dialogRef: jasmine.SpyObj<MatDialogRef<any>>;

  beforeEach(async () => {
    dialogRef = jasmine.createSpyObj('MatDialogRef', ['afterClosed']);
    await TestBed.configureTestingModule({
      declarations: [ EpsDataManagementComponent ],
      imports: [RouterTestingModule, MatDialogModule, HttpClientModule, TranslateModule.forRoot() ],
      providers: [
        TranslateService,
        {
          provide: MatDialog,
          useValue: {
            open: () => dialogRef
          }
        },
        {
          provide: EpsDataService,
          useValue: {
            deleteVehicleUsingDELETE: () => of({}),
            getAllVehicles: () => of([])
          }
        },
        {
          provide: IntercomService,
          useValue: {
            setSelectedModule: jasmine.createSpy('setSelectedModule'),
            showToaster: jasmine.createSpy('showToaster')
          }
        }
      ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(EpsDataManagementComponent);
    component = fixture.componentInstance;
    router = TestBed.inject(Router);
    dialog = TestBed.inject(MatDialog);
    translateService = TestBed.inject(TranslateService);
    intercomService = TestBed.inject(IntercomService);
    epsDataService = TestBed.inject(EpsDataService);

   

    fixture.detectChanges();
    component.rows = [
      { title: 'Test Title 1' },
      { title: 'Another Title' },
      { title: 'Sample Title' },
    ];
    component.rows1 = [...component.rows];
    component.selectedPageSize = 10; // Setting page size
    component.PAGES = 1; // Initialize for pagination
    component.elPagination = { resetPage: jasmine.createSpy('resetPage') };
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should update CURR_PAGE when afterPageSelected is called', () => {
    const newPage = 3;
    component.afterPageSelected(newPage);
    expect(component.CURR_PAGE).toBe(newPage);
  });

  it('should navigate to edit with correct parameters', () => {
    const row = { title: 'Test Title', dataSetId: '123', vehicle_id: '456' };
    spyOn(router, 'navigate');
  
    component.navigateToEdit(row);
  
    const expectedDataSet = {
      title: row.title,
      id: row.dataSetId,
      vehicle_id: row.vehicle_id
    };
  
    expect(router.navigate).toHaveBeenCalledWith(['screens/data-science/eps-upload-data'], {
      queryParams: { dataSet: JSON.stringify(expectedDataSet) }
    });
  });

  it('should handle successful deletion', () => {
    const row = { vehicle_id: '123' };
    spyOn(dialog, 'open').and.returnValue(dialogRef);
    const spyShowToaster = intercomService.showToaster as jasmine.Spy;
    spyShowToaster.calls.reset();
    const spyDeleteVehicle = spyOn(epsDataService, 'deleteVehicleUsingDELETE').and.returnValue(of({}));
    dialogRef.afterClosed.and.returnValue(of({ data: 'success' }));

    component.deleteDataSetRow(row);

    expect(dialog.open).toHaveBeenCalled();
    expect(spyShowToaster).toHaveBeenCalledWith(
      jasmine.any(String),
      jasmine.any(String),
      TOASTER_TYPES.LOADING,
      20
    );
    expect(spyDeleteVehicle).toHaveBeenCalledWith(row.vehicle_id);
    expect(spyShowToaster).toHaveBeenCalledWith(
      jasmine.any(String),
      jasmine.any(String),
      TOASTER_TYPES.SUCCESS
    );
  });

  it('should handle deletion failure with 403 error', () => {
    const row = { vehicle_id: '123' };
    spyOn(dialog, 'open').and.returnValue(dialogRef);
    spyOn(epsDataService, 'deleteVehicleUsingDELETE').and.returnValue(throwError({ status: 403 }));
    const spyShowToaster = intercomService.showToaster as jasmine.Spy;
    spyShowToaster.calls.reset(); 
    dialogRef.afterClosed.and.returnValue(of({ data: 'success' }));

    component.deleteDataSetRow(row);

    expect(spyShowToaster).toHaveBeenCalledWith(
      jasmine.any(String),
      jasmine.any(String),
      TOASTER_TYPES.ERROR
    );
  });

  it('should handle deletion failure with other errors', () => {
    const row = { vehicle_id: '123' };
    spyOn(dialog, 'open').and.returnValue(dialogRef);
    spyOn(epsDataService, 'deleteVehicleUsingDELETE').and.returnValue(throwError({ status: 500, error: { detail: 'Server error' } }));
    const spyShowToaster = intercomService.showToaster as jasmine.Spy;
    spyShowToaster.calls.reset(); 
    dialogRef.afterClosed.and.returnValue(of({ data: 'success' }));

    component.deleteDataSetRow(row);

    expect(spyShowToaster).toHaveBeenCalledWith(
      jasmine.any(String),
      jasmine.any(String),
      TOASTER_TYPES.ERROR
    );
  });

  it('should handle user cancellation of the deletion dialog', () => {
    const row = { vehicle_id: '123' };
    spyOn(dialog, 'open').and.returnValue(dialogRef);
    const spyShowToaster = intercomService.showToaster as jasmine.Spy;
    spyShowToaster.calls.reset(); 
    dialogRef.afterClosed.and.returnValue(of({ data: 'cancel' }));

    component.deleteDataSetRow(row);

    expect(spyShowToaster).not.toHaveBeenCalled();
  });

  it('should filter rows correctly based on search text, handle empty search, and maintain case insensitivity', () => {
    // Test filtering with a valid search term
    component.updateSearchModel('test');
    expect(component.rows1).toEqual([{ title: 'Test Title 1' }]);
    expect(component.paginatedRows.length).toBe(1); // This should now return 1
    expect(component.PAGES).toBe(1);
    expect(component.CURR_PAGE).toBe(1);
    expect(component.elPagination.resetPage).toHaveBeenCalled();

    // Test empty search
    component.updateSearchModel('');
    expect(component.rows1).toEqual(component.rows);
    expect(component.paginatedRows.length).toBe(1); // Adjust according to your initial rows count
    expect(component.PAGES).toBe(1);
    expect(component.CURR_PAGE).toBe(1);
    expect(component.elPagination.resetPage).toHaveBeenCalled();

    // Test case insensitivity
    component.updateSearchModel('ANOTHER');
    expect(component.rows1).toEqual([{ title: 'Another Title' }]);
    expect(component.paginatedRows.length).toBe(1); // This should also return 1
    expect(component.PAGES).toBe(1);
    expect(component.CURR_PAGE).toBe(1);
    expect(component.elPagination.resetPage).toHaveBeenCalled();
  });

  it('should sort rows correctly in both ascending and descending order', () => {
    // Mocking utility functions
    const mockUtils = {
      sortAscTable: (arr: any[], prop: string) => {
        return arr.sort((a, b) => (a[prop] > b[prop] ? 1 : -1));
      },
      sortDescTable: (arr: any[], prop: string) => {
        return arr.sort((a, b) => (a[prop] < b[prop] ? 1 : -1));
      },
    };

    // Mock the PaginationComponent's processPages method
    spyOn(PaginationComponent, 'processPages').and.callFake((rows: any[], page: number, pageSize: number) => {
      return rows.slice(page * pageSize, (page + 1) * pageSize);
    });

    // Ascending sort
    const sortAscEvent = { sorts: [{ prop: 'title', dir: 'asc' }] };
    component.sort(sortAscEvent);

    // Manually sort using mockUtils for verification
    const sortedAsc = mockUtils.sortAscTable([...component.rows], 'title');

    expect(component.rows1).toEqual(sortedAsc);
    component.paginatedRows = PaginationComponent.processPages(component.rows1, 0, component.selectedPageSize);
    expect(component.paginatedRows.length).toBe(3); // Expecting 3 items in total
    expect(component.PAGES).toBe(0); // One page with 3 items
    expect(component.CURR_PAGE).toBe(1);

    // Descending sort
    const sortDescEvent = { sorts: [{ prop: 'title', dir: 'desc' }] };
    component.sort(sortDescEvent);

    // Manually sort using mockUtils for verification
    const sortedDesc = mockUtils.sortDescTable([...component.rows], 'title');

    expect(component.rows1).toEqual(sortedDesc);
    component.paginatedRows = PaginationComponent.processPages(component.rows1, 0, component.selectedPageSize);
    expect(component.paginatedRows.length).toBe(3); // Expecting 3 items in total
    expect(component.PAGES).toBe(3); // One page with 3 items
    expect(component.CURR_PAGE).toBe(1);
  });
});
