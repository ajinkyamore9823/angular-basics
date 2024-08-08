import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FleetInsightsComponent } from './fleet-insights.component';
import { MatDialogModule } from '@angular/material/dialog';
import { IntercomService } from 'common-lib';
import { RouterTestingModule } from '@angular/router/testing';
import { BatteryRangeControllerService } from 'api-lib';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { of } from 'rxjs';

describe('FleetInsightsComponent', () => {
  let component: FleetInsightsComponent;
  let fixture: ComponentFixture<FleetInsightsComponent>;
  let mockBatteryRangeControllerService: any;
  let mockIntercomService: any;

  beforeEach(async () => {
    mockBatteryRangeControllerService = {
      getAllFleetInsightsUsingGET: jasmine.createSpy('getAllFleetInsightsUsingGET').and.returnValue(of([
        { vin: 'ABC123', soh: 90 },
        { vin: 'XYZ789', soh: 85 }
      ]))
    };

    mockIntercomService = {
      setSelectedModule: jasmine.createSpy('setSelectedModule')
    };

    await TestBed.configureTestingModule({
      declarations: [ FleetInsightsComponent ],
      imports: [
        MatDialogModule,
        RouterTestingModule,
        HttpClientTestingModule,
        TranslateModule.forRoot()
      ],
      providers: [
        { provide: BatteryRangeControllerService, useValue: mockBatteryRangeControllerService },
        { provide: IntercomService, useValue: mockIntercomService },
        TranslateService
      ]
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

  it('should call getAllFleetInsightsUsingGET and createChart on getChartData', () => {
    spyOn(component, 'createChart');

    component.getChartData();

    expect(mockBatteryRangeControllerService.getAllFleetInsightsUsingGET).toHaveBeenCalled();
    expect(component.createChart).toHaveBeenCalledWith([
      { vin: 'XYZ789', soh: 85 },
      { vin: 'ABC123', soh: 90 }
    ]);
  });

  it('should sort chartData by soh in ascending order', () => {
    component.getChartData();
    fixture.detectChanges();

    expect(component.chartData).toEqual([
      { vin: 'XYZ789', soh: 85 },
      { vin: 'ABC123', soh: 90 }
    ]);
  });

  it('should assign chartData and call createChart with sorted data', () => {
    spyOn(component, 'createChart').and.callThrough();

    component.getChartData();
    fixture.detectChanges();

    expect(component.chartData).toEqual([
      { vin: 'XYZ789', soh: 85 },
      { vin: 'ABC123', soh: 90 }
    ]);
    expect(component.createChart).toHaveBeenCalledWith([
      { vin: 'XYZ789', soh: 85 },
      { vin: 'ABC123', soh: 90 }
    ]);
  });
  

  it('should have a callback method', () => {
    expect(component.callback).toBeDefined();
    expect(typeof component.callback).toBe('function');
  });

  it('should call callback method without errors', () => {
    expect(() => component.callback()).not.toThrow();
  });

});
