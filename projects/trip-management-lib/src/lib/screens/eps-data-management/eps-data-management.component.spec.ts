import { ComponentFixture, TestBed } from '@angular/core/testing';
import { EpsDataManagementComponent } from './eps-data-management.component';
import { RouterTestingModule } from '@angular/router/testing';
import { MatDialogModule, MatDialog, MatDialogRef } from '@angular/material/dialog';
import { HttpClientModule } from '@angular/common/http';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { Router } from '@angular/router';
import { of, throwError } from 'rxjs';
import { EpsDataService } from '../../service/eps-data.service';
import { IntercomService, TOASTER_TYPES } from 'common-lib';
import { PopupComponent } from 'common-lib';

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
});
