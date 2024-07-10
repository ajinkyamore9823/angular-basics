import { ComponentFixture, TestBed } from '@angular/core/testing';
import { IntercomService } from 'common-lib';
import { BatteryRangePredicitionComponent } from './battery-range-predicition.component';
import { BatteryRangeControllerService } from 'api-lib';
import { HttpClientModule } from '@angular/common/http';
import { MatDialogModule } from '@angular/material/dialog';
import { RouterTestingModule } from '@angular/router/testing';
import { TranslateModule, TranslateService } from '@ngx-translate/core';

describe('BatteryRangePredicitionComponent', () => {
  let component: BatteryRangePredicitionComponent;
  let fixture: ComponentFixture<BatteryRangePredicitionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ BatteryRangePredicitionComponent ],
      providers: [IntercomService, BatteryRangeControllerService,TranslateService
      ],
      imports: [HttpClientModule, MatDialogModule,RouterTestingModule, TranslateModule.forRoot()],
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(BatteryRangePredicitionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
