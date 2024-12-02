import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { emailValidator, ErrorHandlingService, IntercomService, LANGUAGE_CODE, PopupComponent, TOASTER_TYPES } from 'common-lib';
import { AccountResourceService, UnitPreferencesResourceService, UserResourceService } from 'api-lib';
import { NgxSpinnerService } from 'ngx-spinner';
import { TranslateService } from '@ngx-translate/core';

@Component({
  selector: 'lib-unit-screen',
  templateUrl: './unit-screen.component.html',
  styleUrls: ['./unit-screen.component.scss']
})
export class UnitScreenComponent implements OnInit {

  languages = LANGUAGE_CODE;
  isCancelConfirmClicked = false;

  unitsTabEnum = 'ROLE_MANAGEMENT.UNIT_SCREEN.ACCOUNT_SETTINGS_TAB';
  mainContentOptions = {
    tabs: [this.unitsTabEnum]
  };
  activeSlide = this.unitsTabEnum;
  originalUserUnitPref = {
    distance: '',
    volume: '',
    temperature: ''
  };
  systemDefaults = {
    distance: '',
    volume: '',
    temperature: ''
  };
  unitForm: FormGroup;
  languageForm: FormGroup;
  userProfileForm: FormGroup;
  userProfileRes;

  apiResponse: any = [];
  distanceArr = [];
  volumeArr = [];
  temperatureArr = [];
  savedUserMobileCode;
  selectedCountry;

  constructor(
    private formBuilder: FormBuilder,
    public router: Router,
    private dialog: MatDialog,
    private intercomService: IntercomService,
    private unitPreferencesResourceService: UnitPreferencesResourceService,
    public errorHandlingService: ErrorHandlingService,
    private ngxSpinnerService: NgxSpinnerService,
    private userResourceService: UserResourceService,
    private accountResourceService: AccountResourceService,
    private translateService: TranslateService

  ) {
    this.createForm();
    ngxSpinnerService.show();
  }


  ngOnInit(): void {
    this.getUserDetails();
    this.getUserAndDropdownData();
  }

  //create form according to screen 
  createForm() {
    this.unitForm = this.formBuilder.group({
      distance: ['', Validators.required],
      volume: ['', Validators.required],
      temperature: ['', Validators.required]
    });

    this.languageForm = this.formBuilder.group({
      language: []
    });

    this.userProfileForm = this.formBuilder.group({
      emailId: [{ value: '', disabled: true }, [Validators.email, Validators.required, emailValidator, Validators.maxLength(50), Validators.minLength(3)]],
      phone: [''],
      address: ['', [Validators.maxLength(100), Validators.pattern(new RegExp(/^\S(.*\S)?$/))]],
    });
  }

  getUserDetails() {
    let userData = this.intercomService.getPersist('userData');
    this.userResourceService.getUserDetailsByIdUsingGET(userData.id).subscribe((res: any) => {
      this.userProfileRes = res;
      this.userProfileRes.preferredLang = res.preferredLang || 'en';
      let userProfileObj = {
        emailId: this.userProfileRes.email,
        phone: this.userProfileRes.phoneNo,
        address: this.userProfileRes.address,
      };

      this.savedUserMobileCode = {
        dialCode: this.userProfileRes.dialCode || '+1',
        countryCode: this.userProfileRes.countryCode || 'US'
      }

      this.userProfileForm.setValue(userProfileObj);
      let userLanguagePref = this.languages.find(ele => ele.code === this.userProfileRes.preferredLang);
      let obj = {
        language: userLanguagePref
      };
      this.languageForm.setValue(obj);
    });
  }

  //get values for all dropdown
  getUserAndDropdownData(isFunctionCalledFromDelete: boolean = false) {
    let userId = this.intercomService.getPersist('userData').id;
    this.unitPreferencesResourceService.getAllSystemUnitPreferencesUsingGET(userId).subscribe(res => {
      this.apiResponse = res;
      this.createDropdownOptions();
      this.createUserUnitPref();
      this.createSystemDefaults()
      this.ngxSpinnerService.hide();
      if (isFunctionCalledFromDelete) {
        this.intercomService.showToaster('ROLE_MANAGEMENT.UNIT_SCREEN.RESTORE_POPUP_TITLE', 'ROLE_MANAGEMENT.UNIT_SCREEN.CHANGE_UPDATED', TOASTER_TYPES.SUCCESS);
      }
    }, (error) => {
      this.intercomService.showToaster('COMMON.ERROR_TITLE', error.error.title, TOASTER_TYPES.ERROR);
    });
  }

  //manipulate response object as required for dropdown array.
  createDropdownOptions() {
    this.distanceArr = this.apiResponse.systemUnitConfig?.filter(ele => ele.unitType === 'DISTANCE');
    this.volumeArr = this.apiResponse.systemUnitConfig?.filter(ele => ele.unitType === 'VOLUME');
    this.temperatureArr = this.apiResponse.systemUnitConfig?.filter(ele => ele.unitType === 'TEMPERATURE');
  }

  //manipulate response object as required for bind values to screen and bind data.
  createUserUnitPref() {

    //if there data for user -> manipulate userPrefs.
    if (this.apiResponse.userPrefs?.length) {
      this.originalUserUnitPref = {
        distance: this.apiResponse.userPrefs?.find(ele => ele.unitType === "DISTANCE")?.unit || this.distanceArr?.find(ele => ele.isSystemDefault === true).unit,
        volume: this.apiResponse.userPrefs?.find(ele => ele.unitType === "VOLUME")?.unit || this.volumeArr?.find(ele => ele.isSystemDefault === true).unit,
        temperature: this.apiResponse.userPrefs?.find(ele => ele.unitType === "TEMPERATURE")?.unit || this.temperatureArr?.find(ele => ele.isSystemDefault === true).unit,
      };
      this.unitForm.setValue(this.originalUserUnitPref);

    } else {
      //if there is no data for user -> manipulate systemUnitConfig i.e systemUnitConfig saved in local arrays.
      this.originalUserUnitPref = {
        distance: this.distanceArr?.find(ele => ele.isSystemDefault === true).unit,
        volume: this.volumeArr?.find(ele => ele.isSystemDefault === true).unit,
        temperature: this.temperatureArr?.find(ele => ele.isSystemDefault === true).unit,
      };
      this.unitForm.setValue(this.originalUserUnitPref);
    }
  }

  //this method checks form values with user preferences from APIs value.
  checkValuesWithOriginals() {

    let originalDataObj = {
      distance: this.originalUserUnitPref['distance'],
      volume: this.originalUserUnitPref['volume'],
      temperature: this.originalUserUnitPref['temperature'],
      emailId: this.userProfileRes?.email,
      phone: this.userProfileRes?.phoneNo,
      address: this.userProfileRes?.address,
      language: this.userProfileRes?.preferredLang,
      dialCode: this.userProfileRes?.dialCode || '+1',
      countryCode: this.userProfileRes?.countryCode || 'US'

    }

    let currentFormValues = {
      distance: this.unitForm.controls['distance']?.value,
      volume: this.unitForm.controls['volume']?.value,
      temperature: this.unitForm.controls['temperature']?.value,
      emailId: this.userProfileForm.controls['emailId']?.value,
      phone: this.userProfileForm.controls['phone']?.value,
      address: this.userProfileForm.controls['address']?.value,
      language: this.languageForm.controls['language']?.value?.code,
      dialCode: this.selectedCountry?.dialCode,
      countryCode: this.selectedCountry?.countryCode

    }

    if (JSON.stringify(originalDataObj) === JSON.stringify(currentFormValues)) {
      return true;
    } else {
      return false;
    }
  }

  checkValuesWithSystemDefaults() {
    //add values in array if new control added in future.
    let arr = ['distance', 'volume', 'temperature'];
    let isFormSameWithSystem = true;
    arr.forEach(ele => {
      if (this.unitForm.get(ele).value !== this.systemDefaults[ele]) {
        isFormSameWithSystem = false;
      }
    });
    return isFormSameWithSystem;
  }

  //reset btn click - reset data with original.
  resetClick() {
    this.unitForm.setValue(this.originalUserUnitPref);
  }

  createSystemDefaults() {
    this.systemDefaults = {
      distance: this.distanceArr?.find(ele => ele.isSystemDefault === true).unit,
      volume: this.volumeArr?.find(ele => ele.isSystemDefault === true).unit,
      temperature: this.temperatureArr?.find(ele => ele.isSystemDefault === true).unit,
    };
  }

  //reset btn click - restore data with system defaults value.
  restoreClick() {
    const restoreConfirmPopup = this.dialog.open(PopupComponent, {
      data: {
        title: 'ROLE_MANAGEMENT.UNIT_SCREEN.RESTORE_POPUP_TITLE',
        description: 'ROLE_MANAGEMENT.UNIT_SCREEN.RESTORE_POPUP_DESCRIPTION',
        confirmationMsg: 'ROLE_MANAGEMENT.UNIT_SCREEN.CONFIRMATION_CONTINUE_MSG',
        confirmButtonText: 'COMMON.CONFIRM',
        type: TOASTER_TYPES.CONFIRMATION
      }
    });

    restoreConfirmPopup.afterClosed().subscribe((d) => {
      if (d.data === "success") {
        this.unitForm.setValue(this.systemDefaults);
        const restoreSuccessPopup = this.dialog.open(PopupComponent, {
          data: {
            title: 'ROLE_MANAGEMENT.UNIT_SCREEN.RESTORE_POPUP_TITLE',
            description: 'ROLE_MANAGEMENT.UNIT_SCREEN.CHANGE_UPDATED',
            type: TOASTER_TYPES.SUCCESS
          }
        });
        setTimeout(() => {
          restoreSuccessPopup.close();
        }, 5000);
      }

    });
  }

  deleteUserPrefsForRestore() {
    let userId = this.intercomService.getPersist('userData').id;
    this.unitPreferencesResourceService.deleteUserPreferencesUsingDELETE(userId).subscribe(res => {
      this.getUserAndDropdownData(true);
      // this.intercomService.showToaster('ROLE_MANAGEMENT.UNIT_SCREEN.RESTORE_POPUP_TITLE', 'ROLE_MANAGEMENT.UNIT_SCREEN.CHANGE_UPDATED', TOASTER_TYPES.SUCCESS);
    }, (error) => {
      this.intercomService.showToaster('COMMON.ERROR_TITLE', error.error.title, TOASTER_TYPES.ERROR);
    });
  }

  //submit btn click.
  submitClick() {

    if (this.unitForm.invalid || this.userProfileForm.invalid || this.languageForm.invalid) {
      if (this.userProfileForm.controls['phone'].invalid || this.userProfileForm.controls['address'].invalid) {
        this.intercomService.showToaster('COMMON.PLEASE_ENTER_VALID_DETAILS', '', TOASTER_TYPES.ERROR);
      } else {
        this.intercomService.showToaster('COMMON.FILL_MISSING_DETAILS', '', TOASTER_TYPES.ERROR);
      }
      this.unitForm.markAllAsTouched();
      this.userProfileForm.markAllAsTouched();
      this.languageForm.markAllAsTouched();
      return;
    }

    //confirmation dialog open.
    const confirmationPopup = this.dialog.open(PopupComponent, {
      data: {
        title: 'ROLE_MANAGEMENT.UNIT_SCREEN.CONFIRMATION_TITLE_MSG',
        description: 'ROLE_MANAGEMENT.UNIT_SCREEN.CONFIRMATION_DESCRIPTION_MSG',
        confirmationMsg: 'ROLE_MANAGEMENT.UNIT_SCREEN.CONFIRMATION_CONTINUE_MSG',
        confirmButtonText: 'COMMON.CONFIRM',
        type: TOASTER_TYPES.CONFIRMATION
      }
    });

    //on confirm action.
    confirmationPopup.afterClosed().subscribe((d) => {
      if (d.data === "success") {
        this.updateUserSettings();
      }
    });
  }

  updateUserSettings() {
    let userId = this.intercomService.getPersist('userData').id;
    let arr = ['distance', 'volume', 'temperature'];
    let userPref = [];

    arr.forEach(element => {
      let obj = this.apiResponse.systemUnitConfig.find(ele => ele.unit === this.unitForm.controls[element].value);
      userPref.push(obj);
    });
    let requestObj: any = {
      address: this.userProfileForm.controls['address'].value,
      email: this.userProfileForm.controls['emailId'].value,
      phoneNo: this.userProfileForm.controls['phone'].value,
      preferredLang: this.languageForm.controls['language'].value.code,
      dialCode: this.userProfileForm.controls['phone'].value ? this.selectedCountry.dialCode : null,
      countryCode: this.userProfileForm.controls['phone'].value ? this.selectedCountry.countryCode : null,
      unitConversion: {
        userId: userId,
        userPrefs: userPref,
      },
      userId: userId
    }

    this.accountResourceService.updateAccountSettingsUsingPOST(requestObj).subscribe(res => {

      let isLanguageChange = false;
      if (this.userProfileRes?.preferredLang !== this.languageForm.controls['language']?.value?.code) {
        isLanguageChange = true;
      }
      this.getUserDetails();
      this.getUserAndDropdownData();

      const successPopup = this.dialog.open(PopupComponent, {
        data: {
          title: 'ROLE_MANAGEMENT.UNIT_SCREEN.UNIT_SAVE_SUCCESS_TITLE',
          description: 'ROLE_MANAGEMENT.UNIT_SCREEN.UNIT_SAVE_SUCCESS_DESCRIPTION',
          type: TOASTER_TYPES.SUCCESS
        }
      });

      setTimeout(() => {
        successPopup.close();
      }, 5000);

      successPopup.afterClosed().subscribe((d) => {
        if (!isLanguageChange) {
          this.router.navigate(['/screens/identity-and-governance/account-settings'])
        } else {
          this.router.navigate(['/screens/identity-and-governance/account-settings']).then(() => {
            this.intercomService.setPersist('selectedUserLanguage', this.languageForm.controls['language']?.value);
            this.translateService.use(this.languageForm.controls['language']?.value?.code);
            window.location.reload();
          });
        }
      });
    }, (error) => {
      if (error.error.title) {
        this.intercomService.showToaster('COMMON.ERROR_TITLE', error.error.title, TOASTER_TYPES.ERROR);
      }
    });

  }

  //on cancel click.
  cancelClick() {
    if (this.checkValuesWithOriginals()) {
      this.router.navigate(['/screens/identity-and-governance/account-settings']);
    } else {
      const confirmationPopupForCancel = this.dialog.open(PopupComponent, {
        data: {
          title: 'ROLE_MANAGEMENT.UNIT_SCREEN.CANCEL_TITLE',
          description: 'ROLE_MANAGEMENT.UNIT_SCREEN.CANCEL_DESCRIPTION',
          confirmationMsg: 'ROLE_MANAGEMENT.UNIT_SCREEN.CONFIRMATION_CONTINUE_MSG',
          confirmButtonText: 'COMMON.CONFIRM',
          type: TOASTER_TYPES.CONFIRMATION
        }
      }); 8

      confirmationPopupForCancel.afterClosed().subscribe((d) => {
        if (d.data === "success") {
          this.isCancelConfirmClicked = true;
          this.router.navigate(['/screens/identity-and-governance/account-settings']);
        }
      });
    }
  }

  managePageLeaveForAccount() {
    if (this.isCancelConfirmClicked) {
      return true;
    } else {
      return this.checkValuesWithOriginals();
    }
  }

  // if we get previous ref then will go there else go to dashboard.(Function not in use anymore)
  // manageRedirection() {
  //   let previousUrl = this.routerEventsService.getPreviousUrl();
  //   if (previousUrl && previousUrl !== '/screens/identity-and-governance/user-settings') {
  //     this.location.back();
  //   } else {
  //     this.router.navigate(['/screens/dashboard'])
  //   }
  // }

  changeCountryCode(event) {
    this.selectedCountry = event;
    this.userProfileForm.get('phone').setValidators([Validators.minLength(event.minMobileNumber), Validators.maxLength(event.maxMobileNumber)]);
    this.userProfileForm.get('phone').updateValueAndValidity();
  }

}
