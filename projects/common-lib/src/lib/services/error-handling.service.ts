import { Injectable } from '@angular/core';
import { SnackBarService } from './snack-bar.service';
import { Router } from '@angular/router';
import { IErrorConfig, ErrorType } from '../kpit-component/models/error-config.model';
import { AbstractControl, FormGroup } from '@angular/forms';
import { TranslateService } from '@ngx-translate/core';

@Injectable({
  providedIn: 'root'
})
export class ErrorHandlingService {
  private errorConfig: IErrorConfig;

  constructor(public snackBarService: SnackBarService, private router: Router, private translateService: TranslateService) { }

  public errorHandling(errorCode: number, requestedKey: string = 'Fleet Operator', message?, errorType?: ErrorType, navigateUrl?: string) {
    if (errorCode === 400) {
      if (message) {
        this.snackBarService.openSnackBar(message, 'error');
      } else {
        this.snackBarService.openSnackBar('Invalid request ', 'error');
      }
    } else if (errorCode === 401) {
      // this.snackBarService.openSnackBar('The user is not logged in ', 'error');
    } else if (errorCode === 402) {
      this.snackBarService.openSnackBar('Error occured ', 'error');
    } else if (errorCode === 403) {
      this.snackBarService.openSnackBar('Access denied to logged in user. ', 'error');
    } else if (errorCode === 404) {
      if (message) {
        this.snackBarService.openSnackBar(message, 'error');
      } else {
        this.snackBarService.openSnackBar(requestedKey + ' not found ', 'error');
      }
    } else if (errorCode === 523) {
      this.snackBarService.openSnackBar('Internet is required.', 'error');
    } else {
      this.snackBarService.openSnackBar('Unknown error occurred ', 'error');
    }
    if (errorType) {
      this.goToErrorPage(errorType, navigateUrl);
    }
  }

  public goToErrorPage(errorType: ErrorType, navigateUrl?: string, forwardNavigationUrl?: string) {
    this.errorConfig = {
      type: errorType,
      navigateUrl,
      forwardNavigationUrl
    };

    this.router.navigate(['screens/error'],
      {
        queryParams: this.errorConfig
      });
  }

  public getErrorMsgsForFields(formControl: AbstractControl, needTouched = true, inputType?:string) {
    const passwordPattern = '^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[$@$!%*?&])[A-Za-z\d$@$!%*?&].{0,99}$';
    const alphaNumericSpaceHyphenPattern = '/^[a-zA-Z0-9- ]+$/';
    const alphaNumericSpacePattern = '/^[a-zA-Z0-9 ]+$/';
    const contactNoPattern = '/^[+]?[0-9 ]+$/';
    const alphaNumericHyphenSpecialLettersPattern = '/^[a-zA-Z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u00FF-]*$/';
    const alphaNumericSpacesSpecialLettersPattern = '/^[a-zA-Z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u00FF ]*$/';
    const numberDotsPattern = '/^[0-9.]+$/';
    const alphaNumericPattern = '/^[a-zA-Z0-9]+$/';
    const alphaPattern = '/^[a-zA-Z]+$/';
    const alphaPattern2 = '/^[a-zA-Z ]+$/';
    const firstAlphanumericPattern = '/^(?=[a-zA-Z0-9])([a-zA-Z0-9]+[a-zA-Z0-9])?$/';
    const startAlphanumericSpace = '/^(?! )[A-Za-z0-9 ]*$/'
    const alphaSpaceDotDashAmpersand = '/^(?=[a-zA-Z0-9])([-. &a-zA-Z0-9]+[a-zA-Z0-9])?$/';
    const alphaDotDashUnderscore = '/^(?=[a-zA-Z0-9])([-._a-zA-Z0-9]+[a-zA-Z0-9])?$/';
    const alphaSpaceDotDashAmpersandUnderscore = '/^([-. &_a-zA-Z0-9])+$/';
    const alphaNumericUnderscore = '/^(?=[a-zA-Z0-9])([_a-zA-Z0-9]+[a-zA-Z0-9])?$/';
    const alphabetsSpaceOnly = '/^(?=[a-zA-Z])([ a-zA-Z]+[a-zA-Z])?$/';
    const alphabetsSpaceHypenOnly = '/^(?=[a-zA-Z])([- a-zA-Z]+[a-zA-Z])?$/';
    const noSpaceAtStart = '/^\\S(.*\\S)?$/';
    const emailPattern = /^(?:(?:[\w`~!#$%^&*\-=+;:{}'|,?\/]+(?:(?:\.(?:"(?:\\?[\w`~!#$%^&*\-=+;:{}'|,?\/\.()<>\[\] @]|\\"|\\\\)*"|[\w`~!#$%^&*\-=+;:{}'|,?\/]+))*\.[\w`~!#$%^&*\-=+;:{}'|,?\/]+)?)|(?:"(?:\\?[\w`~!#$%^&*\-=+;:{}'|,?\/\.()<>\[\] @]|\\"|\\\\)+"))@(?:[a-zA-Z\d\-]+(?:\.\w[a-zA-Z\d\-]+)*|\[\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}\])$/gm
    const alphaNumericHyphen = '/^[a-zA-Z0-9-]+$/';
    const alphaNumericHyphenDot = '/^[a-zA-Z0-9-.]+$/';
    const vinPattern = '/^[A-Za-z0-9_-]+$/'
    const returnValue = {
      hasError: false,
      getErrorMsg: ''
    };
    const mobilePhonePattern = '/^(\\+\\d{1,3}[\\s]?)?\\d{10}$/'

    if (!formControl || (!formControl.touched && needTouched)) {
      return returnValue;
    }

    returnValue.hasError = true;
    const pattern = formControl.getError('pattern');
      if (formControl.hasError('required')) {
      returnValue.getErrorMsg = this.translateService.instant('COMMON.CANNOT_BE_LEFT_BLANK');
    } else if (formControl.hasError('maxlength') && formControl.hasError('minlength')) {
      const errorStr = this.translateService.instant('COMMON.MUST_BE_BETWEEN_TWO_NUMBERS', { minlength: formControl.getError('minlength').requiredLength, maxlength: formControl.getError('maxlength').requiredLength });
      returnValue.getErrorMsg = errorStr;
    } else if (formControl.hasError('minlength') && (pattern && pattern.requiredPattern === contactNoPattern)) {
        const errorStr = this.translateService.instant('COMMON.MINIMUM_NUMBER_REQUIRED',{minlength:formControl.getError('minlength').requiredLength});
        returnValue.getErrorMsg = errorStr;
    } else if (formControl.hasError('minlength') &&  inputType==='Number') {
      const errorStr = this.translateService.instant('COMMON.MINIMUM_NUMBER_REQUIRED',{minlength:formControl.getError('minlength').requiredLength});
      returnValue.getErrorMsg = errorStr;
    } else if (formControl.hasError('maxlength') &&  inputType==='Number' ) {
      const errorStr = this.translateService.instant("COMMON.MAXIMUM_NUMBERS_ALLOWED",{'maxlength':formControl.getError('maxlength').requiredLength});
      returnValue.getErrorMsg = errorStr;
    } else if (formControl.hasError('minlength')) {
        const errorStr = this.translateService.instant("COMMON.MINIMUM_CHAR_REQUIRED",{'minlength':formControl.getError('minlength').requiredLength});
        returnValue.getErrorMsg = errorStr;
    } else if (formControl.hasError('maxlength') && (pattern && pattern.requiredPattern === contactNoPattern)) {
      const errorStr = this.translateService.instant("COMMON.MAXIMUM_NUMBERS_ALLOWED",{'maxlength':formControl.getError('maxlength').requiredLength});
      returnValue.getErrorMsg = errorStr;
    } else if (formControl.hasError('maxlength')) {
      const errorStr = this.translateService.instant("COMMON.MAXIMUM_CHARS_ALLOWED",{'maxlength':formControl.getError('maxlength').requiredLength});
      returnValue.getErrorMsg = errorStr;
    } else if (formControl.hasError('doesMatchPassword')) {
      returnValue.getErrorMsg = this.translateService.instant('COMMON.PASSWORD_MISMATCH');
    } else if (formControl.hasError('email') || formControl.hasError('invalidEmail')) {
      returnValue.getErrorMsg = this.translateService.instant('COMMON.INVALID_EMAIL');
    } else if (formControl.hasError('Username') || formControl.hasError('Username')) {
      returnValue.getErrorMsg = this.translateService.instant('COMMON.USERNAME_REQUIREMENTS_NOT_MATCHING');
    } else if (formControl.hasError('pattern')) {

      console.log(alphaSpaceDotDashAmpersand, pattern)
      if (pattern.requiredPattern === passwordPattern) {
        returnValue.getErrorMsg = this.translateService.instant('COMMON.USERNAME_REQUIREMENTS_NOT_MATCHING');
      } else if (pattern.requiredPattern === alphaNumericSpaceHyphenPattern) {
        returnValue.getErrorMsg = this.translateService.instant('COMMON.ONLY_LETTERS_NUMBERS_SAPCES_DASH');
      } else if (pattern.requiredPattern === alphaNumericSpacePattern) {
        returnValue.getErrorMsg = this.translateService.instant('COMMON.ONLY_LETTERS_NUMBERS_SAPCES');
      } else if (pattern.requiredPattern === startAlphanumericSpace) {
        returnValue.getErrorMsg = this.translateService.instant('COMMON.MUST_CONTAIN_ALPHANUMBERIC_CHARACTERS');
      } else if (pattern.requiredPattern === contactNoPattern) {
        returnValue.getErrorMsg = this.translateService.instant('COMMON.ONLY_PLUS_NUMBERS_SPACES');
      } else if (pattern.requiredPattern === alphaNumericHyphenSpecialLettersPattern) {
        returnValue.getErrorMsg = this.translateService.instant('COMMON.ONLY_LETTERS_SPECIAL_LETTERS_DASH');
      } else if (pattern.requiredPattern === alphaNumericSpacesSpecialLettersPattern) {
        returnValue.getErrorMsg = this.translateService.instant('COMMON.ONLY_LETTERS_SPECIAL_LETTERS_SAPCES');
      } else if (pattern.requiredPattern === numberDotsPattern) {
        returnValue.getErrorMsg = this.translateService.instant('COMMON.ONLY_NUMBERS_AND_DOT');
      } else if (pattern.requiredPattern === alphaNumericPattern) {
        returnValue.getErrorMsg = this.translateService.instant('COMMON.ONLY_LETTERS_AND_NUMBERS');
      } else if (pattern.requiredPattern === emailPattern) {
        returnValue.getErrorMsg = this.translateService.instant('COMMON.EMAIL_VALIDATION_FAILED');
      } else if (pattern.requiredPattern === alphabetsSpaceOnly) {
        returnValue.getErrorMsg = this.translateService.instant('COMMON.MUST_START_END_WITH_ALPHABETS_AND_SAPCE_ARE_ALLOWED');
      } else if (pattern.requiredPattern === alphaNumericUnderscore) {
        returnValue.getErrorMsg = this.translateService.instant('COMMON.ALPHANUMERIC_AND_UNDERSCORE_ARE_ALLOWED');
      } else if (pattern.requiredPattern === alphaDotDashUnderscore) {
        returnValue.getErrorMsg = this.translateService.instant('COMMON.ALPHANUMERIC_AND_SPECIAL_CHARACTERS_UNDERSCORE_ARE_ALLOWED');
      } else if (pattern.requiredPattern === firstAlphanumericPattern) {
        returnValue.getErrorMsg = this.translateService.instant('COMMON.MUST_START_END_WITH_ALPHANUMERIC_NUMBERS');
      } else if (pattern.requiredPattern === alphaSpaceDotDashAmpersand) {
        returnValue.getErrorMsg = this.translateService.instant('COMMON.MUST_START_END_WITH_ALPHANUMERIC_CONTAIN_SPACE_DOT_DASH');
      } else if (pattern.requiredPattern === alphaSpaceDotDashAmpersandUnderscore) {
        returnValue.getErrorMsg = this.translateService.instant('COMMON.ALPHANUMERIC_SPACE_DOT_DASH_UNDERSCORE_ARE_ALLOWED');
      } else if (pattern.requiredPattern === alphaPattern) {
        returnValue.getErrorMsg = this.translateService.instant('COMMON.ONLY_LETTERS_ARE_ALLOWED');
      } else if (pattern.requiredPattern === alphaPattern2) {
        returnValue.getErrorMsg = this.translateService.instant('COMMON.ONLY_LETTERS_ARE_ALLOWED');;
      } else if (pattern.requiredPattern === alphabetsSpaceHypenOnly) {
        returnValue.getErrorMsg = this.translateService.instant('COMMON.MUST_START_AND_END_WITH_ALPHABETS_SPACE_ARE_ALLOWED');
      } else if (pattern.requiredPattern === noSpaceAtStart) {
        returnValue.getErrorMsg = this.translateService.instant('COMMON.NO_LEADING_TRAILING_SPACES');
      } else if (pattern.requiredPattern === alphaNumericHyphen) {
        returnValue.getErrorMsg = this.translateService.instant('COMMON.INSTRUCTIONS_PROVIDED');
      } else if (pattern.requiredPattern === alphaNumericHyphenDot) {
        returnValue.getErrorMsg = this.translateService.instant('COMMON.ALPHANUMERIC_DASH_DOT_VALIDATION');
      } else if (pattern.requiredPattern === mobilePhonePattern) {
        returnValue.getErrorMsg = this.translateService.instant('COMMON.VALID_MOBILE_NUMBER_VALIDATION');
      } else if (pattern.requiredPattern === vinPattern) {
        returnValue.getErrorMsg = this.translateService.instant('COMMON.VALID_VIN_NUMBER_VALIDATION');
      }
    } else {
      returnValue.getErrorMsg = '';
      returnValue.hasError = false;
    }

    return returnValue;
  }
}
