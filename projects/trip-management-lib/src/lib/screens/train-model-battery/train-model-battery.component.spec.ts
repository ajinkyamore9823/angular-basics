import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TrainModelBatteryComponent } from './train-model-battery.component';
import { HttpClientModule } from '@angular/common/http';
import { MatDialogModule } from '@angular/material/dialog';
import { RouterModule } from '@angular/router';
import { BatteryRangeControllerService } from 'api-lib';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { TranslateModule } from '@ngx-translate/core';

describe('TrainModelBatteryComponent', () => {
  let component: TrainModelBatteryComponent;
  let fixture: ComponentFixture<TrainModelBatteryComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ TrainModelBatteryComponent ],
      imports: [HttpClientModule,MatDialogModule,RouterModule.forRoot([]),MatSnackBarModule,TranslateModule.forRoot()],
      providers: [BatteryRangeControllerService],
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(TrainModelBatteryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
