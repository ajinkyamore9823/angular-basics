import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FleetInsightsComponent } from './fleet-insights.component';
import { MatDialogModule } from '@angular/material/dialog';
import { IntercomService } from 'common-lib';
import { RouterTestingModule } from '@angular/router/testing';
import { BatteryRangeControllerService } from 'api-lib';
import { HttpClientModule } from '@angular/common/http';
import { TranslateModule, TranslateService } from '@ngx-translate/core';

describe('FleetInsightsComponent', () => {
  let component: FleetInsightsComponent;
  let fixture: ComponentFixture<FleetInsightsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ FleetInsightsComponent ],
      imports: [MatDialogModule,RouterTestingModule,HttpClientModule,TranslateModule.forRoot()],
      providers: [IntercomService,BatteryRangeControllerService,TranslateService]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(FleetInsightsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
