import { ComponentFixture, TestBed } from '@angular/core/testing';
import { VehicleLiionBatteryRulComponent } from './vehicle-liion-battery-rul.component';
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
import { GasolineModelControllerService, LithiumBatteryControllerService, VehicleResourceService } from 'api-lib';


@Pipe({ name: 'translate' })
class MockTranslatePipe implements PipeTransform {
  transform(value: string): string {
    return value;
  }
}

describe('VehicleLiionBatteryRulComponent', () => {

  let component: VehicleLiionBatteryRulComponent;
  let fixture: ComponentFixture<VehicleLiionBatteryRulComponent>;

  let formBuilder: FormBuilder;
  let intercomService: jasmine.SpyObj<IntercomService>;
  let routerEventsService: jasmine.SpyObj<RouterEventsService>;
  let routerSpy: jasmine.SpyObj<Router>;
  let translateService: jasmine.SpyObj<TranslateService>;
  let route: ActivatedRoute;



  const LithiumBatteryControllerServiceStub = () => ({
    getPredectionUsingGET: (vin, observe = 'body', reportProgress = false) => {
      if (observe === 'events') {
        return of({} as HttpEvent<any>);
      }
      if (observe === 'response') {
        return of({ body: predictionRes } as HttpResponse<any>);
      }
      // Default: 'body'
      return of(predictionRes);
    },
    getEDAUsingGET: (vin, observe = 'body', reportProgress = false) => {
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
      label: "SOH Test result",
      labelValue: "SOH_RESULT",
      data: {
        "ACTUAL": [[12, 12], [12, 34]],
        "PREDICTION": [[12, 12], [12, 34]]
      }
    },
    {
      label: "RUL Test result",
      labelValue: "RUL_RESULT",
      data: {
        "ACTUAL": [[12, 12], [12, 34]],
        "PREDICTION": [[12, 12], [12, 34]]
      }
    }
  ];

  let edaRes = [
    {
      "label": "State of Health",
      "labelValue": "state_of_health",
      "data": {
        "soh": [{
          "cycle_number": 9,
          "soh": 99.4627965740708,
          "soh_mean": 22.633474074074,
          "soh_minstd": 20.05463309813,
          "soh_maxstd": 25.212315050018
        }]
      }
    }, {
      "label": "Temperature Variation",
      "labelValue": "temperature_variation",
      "data": {
        "temperature": [{
          "cycle_number": 9,
          "temperature": 24.6037111111111,
          "temperature_mean": 99.8095238095239,
          "temperature_minstd": 99.9054573941833,
          "temperature_maxstd": 99.684126984127
        }]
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
      declarations: [VehicleLiionBatteryRulComponent, MockTranslatePipe],
      providers: [
        { provide: TranslateService, useFactory: translateServiceStub },
        { provide: IntercomService, useFactory: intercomServiceStub },
        { provide: LithiumBatteryControllerService, useFactory: LithiumBatteryControllerServiceStub },
        { provide: VehicleResourceService, useFactory: vehicleResourceServiceStub },

        {
          provide: NG_VALUE_ACCESSOR,
          multi: true,
          useExisting: VehicleLiionBatteryRulComponent,
        },
        {
          provide: ActivatedRoute,
          useFactory: activatedRouteStub
        },
        FormBuilder,
      ],
      schemas: [CUSTOM_ELEMENTS_SCHEMA, NO_ERRORS_SCHEMA]

    }).compileComponents();


    fixture = TestBed.createComponent(VehicleLiionBatteryRulComponent);
    component = fixture.componentInstance;

    formBuilder = TestBed.inject(FormBuilder);
    routerEventsService = TestBed.inject(RouterEventsService) as jasmine.SpyObj<RouterEventsService>;
    translateService = TestBed.inject(TranslateService) as jasmine.SpyObj<TranslateService>;
    routerSpy = TestBed.inject(Router) as jasmine.SpyObj<Router>;
    route = TestBed.inject(ActivatedRoute);

    component.selectedCustomerSubscription = new Subscription();
    component.routeSubscription = new Subscription();

  });


  it('VehicleLiionBatteryRulComponent should create', () => {
    expect(component).toBeTruthy();
  });

  it('should call ngAfterContentChecked', () => {
    const translateServiceStub: TranslateService = fixture.debugElement.injector.get(TranslateService);
    component.ngAfterContentChecked();
  });

  it('should call ngOnInit', () => {
    const intercomServ: IntercomService = fixture.debugElement.injector.get(IntercomService);
    const liionService: LithiumBatteryControllerService = TestBed.inject(LithiumBatteryControllerService);
    spyOn(intercomServ, 'getISub').and.callThrough();
    spyOn(liionService, 'getPredectionUsingGET').and.callFake((
      vin: any,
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

    spyOn(liionService, 'getEDAUsingGET').and.callFake((
      vin: any,
      observe?: 'body' | 'response' | 'events',
      reportProgress?: boolean
    ): any => {
      if (observe === 'events') {
        return of({} as HttpEvent<any>);
      }
      if (observe === 'response') {
        return of({ body: edaRes } as HttpResponse<any>);
      }
      // Default: 'body'
      return of(edaRes);
    });



    component.ngOnInit();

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

  // it('should call getTempMean', () => {
  //     component.chartDataTemperature = edaRes[1].data.temperature;
  //     component.getTempMean();
  // });


});
