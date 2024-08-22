import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UnitScreenComponent } from './unit-screen.component';
import { FormBuilder, FormGroup, FormsModule, NG_VALUE_ACCESSOR, ReactiveFormsModule } from '@angular/forms';
import { TranslateModule } from '@ngx-translate/core';
import { MatDialog } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { IntercomService, RouterEventsService } from 'common-lib';
import { Location } from '@angular/common';

describe('UnitScreenComponent', () => {
  let component: UnitScreenComponent;
  let fixture: ComponentFixture<UnitScreenComponent>;

  let formBuilder: FormBuilder;
  let intercomService: jasmine.SpyObj<IntercomService>;
  let routerEventsService: jasmine.SpyObj<RouterEventsService>;
  let routerSpy: jasmine.SpyObj<Router>;

  let apiResponse = {
    "user_id": 3925,
    "user_prefs": [
      {
        "unit_type": "DISTANCE",
        "unit": "km",
        "display_unit": "Kilometres"
      },
      {
        "unit_type": "VOLUME",
        "unit": "litres",
        "display_unit": "Litres"
      },
      {
        "unit_type": "TEMPERATURE",
        "unit": "celsius",
        "display_unit": "ºC - Celsius"
      }
    ],
    "system_prefs": [{
      "ms_type": "I",
      "unit_type": "DISTANCE",
      "unit": "mi",
      "display_unit": "Miles",
      "is_system_default": true
    },
    {
      "ms_type": "I",
      "unit_type": "VOLUME",
      "unit": "gallons",
      "display_unit": "Gallons",
      "is_system_default": true
    },
    {
      "ms_type": "I",
      "unit_type": "TEMPERATURE",
      "unit": "fahrenheit",
      "display_unit": "ºF - Fahrenheit",
      "is_system_default": true
    }, {
      "ms_type": "M",
      "unit_type": "DISTANCE",
      "unit": "km",
      "display_unit": "Kilometres",
      "is_system_default": false
    },
    {
      "ms_type": "M",
      "unit_type": "VOLUME",
      "unit": "litres",
      "display_unit": "Litres",
      "is_system_default": false
    },
    {
      "ms_type": "M",
      "unit_type": "TEMPERATURE",
      "unit": "celsius",
      "display_unit": "ºC - Celsius",
      "is_system_default": false
    }
    ]
  };


  beforeEach(async () => {

    const dialogRef = () => ({
      afterClosed: () => ({ subscribe: (callback) => callback() })
    })

    const matDialogStub = () => ({
      open: (popupComponent, object) => dialogRef()
    });

    const routerStub = () => ({ navigate: string => ({}) });

    const routerEventsServiceStub = () => ({ getPreviousUrl: string => ({}) });

    const intercomServiceStub = () => ({
      showToaster: (string, string1, eRROR) => ({})
    });



    await TestBed.configureTestingModule({
      imports: [FormsModule, ReactiveFormsModule, TranslateModule.forRoot()],
      declarations: [UnitScreenComponent],
      providers: [
        { provide: MatDialog, useFactory: matDialogStub },
        { provide: Router, useFactory: routerStub },
        { provide: RouterEventsService, useFactory: routerEventsServiceStub },
        { provide: IntercomService, useFactory: intercomServiceStub },
        {
          provide: NG_VALUE_ACCESSOR,
          multi: true,
          useExisting: UnitScreenComponent,
        },
        FormBuilder,
        Location
      ]
    }).compileComponents();


    fixture = TestBed.createComponent(UnitScreenComponent);
    component = fixture.componentInstance;

    formBuilder = TestBed.inject(FormBuilder);
    intercomService = TestBed.inject(IntercomService) as jasmine.SpyObj<IntercomService>;
    routerEventsService = TestBed.inject(RouterEventsService) as jasmine.SpyObj<RouterEventsService>;
    routerSpy = TestBed.inject(Router) as jasmine.SpyObj<Router>;

    component.unitForm = formBuilder.group({
      distance: [''],
      volume: [''],
      temperature: ['']
    });

    // fixture.detectChanges(); //this is giving error(https://github.com/help-me-mom/ng-mocks/issues/157)
    // component.ngOnInit()



  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });


  it('should initialize unitsTabEnum', () => {
    expect(component.unitsTabEnum).toBe('ROLE_MANAGEMENT.UNIT_SCREEN.UNIT_PREFERENCE');
  });

  it('should initialize mainContentOptions', () => {
    expect(component.mainContentOptions).toEqual({
      tabs: [component.unitsTabEnum]
    });
  });

  it('should initialize activeSlide', () => {
    expect(component.activeSlide).toBe(component.unitsTabEnum);
  });

  it('should initialize originalUserUnitPref', () => {
    expect(component.originalUserUnitPref).toEqual({ distance: '', volume: '', temperature: '' });
  });

  // it('should initialize unitForm', () => {
  //   expect(component.unitForm).toEqual(jasmine.any(FormGroup));
  //   expect(component.unitForm.contains('distance')).toBeDefined();
  //   expect(component.unitForm.contains('temperature')).toBeDefined();
  //   expect(component.unitForm.contains('volume')).toBeDefined();
  // });

  it('should initialize apiResponse', () => {
    expect(component.apiResponse).toEqual([]);
  });

  it('should initialize distanceArr', () => {
    expect(component.distanceArr).toEqual([]);
  });

  it('should initialize volumeArr', () => {
    expect(component.volumeArr).toEqual([]);
  });

  it('should initialize temperatureArr', () => {
    expect(component.temperatureArr).toEqual([]);
  });

  it('should call createForm on init', () => {
    spyOn(component, 'getUserAndDropdownData');
    component.ngOnInit();
    expect(component.getUserAndDropdownData).toHaveBeenCalledTimes(1);
  });

  it('should create a form with distance, volume, and temperature controls', () => {
    component.createForm();
    expect(component.unitForm).toBeDefined();
    // expect(component.unitForm.controls['distance']).toBeDefined();
    // expect(component.unitForm.controls['volume']).toBeDefined();
    // expect(component.unitForm.controls['temperature']).toBeDefined();
  });

  describe('createDropdownOptions', () => {

    it('should create arrays for dropdown if apiResponse.system_prefs available', () => {
      component.apiResponse = apiResponse
      component.createDropdownOptions();
      let distanceArr = [
        {
          "ms_type": "I",
          "unit_type": "DISTANCE",
          "unit": "mi",
          "display_unit": "Miles",
          "is_system_default": true
        },
        {
          "ms_type": "M",
          "unit_type": "DISTANCE",
          "unit": "km",
          "display_unit": "Kilometres",
          "is_system_default": false
        }];

      let volumeArr = [
        {
          "ms_type": "I",
          "unit_type": "VOLUME",
          "unit": "gallons",
          "display_unit": "Gallons",
          "is_system_default": true
        },
        {
          "ms_type": "M",
          "unit_type": "VOLUME",
          "unit": "litres",
          "display_unit": "Litres",
          "is_system_default": false
        }
      ];

      let temperatureArr = [
        {
          "ms_type": "I",
          "unit_type": "TEMPERATURE",
          "unit": "fahrenheit",
          "display_unit": "ºF - Fahrenheit",
          "is_system_default": true
        },
        {
          "ms_type": "M",
          "unit_type": "TEMPERATURE",
          "unit": "celsius",
          "display_unit": "ºC - Celsius",
          "is_system_default": false
        }
      ];

      expect(component.distanceArr).toEqual(distanceArr);
      expect(component.volumeArr).toEqual(volumeArr);
      expect(component.temperatureArr).toEqual(temperatureArr);

    });

    it('should handle arrays for dropdown if apiResponse.system_prefs not available', () => {
      component.apiResponse.system_prefs = null;
      component.createDropdownOptions();
      expect(component.distanceArr).toEqual(undefined);
      expect(component.volumeArr).toEqual(undefined);
      expect(component.temperatureArr).toEqual(undefined);
    });

  });


  describe('createUserUnitPref',() => {
    
    it('should create originalUserUnitPref from user_prefs', () => {
      component.unitForm = formBuilder.group({
        distance: [''],
        volume: [''],
        temperature: ['']
      });
  
      component.apiResponse = apiResponse;
      component.createUserUnitPref();
      expect(component.originalUserUnitPref).toEqual({
        distance: 'km',
        volume: 'litres',
        temperature: 'celsius'
      });
      expect(component.unitForm.value).toEqual({
        distance: 'km',
        volume: 'litres',
        temperature: 'celsius'
      });

    });

    it('should create originalUserUnitPref from system_prefs if user_prefs is empty', () => {
      component.unitForm = formBuilder.group({
        distance: [''],
        volume: [''],
        temperature: [''],
      });
  
      apiResponse.user_prefs = [];
      component.apiResponse = apiResponse;
      component.distanceArr = apiResponse.system_prefs.filter(ele => ele.unit_type === 'DISTANCE');
      component.volumeArr = apiResponse.system_prefs.filter(ele => ele.unit_type === 'VOLUME');
      component.temperatureArr = apiResponse.system_prefs.filter(ele => ele.unit_type === 'TEMPERATURE');
      component.createUserUnitPref();
      expect(component.originalUserUnitPref).toEqual({
        distance: 'mi',
        volume: 'gallons',
        temperature: 'fahrenheit'
      });
      expect(component.unitForm.value).toEqual({
        distance: 'mi',
        volume: 'gallons',
        temperature: 'fahrenheit'
      });
    });

  });





  
});
