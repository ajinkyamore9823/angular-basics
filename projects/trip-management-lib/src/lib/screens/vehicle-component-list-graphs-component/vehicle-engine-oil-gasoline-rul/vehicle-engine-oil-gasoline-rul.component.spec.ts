import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VehicleEngineOilGasolineRulComponent } from './vehicle-engine-oil-gasoline-rul.component';
import { CUSTOM_ELEMENTS_SCHEMA, NO_ERRORS_SCHEMA, Pipe, PipeTransform } from '@angular/core';
import { FormBuilder, FormsModule, NG_VALUE_ACCESSOR, ReactiveFormsModule } from '@angular/forms';
import { IntercomService, RouterEventsService } from 'common-lib';
import { ActivatedRoute, Router } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { of, Subscription } from 'rxjs';
import { HttpEvent, HttpResponse } from '@angular/common/http';
import { RouterTestingModule } from '@angular/router/testing';
import { MatFormFieldModule } from '@angular/material/form-field';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';
import { MatSelectModule } from '@angular/material/select';
import { MatInputModule } from '@angular/material/input';
import { GasolineModelControllerService, VehicleResourceService } from 'api-lib';


@Pipe({ name: 'translate' })
class MockTranslatePipe implements PipeTransform {
  transform(value: string): string {
    return value;
  }
}


describe('VehicleEngineOilGasolineRulComponent', () => {

  let component: VehicleEngineOilGasolineRulComponent;
  let fixture: ComponentFixture<VehicleEngineOilGasolineRulComponent>;

  let formBuilder: FormBuilder;
  let intercomService: jasmine.SpyObj<IntercomService>;
  let routerEventsService: jasmine.SpyObj<RouterEventsService>;
  let routerSpy: jasmine.SpyObj<Router>;
  let translateService: jasmine.SpyObj<TranslateService>;
  let route: ActivatedRoute;



  const gasolineModelControllerServiceStub = () => ({
    getCyclesUsingGET: (vin, observe = 'body', reportProgress = false) => {
      if (observe === 'events') {
        return of({} as HttpEvent<any>);
      }
      if (observe === 'response') {
        return of({ body: ["Cycle 1", "Cycle 2"] } as HttpResponse<any>);
      }
      // Default: 'body'
      return of(["Cycle 1", "Cycle 2"]);
    },
    getPredictionResultUsingGET: (cycle, vin, observe = 'body', reportProgress = false) => {
      if (observe === 'events') {
        return of({} as HttpEvent<any>);
      }
      if (observe === 'response') {
        return of({ body: predictionRes } as HttpResponse<any>);
      }
      // Default: 'body'
      return of(predictionRes);
    },
    getEDAResultUsingGET: (cycle, vin, observe = 'body', reportProgress = false) => {
      if (observe === 'events') {
        return of({} as HttpEvent<any>);
      }
      if (observe === 'response') {
        return of({ body: edaRes } as HttpResponse<any>);
      }
      // Default: 'body'
      return of(edaRes);
    },

  });

  let predictionRes = [
    {
      label: "Prediction",
      labelValue: "PREDICTION",
      data: {
        "Cycle 1": [[30.0, 99.10985565], [210.0, 99.26636505]]
      }
    },
    {
      label: "Actual",
      labelValue: "ACTUAL",
      data: {
        "Cycle 1": [[30.0, 99.10985565], [210.0, 99.26636505]]
      }
    },
  ];

  let edaRes = [
    {
      label: "Change_in_oil_pressure",
      labelValue: "Change_in_oil_pressure",
      data: {
        "Cycle 1": [[75721.5625, 1896.0], [76474.765625, 2176.0]]
      }
    },
    {
      label: "Change_in_oil_temperature",
      labelValue: "Change_in_oil_temperature",
      data: {
        "Cycle 1": [[74658.421875, 26.5], [74658.828125, 27.0]]
      }
    },
    {
      label: "Engine Oil Life",
      labelValue: "Engine_Oil_Life",
      data: {
        "Cycle 1": [[74658.421875, 99.9938960748], [74658.828125, 99.9938960748]]
      }
    }
  ];

  let predictionResForAllCycle = [
    {
      label: "Prediction",
      labelValue: "PREDICTION",
      data: {
        "Cycle 1": [[30.0, 99.10985565], [210.0, 99.26636505]],
        "Cycle 2": [[40.0, 949.10985565], [310.0, 995.26636505]]
      }
    },
    {
      label: "Actual",
      labelValue: "ACTUAL",
      data: {
        "Cycle 1": [[30.0, 99.10985565], [210.0, 99.26636505]],
        "Cycle 2": [[20.0, 992.10985565], [230.0, 959.26636505]]
      }
    },
  ];

  let edaResForAllCycle = [
    {
      label: "Change_in_oil_pressure",
      labelValue: "Change_in_oil_pressure",
      data: {
        "Cycle 1": [[75721.5625, 1896.0], [76474.765625, 2176.0]],
        "Cycle 2": [[76321.5625, 1896.0], [77874.765625, 2176.0]]

      }
    },
    {
      label: "Change_in_oil_temperature",
      labelValue: "Change_in_oil_temperature",
      data: {
        "Cycle 1": [[74658.421875, 26.5], [74658.828125, 27.0]],
        "Cycle 2": [[75721.5625, 1896.0], [76474.765625, 2176.0]]
      }
    }
  ];

  const vehicleResourceServiceStub = () => ({
    getVehicleComponentsByVehicleIdUsingGET: (customerId: number, vehicleId: number, limit?: number, sortType?: string, statusFilter?: string, componentFilter?: string, observe = 'body', reportProgress = false) => {
      if (observe === 'events') {
        return of({} as HttpEvent<any>);
      }
      if (observe === 'response') {
        return of({ body: componentAPIRes } as HttpResponse<any>);
      }
      return of(componentAPIRes);
    }
  });

  let componentAPIRes = {
    "componentDetailsDTO": [{
      "componentName": "Engine Oil Gasoline",
      "version": "Advance AI",
      "remainingLifePercentage": 14,
      "status": "Bad",
      "remainingKilometers": "800 kilometres / 35 Days",
      "remainingMiles": "497 Miles / 35 Days",
      "vehicleId": 27,
      "vin": "1F9VZ23S9A5903540"
    }],
    "goodComponentsCount": 0,
    "badComponentsCount": 1,
    "okComponentsCount": 0,
    "criticalComponentsCount": 0,
    "userPrefUnitDistance": "miles",
    "systemDefaultUnitDistance": "miles",
    "displayUnitDistance": "Miles",
    "userPrefUnitDTO": {
      "userPrefUnitDTO": {
        "DISTANCE": "miles",
        "TEMPERATURE": "fahrenheit",
        "VOLUME": "litres"
      }
    }
  }




  beforeEach(() => {

    const router = jasmine.createSpyObj('Router', ['navigateByUrl']);
    const translateServiceStub = () => ({
      instant: string => ({}),
      get: (key: string) => of(key)
    });
    const activatedRouteStub = () => ({
      queryParamMap: of({
        get: (key: string) => {
          switch (key) {
            case 'remainingLifePercentage':
              return 100;
            case 'RUL':
              return '100';
            case 'vin':
              return '121';
            default:
              return null;
          }
        }
      }),
      queryParams: of({ vin: '121', RUL: '10', remainingLifePercentage: 100 })
    });

    const intercomServiceStub = () => ({
      getISub: (selectedCustomer) => ({ subscribe: (callback) => callback({ customerId: 1 }) }),
    });



    TestBed.configureTestingModule({
      imports: [RouterTestingModule, FormsModule, ReactiveFormsModule, MatFormFieldModule,
        MatInputModule, MatSelectModule, NoopAnimationsModule
      ],
      declarations: [VehicleEngineOilGasolineRulComponent, MockTranslatePipe],
      providers: [
        { provide: TranslateService, useFactory: translateServiceStub },
        { provide: IntercomService, useFactory: intercomServiceStub },
        { provide: GasolineModelControllerService, useFactory: gasolineModelControllerServiceStub },
        { provide: VehicleResourceService, useFactory: vehicleResourceServiceStub },

        {
          provide: NG_VALUE_ACCESSOR,
          multi: true,
          useExisting: VehicleEngineOilGasolineRulComponent,
        },
        {
          provide: ActivatedRoute,
          useFactory: activatedRouteStub
        },
        FormBuilder,
      ],
      schemas: [CUSTOM_ELEMENTS_SCHEMA, NO_ERRORS_SCHEMA]

    }).compileComponents();


    fixture = TestBed.createComponent(VehicleEngineOilGasolineRulComponent);
    component = fixture.componentInstance;

    formBuilder = TestBed.inject(FormBuilder);
    routerEventsService = TestBed.inject(RouterEventsService) as jasmine.SpyObj<RouterEventsService>;
    translateService = TestBed.inject(TranslateService) as jasmine.SpyObj<TranslateService>;
    routerSpy = TestBed.inject(Router) as jasmine.SpyObj<Router>;
    route = TestBed.inject(ActivatedRoute);

    component.rulForm = formBuilder.group({
      selectedCycle: [''],
    });

    component.selectedCustomerSubscription = new Subscription();
    component.routeSubscription = new Subscription();

  });


  it('VehicleEngineOilGasolineRulComponent should create', () => {
    expect(component).toBeTruthy();
  });

  it('should call ngAfterContentChecked', () => {
    const translateServiceStub: TranslateService = fixture.debugElement.injector.get(TranslateService);
    component.ngAfterContentChecked();
  });

  it('should call ngOnInit', () => {
    const intercomServ: IntercomService = fixture.debugElement.injector.get(IntercomService);
    // route.queryParams = of({ vin: '121', RUL: '10', remainingLifePercentage: 100 });
    const gasolineService: GasolineModelControllerService = TestBed.inject(GasolineModelControllerService);
    spyOn(intercomServ, 'getISub').and.callThrough();
    spyOn(gasolineService, 'getCyclesUsingGET').and.callFake((
      vin: any,
      observe?: 'body' | 'response' | 'events',
      reportProgress?: boolean
    ): any => {
      if (observe === 'events') {
        return of({} as HttpEvent<any>);
      }
      if (observe === 'response') {
        return of({ body: ["Cycle 1", "Cycle 2"] } as HttpResponse<any>);
      }
      // Default: 'body'
      return of(["Cycle 1", "Cycle 2"]);
    });

    spyOn(gasolineService, 'getPredictionResultUsingGET').and.callFake((
      vin: any,
      cycle: any,
      observe?: 'body' | 'response' | 'events',
      reportProgress?: boolean
    ): any => {
      if (observe === 'events') {
        return of({} as HttpEvent<any>);
      }
      if (observe === 'response') {
        return of({ body: predictionRes } as HttpResponse<any>);
      }
      // Default: 'body'
      return of(predictionRes);
    });

    component.rulForm.controls['selectedCycle'].setValue('Cycle 1');


    component.ngOnInit();

  });

  it('should reset chart data arrays and call getChartData on onCycleChange', () => {
    spyOn(component, 'getChartData');

    component.onCycleChange();

    expect(component.getChartData).toHaveBeenCalled();
  });

  it('should call createPredictionGraphDataForMultipleCycle function', () => {
    component.cycleArray = [
      { value: 'all', label: 'All Cycles' },
      { value: 'Cycle 1', label: 'Cycle 1' },
      { value: 'Cycle 2', label: 'Cycle 2' }
    ];

    component.createPredictionGraphDataForMultipleCycle(predictionResForAllCycle);

  });

  it('should call createDataForTemperatureForMultipleCycle function', () => {
    component.cycleArray = [
      { value: 'all', label: 'All Cycles' },
      { value: 'Cycle 1', label: 'Cycle 1' },
      { value: 'Cycle 2', label: 'Cycle 2' }
    ];

    component.createDataForTemperatureForMultipleCycle(edaResForAllCycle);

  });

  it('should return correct color class based on percentage in checkRulProgressColor', () => {
    // > 50
    expect(component.checkRulProgressColor(75)).toBe('green-color-div');
    // 21-50
    expect(component.checkRulProgressColor(30)).toBe('yellow-color-div');
    // 10-20
    expect(component.checkRulProgressColor(15)).toBe('orange-color-div');
    // < 10
    expect(component.checkRulProgressColor(5)).toBe('red-color-div');
    // edge cases
    expect(component.checkRulProgressColor(50)).toBe('yellow-color-div');
    expect(component.checkRulProgressColor(20)).toBe('orange-color-div');
    expect(component.checkRulProgressColor(10)).toBe('orange-color-div');
  });

});
