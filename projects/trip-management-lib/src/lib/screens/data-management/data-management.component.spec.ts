import { ComponentFixture, TestBed } from '@angular/core/testing';
import { IntercomService, PaginationComponent, PopupComponent, TOASTER_TYPES } from 'common-lib';
import { DataManagementComponent } from './data-management.component';
import { MatDialogModule } from '@angular/material/dialog';
import { RouterTestingModule } from '@angular/router/testing';
import { HttpClientModule } from '@angular/common/http';
import { NgxDatatableModule } from '@swimlane/ngx-datatable';
import { BatteryRangeControllerService } from 'api-lib';
import { TranslateModule, TranslateService } from '@ngx-translate/core';

describe('DataManagementComponent', () => {
  let component: DataManagementComponent;
  let fixture: ComponentFixture<DataManagementComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ DataManagementComponent ,PopupComponent],
      imports: [
        MatDialogModule,
        RouterTestingModule,
        HttpClientModule,
        NgxDatatableModule, // Include this if your component uses NgxDatatable,
        TranslateModule.forRoot()
      ],
      providers: [
        IntercomService,
        BatteryRangeControllerService,
        TranslateService
      ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(DataManagementComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
