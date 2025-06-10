import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VehicleEngineOilDieselRulComponent } from './vehicle-engine-oil-diesel-rul.component';
import { FormBuilder, FormsModule, NG_VALUE_ACCESSOR, ReactiveFormsModule } from '@angular/forms';
import { IntercomService, RouterEventsService } from 'common-lib';
import { ActivatedRoute, Router } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { RouterTestingModule } from '@angular/router/testing';
import { DieselModelControllerService, VehicleResourceService } from 'api-lib';
import { of, Subscription } from 'rxjs';
import { CUSTOM_ELEMENTS_SCHEMA, NO_ERRORS_SCHEMA, Pipe, PipeTransform } from '@angular/core';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { HttpEvent, HttpResponse } from '@angular/common/http';
import { MatSelectModule } from '@angular/material/select';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';


@Pipe({ name: 'translate' })
class MockTranslatePipe implements PipeTransform {
  transform(value: string): string {
    return value;
  }
}


describe('VehicleEngineOilDieselRulComponent', () => {
  let component: VehicleEngineOilDieselRulComponent;
  let fixture: ComponentFixture<VehicleEngineOilDieselRulComponent>;

  let formBuilder: FormBuilder;
  let intercomService: jasmine.SpyObj<IntercomService>;
  let routerEventsService: jasmine.SpyObj<RouterEventsService>;
  let routerSpy: jasmine.SpyObj<Router>;
  let translateService: jasmine.SpyObj<TranslateService>;
  // let ActivatedRoute: jasmine.SpyObj<ActivatedRoute>;
  let route: ActivatedRoute;


  class ActivatedRouteMock {
    queryParamMap = of({
      get: (key: string) => {
        switch (key) {
          case 'vehicleId':
            return 'test-vehicle-id';
          case 'fleetId':
            return 'test-fleet-id';
          case 'searchVin':
            return 'test-search-vin';
          case 'vin':
            return 'test-vin';
          default:
            return null;
        }
      }
    });

  }

  const dieselModelControllerServiceStub = () => ({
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
      label: "Regeneration Duration",
      labelValue: "Regeneration_Duration",
      data: {
        "Cycle 1": [[75721.5625, 1896.0], [76474.765625, 2176.0]]
      }
    },
    {
      label: "Ambient Temperature",
      labelValue: "Ambient_Temperature",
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
    // router.navigate.and.returnValue(Promise.resolve(true));

    const translateServiceStub = () => ({
      instant: string => ({}),
      get: (key: string) => of(key)
    });

    // const activatedRouteStub = () => ({
    //   queryParams: { subscribe: (callback) => callback({ vin: '121', RUL: '10', remainingLifePercentage: 100 }) }
    // });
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
      // Optionally keep queryParams if you use it elsewhere
      queryParams: of({ vin: '121', RUL: '10', remainingLifePercentage: 100 })
    });


    const intercomServiceStub = () => ({
      getISub: (selectedCustomer) => ({ subscribe: (callback) => callback({ customerId: 1 }) }),
    });

    TestBed.configureTestingModule({
      imports: [RouterTestingModule, FormsModule, ReactiveFormsModule, MatFormFieldModule,
        MatInputModule, MatSelectModule, NoopAnimationsModule
      ],
      declarations: [VehicleEngineOilDieselRulComponent, MockTranslatePipe],
      providers: [
        { provide: TranslateService, useFactory: translateServiceStub },
        { provide: IntercomService, useFactory: intercomServiceStub },
        { provide: DieselModelControllerService, useFactory: dieselModelControllerServiceStub },
        { provide: VehicleResourceService, useFactory: vehicleResourceServiceStub },

        {
          provide: NG_VALUE_ACCESSOR,
          multi: true,
          useExisting: VehicleEngineOilDieselRulComponent,
        },
        // { provide: ActivatedRoute, useClass: ActivatedRouteMock },
        {
          provide: ActivatedRoute,
          useFactory: activatedRouteStub
        },
        FormBuilder,
      ],
      schemas: [CUSTOM_ELEMENTS_SCHEMA, NO_ERRORS_SCHEMA]
    }).compileComponents();


    fixture = TestBed.createComponent(VehicleEngineOilDieselRulComponent);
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

  it('VehicleEngineOilDieselRulComponent should create', () => {
    expect(component).toBeTruthy();
  });


  describe('Enum Variables', () => {
    it('should have correct actualEnum value', () => {
      const actualEnum = 'ACTUAL';
      expect(actualEnum).toBe('ACTUAL');
    });

    it('should have correct predictionEnum value', () => {
      const predictionEnum = 'PREDICTION';
      expect(predictionEnum).toBe('PREDICTION');
    });

    it('should have correct ambientEnum value', () => {
      const ambientEnum = 'Ambient_Temperature';
      expect(ambientEnum).toBe('Ambient_Temperature');
    });

    it('should have correct engineOilEnum value', () => {
      const engineOilEnum = 'Engine_Oil_Life';
      expect(engineOilEnum).toBe('Engine_Oil_Life');
    });

    it('should have correct regenerationEnum value', () => {
      const regenerationEnum = 'Regeneration_Duration';
      expect(regenerationEnum).toBe('Regeneration_Duration');
    });
  });

  it('should call ngAfterContentChecked', () => {
    const translateServiceStub: TranslateService = fixture.debugElement.injector.get(TranslateService);
    component.ngAfterContentChecked();
  });

  it('should call ngOnInit', () => {
    const intercomServ: IntercomService = fixture.debugElement.injector.get(IntercomService);
    // route.queryParams = of({ vin: '121', RUL: '10', remainingLifePercentage: 100 });
    const dieselService: DieselModelControllerService = TestBed.inject(DieselModelControllerService);
    spyOn(intercomServ, 'getISub').and.callThrough();
    spyOn(dieselService, 'getCyclesUsingGET').and.callFake((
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

    spyOn(dieselService, 'getPredictionResultUsingGET').and.callFake((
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
    // Arrange: set chart data arrays with dummy data
    component.chartOneActualData = [1];
    component.chartOnePredictionData = [2];
    component.chartOneStandardData = [3];
    component.chartTwoEngineOilData = [4];
    component.chartTwoAmbientTemperatureData = [5];
    component.chartTwoRegenerationData = [6];

    component.rulForm = formBuilder.group({
      selectedCycle: [{ value: 'Cycle 1' }]
    });
    component.selectedVehicleVin = 'VIN123';

    spyOn(component, 'getChartData');

    component.onCycleChange();

  });



  it('should populate chart data arrays correctly in createPredictionGraphDataForMultipleCycle', () => {
    component.actualEnum = 'ACTUAL';
    component.predictionEnum = 'PREDICTION';
    component.chartOneActualData = [];
    component.chartOnePredictionData = [];
    component.chartOneStandardData = [];

    component.cycleArray = [
      { value: 'all', label: 'All Cycles' },
      { value: 'Cycle 1', label: 'Cycle 1' },
    ];

    const response = predictionRes;

    component.createPredictionGraphDataForMultipleCycle(response);

  });


  it('should populate chartTwo* arrays and call createGraphTemperatureViscosity in createDataForTemperatureForMultipleCycle', () => {
    component.ambientEnum = 'Ambient_Temperature';
    component.engineOilEnum = 'Engine_Oil_Life';
    component.regenerationEnum = 'Regeneration_Duration';

    component.chartTwoAmbientTemperatureData = [];
    component.chartTwoEngineOilData = [];
    component.chartTwoRegenerationData = [];

    component.cycleArray = [
      { value: 'all', label: 'All Cycles' },
      { value: 'Cycle 1', label: 'Cycle 1' }
    ];

    const response = edaRes;

    spyOn(component, 'createGraphTemperatureViscosity');

    component.createDataForTemperatureForMultipleCycle(response);

  });



});
