import { ComponentFixture, fakeAsync, flush, TestBed, tick } from '@angular/core/testing';

import { UnitScreenComponent } from './unit-screen.component';
import { FormBuilder, FormControl, FormGroup, FormsModule, NG_VALUE_ACCESSOR, ReactiveFormsModule } from '@angular/forms';
import { TranslateModule } from '@ngx-translate/core';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { IntercomService, RouterEventsService } from 'common-lib';
import { Location } from '@angular/common';
import { SettingConfirmationPopupComponent } from '../../components/setting-confirmation-popup/setting-confirmation-popup.component';
import { of } from 'rxjs';
import { RouterTestingModule } from '@angular/router/testing';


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
  let location: Location;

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
    const router = jasmine.createSpyObj('Router', ['navigate']);

    const routerEventsServiceStub = () => ({ getPreviousUrl: string => ({}) });

    const intercomServiceStub = () => ({
      showToaster: (string, string1, eRROR) => ({})
    });



    await TestBed.configureTestingModule({
      imports: [RouterTestingModule, FormsModule, ReactiveFormsModule, TranslateModule.forRoot(), MatDialogModule],
      declarations: [UnitScreenComponent],
      providers: [
        { provide: MatDialog, useClass: MockMatDialog },
        { provide: Router, useValue: router },
        { provide: RouterEventsService, useFactory: routerEventsServiceStub },
        { provide: IntercomService, useFactory: intercomServiceStub },
        {
          provide: NG_VALUE_ACCESSOR,
          multi: true,
          useExisting: UnitScreenComponent,
        },
        FormBuilder,
        { provide: Location, useClass: Location },
      ]
    }).compileComponents();


    fixture = TestBed.createComponent(UnitScreenComponent);
    component = fixture.componentInstance;

    mockDialog = TestBed.inject(MatDialog) as unknown as MockMatDialog;
    formBuilder = TestBed.inject(FormBuilder);
    intercomService = TestBed.inject(IntercomService) as jasmine.SpyObj<IntercomService>;
    routerEventsService = TestBed.inject(RouterEventsService) as jasmine.SpyObj<RouterEventsService>;
    routerSpy = TestBed.inject(Router) as jasmine.SpyObj<Router>;
    location = TestBed.inject(Location);

    component.unitForm = formBuilder.group({
      distance: [''],
      volume: [''],
      temperature: ['']
    });

    // fixture.detectChanges(); //this is giving error(https://github.com/help-me-mom/ng-mocks/issues/157)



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


  // this UT is failing randomly
  it('should create originalUserUnitPref from user_prefs', fakeAsync(() => {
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
  it('should create originalUserUnitPref from system_prefs if user_prefs is empty', fakeAsync(() => {
    component.unitForm = formBuilder.group({
      distance: [''],
      volume: [''],
      temperature: [''],
    });

    apiResponse.user_prefs = null;
    component.apiResponse = apiResponse;
    component.distanceArr = apiResponse.system_prefs.filter(ele => ele.unit_type === 'DISTANCE');
    component.volumeArr = apiResponse.system_prefs.filter(ele => ele.unit_type === 'VOLUME');
    component.temperatureArr = apiResponse.system_prefs.filter(ele => ele.unit_type === 'TEMPERATURE');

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

    component.originalUserUnitPref = originalUserUnitPref;

    const unitForm = new FormGroup({
      distance: new FormControl('km'),
      volume: new FormControl('litres'),
      temperature: new FormControl('celsius')
    });

    component.unitForm = unitForm;
    expect(component.checkValuesWithOriginals()).toBe(true);

    // modify one of the form control values
    unitForm.get('distance').setValue('mi');
    expect(component.checkValuesWithOriginals()).toBe(false);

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
      confirmationMsg: 'ROLE_MANAGEMENT.UNIT_SCREEN.CONFIRMATION_CONTINUE_MSG'
    };
    spyOn(component, 'updateUserSettings');
    spyOn(mockDialog, 'open').and.returnValue({ afterClosed: () => of({ data: 'success' }) });

    component.submitClick();

    expect(mockDialog.open).toHaveBeenCalledTimes(1);
    expect(mockDialog.open).toHaveBeenCalledWith(SettingConfirmationPopupComponent, jasmine.objectContaining({ data: mockDialogData }));
    expect(component.updateUserSettings).toHaveBeenCalled()
  });

  it('should open confirmation dialog on cancelClick', () => {
    const mockDialogData = {
      title: 'ROLE_MANAGEMENT.UNIT_SCREEN.CANCEL_TITLE',
      description: 'ROLE_MANAGEMENT.UNIT_SCREEN.CANCEL_DESCRIPTION',
      confirmationMsg: 'ROLE_MANAGEMENT.UNIT_SCREEN.CONFIRMATION_CONTINUE_MSG'
    }
    spyOn(component, 'manageRedirection');
    spyOn(mockDialog, 'open').and.returnValue({ afterClosed: () => of({ data: 'success' }) });

    component.cancelClick();

    expect(mockDialog.open).toHaveBeenCalledTimes(1);
    expect(mockDialog.open).toHaveBeenCalledWith(SettingConfirmationPopupComponent, jasmine.objectContaining({ data: mockDialogData }));
    expect(component.manageRedirection).toHaveBeenCalled()
  });


  it('should navigate to previous page on manageRedirection', () => {
    spyOn(routerEventsService, 'getPreviousUrl').and.returnValue('/screens/role-mgmt/user-settings');

    component.manageRedirection();

    expect(routerEventsService.getPreviousUrl).toHaveBeenCalled();
    expect(routerSpy.navigate).toHaveBeenCalled();

  });


  it('should navigate to previous page on manageRedirection', () => {
    spyOn(routerEventsService, 'getPreviousUrl').and.returnValue('/screens/role-mgmt/edit-role');
    spyOn(location, 'back');

    component.manageRedirection();

    expect(routerEventsService.getPreviousUrl).toHaveBeenCalled();
    expect(location.back).toHaveBeenCalled();

  });







});
