import { ComponentFixture, TestBed } from '@angular/core/testing';
import { IntercomService, TOASTER_TYPES } from 'common-lib';
import { AccountSettingsComponent } from './account-settings.component';
import { RouterTestingModule } from '@angular/router/testing';
import { UnitPreferencesResourceService, UserDetailsResponseDto, UserResourceService } from 'api-lib';
import { NgxSpinnerService } from 'ngx-spinner';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { of, throwError } from 'rxjs';
import { TranslateModule } from '@ngx-translate/core';
import { HttpEventType, HttpHeaders, HttpResponse } from '@angular/common/http';
import { UserUnitPreferencesRespDTO } from 'api-lib/model/userUnitPreferencesRespDTO';

class MockMatDialog {
  open() {
    return {
      afterClosed: () => of(true) 
    };
  }
}

let apiResponse = {
  "user_id": 3925,
  "userPrefs": [
    {
      "unitType": "DISTANCE",
      "unit": "km",
      "displayUnit": "Kilometres"
    }
  ],
  "systemUnitConfig": [{
    "ms_type": "I",
    "unitType": "DISTANCE",
    "unit": "mi",
    "displayUnit": "Miles",
    "isSystemDefault": true
  }
  ]
};

describe('AccountSettingsComponent', () => {
  let component: AccountSettingsComponent;
  let fixture: ComponentFixture<AccountSettingsComponent>;
  let unitPreferencesResourceService: UnitPreferencesResourceService;

  const intercomServiceStub = { 
    getPersist: () => ({ id: 1 }),
    showToaster: () => {}
  };
  
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AccountSettingsComponent ],
      imports: [RouterTestingModule,HttpClientTestingModule,MatDialogModule, TranslateModule.forRoot() ],
      providers: [
        UserResourceService,
        { provide: IntercomService, useValue: intercomServiceStub },
        UnitPreferencesResourceService,
        NgxSpinnerService,
        { provide: MatDialog, useClass: MockMatDialog },
      ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AccountSettingsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
    unitPreferencesResourceService = TestBed.inject(UnitPreferencesResourceService);
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should navigate to edit account', () => {
    const router = component['router']; 
    const navigateSpy = spyOn(router, 'navigate');
    component.navigateToEditAccount();
    expect(navigateSpy).toHaveBeenCalledWith(['/screens/identity-and-governance/user-settings']);
  });

  

  it('should handle error and show toaster', () => {
    const userId = 1;

    const intercomService = component['intercomService'];
    const ngxSpinnerService = component['ngxSpinnerService'];
    const spinnerHideSpy = spyOn(ngxSpinnerService, 'hide');

    const errorResponse = { error: { title: 'Error fetching unit preferences' } };
    const getAllSystemUnitPreferencesSpy = spyOn(unitPreferencesResourceService, 'getAllSystemUnitPreferencesUsingGET').and.returnValue(throwError(() => errorResponse));
    const showToasterSpy = spyOn(intercomService, 'showToaster');

    component.getUnitDetails();

    expect(getAllSystemUnitPreferencesSpy).toHaveBeenCalledWith(userId);
    expect(showToasterSpy).toHaveBeenCalledWith('COMMON.ERROR_TITLE', 'Error fetching unit preferences', TOASTER_TYPES.ERROR);
    expect(spinnerHideSpy).toHaveBeenCalledTimes(1);
  });

  describe('displaySelectedLanguage', () => {
    it('should return English for en', () => {
      const lang = 'en';
      const result = component.displaySelectedLanguage(lang);
      expect(result).toBe('English');
    });
  
    it('should return Spanish for es', () => {
      const lang = 'es';
      const result = component.displaySelectedLanguage(lang);
      expect(result).toBe('Spanish');
    });
  
    it('should return French for fr', () => {
      const lang = 'fr';
      const result = component.displaySelectedLanguage(lang);
      expect(result).toBe('French');
    });
  
    it('should return English for default language', () => {
      const lang = 'unknown';
      const result = component.displaySelectedLanguage(lang);
      expect(result).toBe('English');
    });
  });

  it('should get user details', () => {
    const userId = 1;
    const userData = { id: userId };
    const userDetailsResponse: UserDetailsResponseDto = { userId: userId, email: 'user@example.com' };
    const httpEvent = new HttpResponse<UserDetailsResponseDto>({ body: userDetailsResponse, status: 200, statusText: 'OK' });

    const intercomServiceSpy = spyOn(component['intercomService'], 'getPersist').and.returnValue(userData);
    const getUserDetailsByIdSpy = spyOn(component['userResourceService'], 'getUserDetailsByIdUsingGET').and.returnValue(of(httpEvent));
  
    component.getUserDetails();
  
    expect(intercomServiceSpy).toHaveBeenCalledTimes(1);
    expect(intercomServiceSpy).toHaveBeenCalledWith('userData');
    expect(getUserDetailsByIdSpy).toHaveBeenCalledTimes(1);
    expect(getUserDetailsByIdSpy).toHaveBeenCalledWith(userId);
    expect((component.userDetails as HttpResponse<UserDetailsResponseDto>).body).toEqual(userDetailsResponse);
  });

describe('unitDetails', ()=> {
  it('should get unit details and set user preferences', () => {
    const userId = 1;
  
    const intercomService = component['intercomService'];
    const unitPreferencesResourceService = component['unitPreferencesResourceService'];
    const ngxSpinnerService = component['ngxSpinnerService'];
  
    const intercomServiceSpy = spyOn(intercomService, 'getPersist').and.returnValue({ id: userId });
    const getAllSystemUnitPreferencesSpy = spyOn(unitPreferencesResourceService, 'getAllSystemUnitPreferencesUsingGET').and.returnValue(of(<any>apiResponse));
    const spinnerHideSpy = spyOn(ngxSpinnerService, 'hide');
  
    component.getUnitDetails();
  
    expect(intercomServiceSpy).toHaveBeenCalledTimes(1);
    expect(getAllSystemUnitPreferencesSpy).toHaveBeenCalledTimes(1);
    expect(getAllSystemUnitPreferencesSpy).toHaveBeenCalledWith(userId);
    expect(spinnerHideSpy).toHaveBeenCalledTimes(1);
  });

  it('should handle arrays for unitDetails if apiResponse.systemUnitConfig not available', () => {
    component.getUnitDetails();
    expect(component.userPrefDistance).toEqual(undefined);
    expect(component.userPrefVolume).toEqual(undefined);
    expect(component.userPrefTemp).toEqual(undefined);
  });
});

});
