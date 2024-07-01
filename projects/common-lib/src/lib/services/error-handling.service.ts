import { Injectable } from '@angular/core';
import { SnackBarService } from './snack-bar.service';
import { Router } from '@angular/router';
import { IErrorConfig, ErrorType } from '../kpit-component/models/error-config.model';
import { AbstractControl, FormGroup } from '@angular/forms';

@Injectable({
  providedIn: 'root'
})
export class ErrorHandlingService {
  private errorConfig: IErrorConfig;

  constructor(public snackBarService: SnackBarService, private router: Router) { }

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

  public getErrorMsgsForFields(formControl: AbstractControl, needTouched = true) {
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
    const returnValue = {
      hasError: false,
      getErrorMsg: ''
    };

    if (!formControl || (!formControl.touched && needTouched)) {
      return returnValue;
    }

    returnValue.hasError = true;
    const pattern = formControl.getError('pattern');
    if (formControl.hasError('required')) {
      returnValue.getErrorMsg = 'Cannot be left blank';
    } else if (formControl.hasError('maxlength') && formControl.hasError('minlength')) {
      returnValue.getErrorMsg = 'Must be between ' + formControl.getError('minlength').requiredLength + ' and ' +
        formControl.getError('maxlength').requiredLength + ' characters';
    } else if(formControl.hasError('minlength') && (pattern && pattern.requiredPattern === contactNoPattern)){      
      returnValue.getErrorMsg = 'Minimum ' + formControl.getError('minlength').    requiredLength + ' numbers required';      
  }    else if (formControl.hasError('minlength')) {    
      returnValue.getErrorMsg = 'Minimum ' + formControl.getError('minlength').requiredLength + ' characters required';
    } else if (formControl.hasError('maxlength') && (pattern && pattern.requiredPattern === contactNoPattern)) {
      returnValue.getErrorMsg = 'Maximum' + formControl.getError('maxlength').requiredLength + ' numbers allowed';
    }
     else if (formControl.hasError('maxlength')) {
      returnValue.getErrorMsg = 'Maximum ' + formControl.getError('maxlength').requiredLength + ' characters allowed';
    } else if (formControl.hasError('doesMatchPassword')) {
      returnValue.getErrorMsg = 'Password mismatch';
    } else if (formControl.hasError('email') || formControl.hasError('invalidEmail')) {
      returnValue.getErrorMsg = 'Invalid email';
    } else if (formControl.hasError('Username') || formControl.hasError('Username')) {
      returnValue.getErrorMsg = 'Username requirements not matching';
    } else if (formControl.hasError('pattern')) {
     
      console.log(alphaSpaceDotDashAmpersand, pattern)
      if (pattern.requiredPattern === passwordPattern) {
        returnValue.getErrorMsg = 'Password requirements not matching';
      } else if (pattern.requiredPattern === alphaNumericSpaceHyphenPattern) {
        returnValue.getErrorMsg = 'only letters, numbers, spaces & "-"';
      } else if (pattern.requiredPattern === alphaNumericSpacePattern) {
        returnValue.getErrorMsg = 'only letters, numbers & spaces';
      } else if (pattern.requiredPattern === startAlphanumericSpace) {
        returnValue.getErrorMsg = 'Must contain Alphanumeric characters';
      } else if (pattern.requiredPattern === contactNoPattern) {
        returnValue.getErrorMsg = 'only "+", numbers & spaces';
      } else if (pattern.requiredPattern === alphaNumericHyphenSpecialLettersPattern) {
        returnValue.getErrorMsg = 'only letters, special letters & "-"';
      } else if (pattern.requiredPattern === alphaNumericSpacesSpecialLettersPattern) {
        returnValue.getErrorMsg = 'only letters, special letters & spaces';
      } else if (pattern.requiredPattern === numberDotsPattern) {
        returnValue.getErrorMsg = 'only numbers & "."';
      } else if (pattern.requiredPattern === alphaNumericPattern) {
        returnValue.getErrorMsg = 'only letters & numbers';
      } else if (pattern.requiredPattern === emailPattern) {
        returnValue.getErrorMsg = 'Email validation failed';
      } else if (pattern.requiredPattern === alphabetsSpaceOnly) {
        returnValue.getErrorMsg = 'Must starts & ends with Alphabets and Space are allowed';
      } else if (pattern.requiredPattern === alphaNumericUnderscore) {
        returnValue.getErrorMsg = 'Alphanumeric and Underscore are allowed';
      } else if (pattern.requiredPattern === alphaDotDashUnderscore) {
        returnValue.getErrorMsg = 'Alphanumeric and Special characters (Dot, Hyfen) and Underscore are allowed';
      } else if (pattern.requiredPattern === firstAlphanumericPattern) {
        returnValue.getErrorMsg = 'Must starts & ends with Alphanumeric contains numbers';
      } else if (pattern.requiredPattern === alphaSpaceDotDashAmpersand) {
        returnValue.getErrorMsg = 'Must starts & ends with Alphanumeric. Contains space, dot, dash and ampersand';
      } else if (pattern.requiredPattern === alphaSpaceDotDashAmpersandUnderscore) {
        returnValue.getErrorMsg = 'Alphanumeric, space, dot, dash, underscore and ampersand are allowed';
      } else if (pattern.requiredPattern === alphaPattern) {
        returnValue.getErrorMsg = 'only letters are allowed';
      } else if (pattern.requiredPattern === alphaPattern2) {
        returnValue.getErrorMsg = 'only letters are allowed';
      } else if(pattern.requiredPattern === alphabetsSpaceHypenOnly){
        returnValue.getErrorMsg = 'Must starts & ends with Alphabets,Space are allowed';
      } else if (pattern.requiredPattern === alphaNumericHyphen) {
        returnValue.getErrorMsg = 'Please follow naming rules as per instructions provided in (i)';
      } else if (pattern.requiredPattern === alphaNumericHyphenDot) {
        returnValue.getErrorMsg = 'Must contain alphanumeric characters, dash and dot';
      }else if(pattern.requiredPattern === noSpaceAtStart){
        returnValue.getErrorMsg = 'Please ensure there are no leading or trailing spaces.';
      }
    } else {
      returnValue.getErrorMsg = '';
      returnValue.hasError = false;
    }

    return returnValue;
  }
}
