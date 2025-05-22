import { ComponentFixture, fakeAsync, flush, TestBed, tick } from '@angular/core/testing';

import { UnitScreenComponent } from './unit-screen.component';
import { FormBuilder, FormControl, FormGroup, FormsModule, NG_VALUE_ACCESSOR, ReactiveFormsModule, Validators } from '@angular/forms';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { emailValidator, ErrorHandlingService, IntercomService, PopupComponent, RouterEventsService, TOASTER_TYPES } from 'common-lib';
import { of, throwError } from 'rxjs';
import { RouterTestingModule } from '@angular/router/testing';
import { AccountResourceService, UnitPreferencesResourceService, UserResourceService } from 'api-lib';
import { Component } from '@angular/core';

class MockMatDialog {
  open() {
    return { afterClosed: () => of({ data: 'success' }) };
  }
}

describe('UnitScreenComponent', () => {
  let component: UnitScreenComponent;
  let fixture: ComponentFixture<UnitScreenComponent>;
 
  let formBuilder: FormBuilder;
  let intercomService: jasmine.SpyObj<IntercomService>;
  let routerEventsService: jasmine.SpyObj<RouterEventsService>;
  let routerSpy: jasmine.SpyObj<Router>;
  let mockDialog: MockMatDialog;
  let translateService: jasmine.SpyObj<TranslateService>;

  let distanceArr = [
    {
      "ms_type": "I",
      "unitType": "DISTANCE",
      "unit": "mi",
      "displayUnit": "Miles",
      "isSystemDefault": true
    },
    {
      "ms_type": "M",
      "unitType": "DISTANCE",
      "unit": "km",
      "displayUnit": "Kilometres",
      "isSystemDefault": false
    }];

  let volumeArr = [
    {
      "ms_type": "I",
      "unitType": "VOLUME",
      "unit": "gallons",
      "displayUnit": "Gallons",
      "isSystemDefault": true
    },
    {
      "ms_type": "M",
      "unitType": "VOLUME",
      "unit": "litres",
      "displayUnit": "Litres",
      "isSystemDefault": false
    }
  ];

  let temperatureArr = [
    {
      "ms_type": "I",
      "unitType": "TEMPERATURE",
      "unit": "fahrenheit",
      "displayUnit": "ºF - Fahrenheit",
      "isSystemDefault": true
    },
    {
      "ms_type": "M",
      "unitType": "TEMPERATURE",
      "unit": "celsius",
      "displayUnit": "ºC - Celsius",
      "isSystemDefault": false
    }
  ];

  let apiResponse = {
    "user_id": 3925,
    "userPrefs": [
      {
        "unitType": "DISTANCE",
        "unit": "km",
        "displayUnit": "Kilometres"
      },
      {
        "unitType": "VOLUME",
        "unit": "litres",
        "displayUnit": "Litres"
      },
      {
        "unitType": "TEMPERATURE",
        "unit": "celsius",
        "displayUnit": "ºC - Celsius"
      }
    ],
    "systemUnitConfig": [{
      "ms_type": "I",
      "unitType": "DISTANCE",
      "unit": "mi",
      "displayUnit": "Miles",
      "isSystemDefault": true
    },
    {
      "ms_type": "I",
      "unitType": "VOLUME",
      "unit": "gallons",
      "displayUnit": "Gallons",
      "isSystemDefault": true
    },
    {
      "ms_type": "I",
      "unitType": "TEMPERATURE",
      "unit": "fahrenheit",
      "displayUnit": "ºF - Fahrenheit",
      "isSystemDefault": true
    }, {
      "ms_type": "M",
      "unitType": "DISTANCE",
      "unit": "km",
      "displayUnit": "Kilometres",
      "isSystemDefault": false
    },
    {
      "ms_type": "M",
      "unitType": "VOLUME",
      "unit": "litres",
      "displayUnit": "Litres",
      "isSystemDefault": false
    },
    {
      "ms_type": "M",
      "unitType": "TEMPERATURE",
      "unit": "celsius",
      "displayUnit": "ºC - Celsius",
      "isSystemDefault": false
    }
    ]
  };

  let getUserDetailsResponse = {
    "userId": 72,
    "email": "kowshik.s@kpit.com",
    "firstName": "Sergio",
    "lastName": "Massimo",
    "phoneNo": "9999999985",
    "dialCode": "",
    "countryCode": "",
    "userDetails": "test user details",
    "address": "KPIT pune",
    "preferredLang": "",
    "active": true
  };

  beforeEach(async () => {
    const router = jasmine.createSpyObj('Router', ['navigate']);
    router.navigate.and.returnValue(Promise.resolve(true));

    const routerEventsServiceStub = () => ({ getPreviousUrl: string => ({}) });

    const translateServiceStub = () => ({ use: string => ({}) });

    const intercomServiceStub = () => ({
      showToaster: (string, string1, eRROR) => ({}),
      getPersist: (string) => ({ id: 72 }),
      // setPersist: (string, resp) => ({}),
    });

    const unitPreferencesResourceServiceStub = () => ({
      getAllSystemUnitPreferencesUsingGET: (userId) => ({ subscribe: (callback) => callback(apiResponse) }),
      saveUserUnitPreferencesUsingPOST: () => ({ subscribe: (callback) => callback({}) }),
      deleteUserPreferencesUsingDELETE: (userId) => ({ subscribe: (callback) => callback({}) }),
    });

    const userResourceServiceStub = () => ({
      getUserDetailsByIdUsingGET: (userId) => ({ subscribe: (callback) => callback(getUserDetailsResponse) }),
    });

    const accountResourceServiceStub = () => ({
      updateAccountSettingsUsingPOST: () => ({ subscribe: (callback) => callback({}) }),
    });

    const errorHandlingServiceStub = () => ({});


    await TestBed.configureTestingModule({
      imports: [RouterTestingModule, FormsModule, ReactiveFormsModule, TranslateModule.forRoot(), MatDialogModule],
      declarations: [UnitScreenComponent],
      providers: [
        { provide: MatDialog, useClass: MockMatDialog },
        { provide: Router, useValue: router },
        { provide: RouterEventsService, useFactory: routerEventsServiceStub },
        { provide: TranslateService, useFactory: translateServiceStub },
        { provide: IntercomService, useFactory: intercomServiceStub },
        {
          provide: NG_VALUE_ACCESSOR,
          multi: true,
          useExisting: UnitScreenComponent,
        },
        { provide: UnitPreferencesResourceService, useFactory: unitPreferencesResourceServiceStub },

        { provide: UserResourceService, useFactory: userResourceServiceStub },
        { provide: AccountResourceService, useFactory: accountResourceServiceStub },

        { provide: ErrorHandlingService, useFactory: errorHandlingServiceStub },
        FormBuilder,
        TranslateService
      ]
    }).compileComponents();


    fixture = TestBed.createComponent(UnitScreenComponent);
    component = fixture.componentInstance;

    mockDialog = TestBed.inject(MatDialog) as unknown as MockMatDialog;
    formBuilder = TestBed.inject(FormBuilder);
    intercomService = TestBed.inject(IntercomService) as jasmine.SpyObj<IntercomService>;
    routerEventsService = TestBed.inject(RouterEventsService) as jasmine.SpyObj<RouterEventsService>;
    translateService = TestBed.inject(TranslateService) as jasmine.SpyObj<TranslateService>;
    routerSpy = TestBed.inject(Router) as jasmine.SpyObj<Router>;

    component.unitForm = formBuilder.group({
      distance: [''],
      volume: [''],
      temperature: ['']
    });

    component.languageForm = formBuilder.group({
      language: []
    });

    component.userProfileForm = formBuilder.group({
      emailId: [''],
      phone: [''],
      address: ['', Validators.maxLength(100)],
    });


    // fixture.detectChanges(); //this is giving error(https://github.com/help-me-mom/ng-mocks/issues/157)



  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });


  it('should initialize unitsTabEnum', () => {
    expect(component.unitsTabEnum).toBe('ROLE_MANAGEMENT.UNIT_SCREEN.ACCOUNT_SETTINGS_TAB');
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
    spyOn(component, 'getUserDetails');
    component.ngOnInit();
    expect(component.getUserDetails).toHaveBeenCalledTimes(1);
    expect(component.getUserAndDropdownData).toHaveBeenCalledTimes(1);
  });

  it('should create a form with distance, volume, and temperature controls', () => {
    component.createForm();
    expect(component.unitForm).toBeDefined();
  });

  describe('createDropdownOptions', () => {

    it('should create arrays for dropdown if apiResponse.systemUnitConfig available', () => {
      component.apiResponse = apiResponse
      component.createDropdownOptions();
      let distanceArr = [
        {
          "ms_type": "I",
          "unitType": "DISTANCE",
          "unit": "mi",
          "displayUnit": "Miles",
          "isSystemDefault": true
        },
        {
          "ms_type": "M",
          "unitType": "DISTANCE",
          "unit": "km",
          "displayUnit": "Kilometres",
          "isSystemDefault": false
        }];

      let volumeArr = [
        {
          "ms_type": "I",
          "unitType": "VOLUME",
          "unit": "gallons",
          "displayUnit": "Gallons",
          "isSystemDefault": true
        },
        {
          "ms_type": "M",
          "unitType": "VOLUME",
          "unit": "litres",
          "displayUnit": "Litres",
          "isSystemDefault": false
        }
      ];

      let temperatureArr = [
        {
          "ms_type": "I",
          "unitType": "TEMPERATURE",
          "unit": "fahrenheit",
          "displayUnit": "ºF - Fahrenheit",
          "isSystemDefault": true
        },
        {
          "ms_type": "M",
          "unitType": "TEMPERATURE",
          "unit": "celsius",
          "displayUnit": "ºC - Celsius",
          "isSystemDefault": false
        }
      ];

      expect(component.distanceArr).toEqual(distanceArr);
      expect(component.volumeArr).toEqual(volumeArr);
      expect(component.temperatureArr).toEqual(temperatureArr);

    });

    it('should handle arrays for dropdown if apiResponse.systemUnitConfig not available', () => {
      component.apiResponse.systemUnitConfig = null;
      component.createDropdownOptions();
      expect(component.distanceArr).toEqual(undefined);
      expect(component.volumeArr).toEqual(undefined);
      expect(component.temperatureArr).toEqual(undefined);
    });

  });


  // this UT is failing randomly
  it('should create originalUserUnitPref from userPrefs', fakeAsync(() => {
    component.unitForm = formBuilder.group({
      distance: [''],
      volume: [''],
      temperature: ['']
    });

    component.apiResponse = apiResponse;
    component.createUserUnitPref();

    tick(100);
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
    flush();

  }));

  // this UT is failing randomly
  it('should create originalUserUnitPref from systemUnitConfig if userPrefs is empty', fakeAsync(() => {
    component.unitForm = formBuilder.group({
      distance: [''],
      volume: [''],
      temperature: [''],
    });

    apiResponse.userPrefs = null;
    component.apiResponse = apiResponse;
    component.distanceArr = apiResponse.systemUnitConfig.filter(ele => ele.unitType === 'DISTANCE');
    component.volumeArr = apiResponse.systemUnitConfig.filter(ele => ele.unitType === 'VOLUME');
    component.temperatureArr = apiResponse.systemUnitConfig.filter(ele => ele.unitType === 'TEMPERATURE');

    component.createUserUnitPref();

    tick(100);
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
    flush();
  }));


  // this UT is failing randomly
  it('should create originalUserUnitPref from userPrefs', fakeAsync(() => {
    component.unitForm = formBuilder.group({
      distance: [''],
      volume: [''],
      temperature: ['']
    });

    apiResponse.userPrefs = [
      {
        "unitType": "NOT_REQUIRED_OBJ",
        "unit": "lNOT_REQUIRED_OBJitres",
        "displayUnit": "NOT_REQUIRED_OBJ"
      }
    ],
      component.apiResponse = apiResponse;
    component.distanceArr = apiResponse.systemUnitConfig.filter(ele => ele.unitType === 'DISTANCE');
    component.volumeArr = apiResponse.systemUnitConfig.filter(ele => ele.unitType === 'VOLUME');
    component.temperatureArr = apiResponse.systemUnitConfig.filter(ele => ele.unitType === 'TEMPERATURE');

    component.createUserUnitPref();

    tick(100);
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
    flush();

  }));


  it('should check values with originals', () => {
    const originalUserUnitPref = {
      distance: 'km',
      volume: 'litres',
      temperature: 'celsius'
    };
    const userProfileRes = {
      email: 'abc',
      phoneNo: '111',
      address: 'pune',
      preferredLang: 'en',
      dialCode: '+91',
      countryCode: 'IN'
    }
    const selectedCountry = {
      dialCode: '+91',
      countryCode: 'IN'
    }

    component.originalUserUnitPref = originalUserUnitPref;
    component.userProfileRes = userProfileRes;
    component.selectedCountry = selectedCountry;

    const unitForm = new FormGroup({
      distance: new FormControl('km'),
      volume: new FormControl('litres'),
      temperature: new FormControl('celsius')
    });

    const languageObj = {
      code: "en",
      name: "English",
      flagUrl: "assets/img/English.png"
    }

    const languageForm = new FormGroup({
      language: new FormControl(languageObj),
    });

    const userProfileForm = new FormGroup({
      emailId: new FormControl('abc'),
      phone: new FormControl('111'),
      address: new FormControl('pune')
    });

    component.unitForm = unitForm;
    component.languageForm = languageForm;
    component.userProfileForm = userProfileForm;

    expect(component.checkValuesWithOriginals()).toBe(true);

    // modify one of the form control values
    unitForm.get('distance').setValue('mi');
    expect(component.checkValuesWithOriginals()).toBe(false);

  });

  it('should check values with system defaults', () => {
    const systemDefaults = {
      distance: 'km',
      volume: 'litres',
      temperature: 'celsius'
    };

    component.systemDefaults = systemDefaults;

    const unitForm = new FormGroup({
      distance: new FormControl('km'),
      volume: new FormControl('litres'),
      temperature: new FormControl('celsius')
    });

    component.unitForm = unitForm;
    expect(component.checkValuesWithSystemDefaults()).toBe(true);

    // modify one of the form control values
    unitForm.get('distance').setValue('mi');
    expect(component.checkValuesWithSystemDefaults()).toBe(false);

  });

  it('should reset the form to the original user unit preferences', () => {
    component.originalUserUnitPref = {
      distance: 'km',
      volume: 'litres',
      temperature: 'celsius'
    };
    spyOn(component.unitForm, 'setValue');

    component.resetClick();

    expect(component.unitForm.setValue).toHaveBeenCalledWith({
      distance: 'km',
      volume: 'litres',
      temperature: 'celsius'
    });
  });


  it('should open confirmation dialog on submitClick', () => {
    const mockDialogData = {
      title: 'ROLE_MANAGEMENT.UNIT_SCREEN.CONFIRMATION_TITLE_MSG',
      description: 'ROLE_MANAGEMENT.UNIT_SCREEN.CONFIRMATION_DESCRIPTION_MSG',
      confirmationMsg: 'ROLE_MANAGEMENT.UNIT_SCREEN.CONFIRMATION_CONTINUE_MSG',
      confirmButtonText: 'COMMON.CONFIRM',
      type: TOASTER_TYPES.CONFIRMATION
    };
    spyOn(component, 'updateUserSettings');
    spyOn(mockDialog, 'open').and.returnValue({ afterClosed: () => of({ data: 'success' }) });

    component.submitClick();

    expect(mockDialog.open).toHaveBeenCalledTimes(1);
    expect(mockDialog.open).toHaveBeenCalledWith(PopupComponent, jasmine.objectContaining({ data: mockDialogData }));
    expect(component.updateUserSettings).toHaveBeenCalled()
  });

  it('should open error dialog on submitClick if form is not valid', () => {

    const unitForm = new FormGroup({
      distance: new FormControl('', Validators.required),
      volume: new FormControl('litres'),
      temperature: new FormControl('celsius')
    });
    const intercomService1: IntercomService = fixture.debugElement.injector.get(IntercomService);


    component.unitForm = unitForm;
    spyOn(component.unitForm, 'markAllAsTouched');
    spyOn(intercomService1, 'showToaster').and.callThrough();

    component.submitClick();

    expect(component.unitForm.markAllAsTouched).toHaveBeenCalled();
    expect(intercomService1.showToaster).toHaveBeenCalled();


    // ---------------------------------- if condition block ---------------------------------- 
    const userProfileForm = new FormGroup({
      emailId: new FormControl('test@gmail.com', Validators.required),
      phone: new FormControl('9999999999'),
      address: new FormControl(' pune',Validators.pattern(new RegExp(/^\S(.*\S)?$/)))
    });
    component.userProfileForm = userProfileForm;

    component.submitClick();

    expect(component.unitForm.markAllAsTouched).toHaveBeenCalled();
    expect(intercomService1.showToaster).toHaveBeenCalled();


  });

  it('should open confirmation dialog on cancelClick', () => {
    const mockDialogData = {
      title: 'ROLE_MANAGEMENT.UNIT_SCREEN.CANCEL_TITLE',
      description: 'ROLE_MANAGEMENT.UNIT_SCREEN.CANCEL_DESCRIPTION',
      confirmationMsg: 'ROLE_MANAGEMENT.UNIT_SCREEN.CONFIRMATION_CONTINUE_MSG',
      confirmButtonText: 'COMMON.CONFIRM',
      type: TOASTER_TYPES.CONFIRMATION
    }
    spyOn(component, 'checkValuesWithOriginals').and.returnValue(false);
    spyOn(mockDialog, 'open').and.returnValue({ afterClosed: () => of({ data: 'success' }) });

    component.cancelClick();

    expect(mockDialog.open).toHaveBeenCalledTimes(1);
    expect(mockDialog.open).toHaveBeenCalledWith(PopupComponent, jasmine.objectContaining({ data: mockDialogData }));
  });



  it('should not open confirmation dialog on cancelClick and redirect direct if there are no changes', () => {
    spyOn(component, 'checkValuesWithOriginals').and.returnValue(true);

    component.cancelClick();

  });


  it('should open confirmation dialog on restoreClick', fakeAsync(() => {
    const mockDialogData = {
      title: 'ROLE_MANAGEMENT.UNIT_SCREEN.RESTORE_POPUP_TITLE',
      description: 'ROLE_MANAGEMENT.UNIT_SCREEN.RESTORE_POPUP_DESCRIPTION',
      confirmationMsg: 'ROLE_MANAGEMENT.UNIT_SCREEN.CONFIRMATION_CONTINUE_MSG',
      confirmButtonText: 'COMMON.CONFIRM',
      type: TOASTER_TYPES.CONFIRMATION
    }
    component.distanceArr = distanceArr;
    component.volumeArr = volumeArr;
    component.temperatureArr = temperatureArr;

    const dialogRef = {
      close:jasmine.createSpy('close'), 
      afterClosed: () => of({ data: 'success' }) 
    };

    spyOn(mockDialog, 'open').and.returnValue(dialogRef);
    spyOn(component.unitForm, 'setValue');

    component.restoreClick();

    expect(mockDialog.open).toHaveBeenCalledTimes(2);
    expect(mockDialog.open).toHaveBeenCalledWith(PopupComponent, jasmine.objectContaining({ data: mockDialogData }));
    expect(component.unitForm.setValue).toHaveBeenCalled();
    tick(5000);
    expect(dialogRef.close).toHaveBeenCalled();
    flush();
  }));



  it('should call getAllSystemUnitPreferencesUsingGET with user id', () => {
    component.distanceArr = distanceArr;
    component.volumeArr = volumeArr;
    component.temperatureArr = temperatureArr;

    const intercomService1: IntercomService = fixture.debugElement.injector.get(IntercomService);
    spyOn(intercomService1, 'getPersist').and.returnValue(72);
    const unitPreferencesResourceServiceStub: UnitPreferencesResourceService = fixture.debugElement.injector.get(
      UnitPreferencesResourceService
    );
    spyOn(unitPreferencesResourceServiceStub, 'getAllSystemUnitPreferencesUsingGET').and.callThrough();
    spyOn(component, 'createDropdownOptions');
    spyOn(component, 'createUserUnitPref');
    spyOn(component, 'createSystemDefaults');



    component.getUserAndDropdownData(true);

    expect(intercomService1.getPersist).toHaveBeenCalled();
    expect(unitPreferencesResourceServiceStub.getAllSystemUnitPreferencesUsingGET).toHaveBeenCalled();
    expect(component.createDropdownOptions).toHaveBeenCalled();
    expect(component.createUserUnitPref).toHaveBeenCalled();
    expect(component.createSystemDefaults).toHaveBeenCalled();
  });


  it('should call getAllSystemUnitPreferencesUsingGET with user id and show error popup on error', () => {
    const intercomService1: IntercomService = fixture.debugElement.injector.get(IntercomService);
    spyOn(intercomService1, 'getPersist').and.returnValue(72);
    spyOn(intercomService1, 'showToaster').and.callThrough();
    const unitPreferencesResourceServiceStub: UnitPreferencesResourceService = fixture.debugElement.injector.get(
      UnitPreferencesResourceService
    );

    const errorObject = {
      error: {
        title: 'Error message',
        message: 'Something went wrong'
      },
      status: 500
    };
    spyOn(unitPreferencesResourceServiceStub, 'getAllSystemUnitPreferencesUsingGET').and.returnValue(throwError(() => errorObject));


    component.getUserAndDropdownData(true);

    expect(intercomService1.getPersist).toHaveBeenCalled();
    expect(unitPreferencesResourceServiceStub.getAllSystemUnitPreferencesUsingGET).toHaveBeenCalled();
    expect(intercomService1.showToaster).toHaveBeenCalledWith('COMMON.ERROR_TITLE', errorObject.error.title, TOASTER_TYPES.ERROR);

  });



  it('should call updateUserSettings and should update data', fakeAsync(() => {
    const unitForm = new FormGroup({
      distance: new FormControl('km'),
      volume: new FormControl('litres'),
      temperature: new FormControl('celsius')
    });
    const languageObj = {
      code: "en",
      name: "English",
      flagUrl: "assets/img/English.png"
    }
    const languageForm = new FormGroup({
      language: new FormControl(languageObj),
    });
    const userProfileForm = new FormGroup({
      emailId: new FormControl('abc'),
      phone: new FormControl('111'),
      address: new FormControl('pune')
    });
    const selectedCountry = {
      dialCode: '+91',
      countryCode: 'IN'
    }
    const userProfileRes = {
      preferredLang: 'en'
    }

    component.userProfileRes = userProfileRes;
    component.selectedCountry = selectedCountry;
    component.unitForm = unitForm;
    component.languageForm = languageForm;
    component.userProfileForm = userProfileForm;
    component.apiResponse = apiResponse;

    const intercomService1: IntercomService = fixture.debugElement.injector.get(IntercomService);
    spyOn(intercomService1, 'getPersist').and.returnValue(72);


    const accountResourceServiceStub: AccountResourceService = fixture.debugElement.injector.get(
      AccountResourceService
    );
    spyOn(accountResourceServiceStub, 'updateAccountSettingsUsingPOST').and.callThrough();

    const mockDialogData = {
      title: 'ROLE_MANAGEMENT.UNIT_SCREEN.UNIT_SAVE_SUCCESS_TITLE',
      description: 'ROLE_MANAGEMENT.UNIT_SCREEN.UNIT_SAVE_SUCCESS_DESCRIPTION',
      type: TOASTER_TYPES.SUCCESS
    };

    const dialogRef = {
      close:jasmine.createSpy('close'), 
      afterClosed: () => of({ data: 'success' }) 
    };

    spyOn(mockDialog, 'open').and.returnValue(dialogRef);
    spyOn(component, 'getUserDetails');
    spyOn(component, 'getUserAndDropdownData');


    component.updateUserSettings();

    expect(intercomService1.getPersist).toHaveBeenCalled();
    expect(accountResourceServiceStub.updateAccountSettingsUsingPOST).toHaveBeenCalled();
    expect(component.getUserDetails).toHaveBeenCalled();
    expect(component.getUserAndDropdownData).toHaveBeenCalled();
    expect(mockDialog.open).toHaveBeenCalledWith(PopupComponent, jasmine.objectContaining({ data: mockDialogData }));
    tick(5000);
    expect(dialogRef.close).toHaveBeenCalled();
    flush();
  }));


  //this is fail UT (Do not touch this UT).
  it('should call updateUserSettings and should update data - case 2 (language change)', () => {
    const unitForm = new FormGroup({
      distance: new FormControl('km'),
      volume: new FormControl('litres'),
      temperature: new FormControl('celsius')
    });
    const languageObj = {
      code: "en",
      name: "English",
      flagUrl: "assets/img/English.png"
    }
    const languageForm = new FormGroup({
      language: new FormControl(languageObj),
    });
    const userProfileForm = new FormGroup({
      emailId: new FormControl('abc'),
      phone: new FormControl('111'),
      address: new FormControl('pune')
    });
    const selectedCountry = {
      dialCode: '+91',
      countryCode: 'IN'
    }
    const userProfileRes = {
      preferredLang: 'fr'
    }

    component.userProfileRes = userProfileRes;
    component.selectedCountry = selectedCountry;
    component.unitForm = unitForm;
    component.languageForm = languageForm;
    component.userProfileForm = userProfileForm;
    component.apiResponse = apiResponse;

    const intercomService1: IntercomService = fixture.debugElement.injector.get(IntercomService);
    spyOn(intercomService1, 'getPersist').and.returnValue(72);

    const accountResourceServiceStub: AccountResourceService = fixture.debugElement.injector.get(
      AccountResourceService
    );
    spyOn(accountResourceServiceStub, 'updateAccountSettingsUsingPOST').and.callThrough();
    const mockDialogData = {
      title: 'ROLE_MANAGEMENT.UNIT_SCREEN.UNIT_SAVE_SUCCESS_TITLE',
      description: 'ROLE_MANAGEMENT.UNIT_SCREEN.UNIT_SAVE_SUCCESS_DESCRIPTION',
      type: TOASTER_TYPES.SUCCESS
    };
    spyOn(mockDialog, 'open').and.returnValue({ afterClosed: () => of({ data: 'success' }) });
    spyOn(component, 'getUserDetails');
    spyOn(component, 'getUserAndDropdownData');
    spyOn(translateService, 'use');


    component.updateUserSettings();

    expect(intercomService1.getPersist).toHaveBeenCalled();
    expect(accountResourceServiceStub.updateAccountSettingsUsingPOST).toHaveBeenCalled();
    expect(component.getUserDetails).toHaveBeenCalled();
    expect(component.getUserAndDropdownData).toHaveBeenCalled();
    expect(mockDialog.open).toHaveBeenCalledWith(PopupComponent, jasmine.objectContaining({ data: mockDialogData }));
  });



  it('should call updateUserSettings and on error show popup', () => {
    const unitForm = new FormGroup({
      distance: new FormControl('km'),
      volume: new FormControl('litres'),
      temperature: new FormControl('celsius')
    });
    const languageObj = {
      code: "en",
      name: "English",
      flagUrl: "assets/img/English.png"
    }
    const languageForm = new FormGroup({
      language: new FormControl(languageObj),
    });
    const userProfileForm = new FormGroup({
      emailId: new FormControl('abc'),
      phone: new FormControl('111'),
      address: new FormControl('pune')
    });
    const selectedCountry = {
      dialCode: '+91',
      countryCode: 'IN'
    }
    const userProfileRes = {
      preferredLang: 'fr'
    }

    component.userProfileRes = userProfileRes;
    component.selectedCountry = selectedCountry;
    component.unitForm = unitForm;
    component.languageForm = languageForm;
    component.userProfileForm = userProfileForm;
    component.apiResponse = apiResponse;

    const intercomService1: IntercomService = fixture.debugElement.injector.get(IntercomService);
    spyOn(intercomService1, 'showToaster').and.callThrough();
    spyOn(intercomService1, 'getPersist').and.returnValue(72);


    const accountResourceServiceStub: AccountResourceService = fixture.debugElement.injector.get(
      AccountResourceService
    );
    const errorObject = {
      error: {
        title: 'Error message',
        message: 'Something went wrong'
      },
      status: 500
    };
    spyOn(accountResourceServiceStub, 'updateAccountSettingsUsingPOST').and.returnValue(throwError(() => errorObject));

    component.updateUserSettings();

    expect(intercomService1.getPersist).toHaveBeenCalled();
    expect(accountResourceServiceStub.updateAccountSettingsUsingPOST).toHaveBeenCalled();
    expect(intercomService1.showToaster).toHaveBeenCalledWith('COMMON.ERROR_TITLE', errorObject.error.title, TOASTER_TYPES.ERROR);
  });



  it('should call deleteUserPrefsForRestore and should delete data', () => {

    const intercomService1: IntercomService = fixture.debugElement.injector.get(IntercomService);
    spyOn(intercomService1, 'getPersist').and.returnValue(72);
    spyOn(component, 'getUserAndDropdownData');


    const unitPreferencesResourceServiceStub: UnitPreferencesResourceService = fixture.debugElement.injector.get(
      UnitPreferencesResourceService
    );
    spyOn(unitPreferencesResourceServiceStub, 'deleteUserPreferencesUsingDELETE').and.callThrough();

    component.deleteUserPrefsForRestore();

    expect(intercomService1.getPersist).toHaveBeenCalled();
    expect(unitPreferencesResourceServiceStub.deleteUserPreferencesUsingDELETE).toHaveBeenCalled();
    expect(component.getUserAndDropdownData).toHaveBeenCalledWith(true);
  });


  it('should call deleteUserPrefsForRestore and on error show popup', () => {
    const intercomService1: IntercomService = fixture.debugElement.injector.get(IntercomService);
    spyOn(intercomService1, 'showToaster').and.callThrough();
    spyOn(intercomService1, 'getPersist').and.returnValue(72);


    const unitPreferencesResourceServiceStub: UnitPreferencesResourceService = fixture.debugElement.injector.get(
      UnitPreferencesResourceService
    );
    const errorObject = {
      error: {
        title: 'Error message',
        message: 'Something went wrong'
      },
      status: 500
    };
    spyOn(unitPreferencesResourceServiceStub, 'deleteUserPreferencesUsingDELETE').and.returnValue(throwError(() => errorObject));

    component.deleteUserPrefsForRestore();

    expect(intercomService1.getPersist).toHaveBeenCalled();
    expect(unitPreferencesResourceServiceStub.deleteUserPreferencesUsingDELETE).toHaveBeenCalled();
    expect(intercomService1.showToaster).toHaveBeenCalledWith('COMMON.ERROR_TITLE', errorObject.error.title, TOASTER_TYPES.ERROR);
  });


  it('managePageLeaveForAccount function call and handle page leave', () => {
    component.isCancelConfirmClicked = true;
    expect(component.managePageLeaveForAccount()).toBe(true);
    component.isCancelConfirmClicked = false;
    spyOn(component, 'checkValuesWithOriginals').and.returnValue(true);
    expect(component.managePageLeaveForAccount()).toBe(true);
  });


  it('changeCountryCode function call and should handle change in Country Code', () => {


    const mockCountryEvent = {
      name: "United Kingdom",
      dialCode: "+44",
      countryCode: "GB",
      minMobileNumber: 10,
      maxMobileNumber: 11
    }
    component.changeCountryCode({ mockCountryEvent })
  });

  it('getUserDetails() function call  ', () => {
    const intercomService1: IntercomService = fixture.debugElement.injector.get(IntercomService);
    spyOn(intercomService1, 'getPersist').and.returnValue(72);

    const userResourceServiceStub: UserResourceService = fixture.debugElement.injector.get(
      UserResourceService
    );
    spyOn(userResourceServiceStub, 'getUserDetailsByIdUsingGET').and.callThrough();

    component.getUserDetails();

    expect(userResourceServiceStub.getUserDetailsByIdUsingGET).toHaveBeenCalled()
  });

  it('createSystemDefaults() should call function', () => {
    component.distanceArr = distanceArr;
    component.volumeArr = volumeArr;
    component.temperatureArr = temperatureArr;
    component.createSystemDefaults();
  });


});
