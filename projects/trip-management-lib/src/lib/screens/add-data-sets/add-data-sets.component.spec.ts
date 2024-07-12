import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddDataSetsComponent } from './add-data-sets.component';
import { MatDialog } from '@angular/material/dialog';
import { RouterTestingModule } from '@angular/router/testing';
import { of } from 'rxjs';
import { BatteryRangeControllerService } from 'api-lib';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { TranslateModule, TranslateService } from '@ngx-translate/core';

describe('AddDataSetsComponent', () => {
  let component: AddDataSetsComponent;
  let fixture: ComponentFixture<AddDataSetsComponent>;

  const batteryRangeControllerServiceMock = {
    createDataSetEntryUsingPOST: () => of({}),
  };

  const matSnackBarMock = {
    open: jasmine.createSpy('open'), // You can add more spy methods as needed
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AddDataSetsComponent ],
      providers: [
        { provide: MatDialog, useValue: {} }, // Add MatDialog provider with an empty object
        { provide: BatteryRangeControllerService, useValue: batteryRangeControllerServiceMock }, // Provide the mock
        { provide: MatSnackBar, useValue: matSnackBarMock },
        TranslateService
      ],
      imports: [
        RouterTestingModule,MatSnackBarModule,TranslateModule.forRoot()],
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AddDataSetsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
