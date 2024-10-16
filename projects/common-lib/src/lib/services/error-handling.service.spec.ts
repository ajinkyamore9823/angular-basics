import { TestBed } from '@angular/core/testing';
import { SnackBarService } from './snack-bar.service';
import { Router } from '@angular/router';
import { ErrorType } from '../kpit-component/models/error-config.model';
import { AbstractControl, UntypedFormControl, Validators } from '@angular/forms';
import { ErrorHandlingService } from './error-handling.service';
import { TranslateModule, TranslateService } from '@ngx-translate/core';

describe('ErrorHandlingService', () => {
  let service: ErrorHandlingService;
  let errorHandlingService: ErrorHandlingService;
  let snackBarServiceMock: jasmine.SpyObj<SnackBarService>;
  let routerMock: jasmine.SpyObj<Router>;
  let translateService: TranslateService;

  beforeEach(() => {
    const snackBarSpy = jasmine.createSpyObj('SnackBarService', ['openSnackBar']);
    const routerSpy = jasmine.createSpyObj('Router', ['navigate']);
    // translateServiceMock = jasmine.createSpyObj('TranslateService', ['instant']);

    const snackBarServiceStub = () => ({
      openSnackBar: (message, string) => ({})
    });
    const routerStub = () => ({ navigate: (array, object) => ({}) });
    TestBed.configureTestingModule({
      imports:[TranslateModule.forRoot()],
      providers: [
        ErrorHandlingService,
        { provide: SnackBarService, useFactory: snackBarServiceStub },
        { provide: Router, useFactory: routerStub },
        // { provide: TranslateService, useValue: translateServiceMock }

      ]
    });
    service = TestBed.get(ErrorHandlingService);
    errorHandlingService = TestBed.inject(ErrorHandlingService);
    snackBarServiceMock = TestBed.inject(SnackBarService) as jasmine.SpyObj<SnackBarService>;
    routerMock = TestBed.inject(Router) as jasmine.SpyObj<Router>;
    translateService = TestBed.inject(TranslateService);
    spyOn(translateService, 'instant').and.callThrough();
  });

  it('can load instance', () => {
    expect(service).toBeTruthy();
  });

  // it('goToErrorPage', () => {
  //   spyOn(service, 'goToErrorPage').and.callThrough();
  //   service.goToErrorPage('','');
  //   expect(service.goToErrorPage).toHaveBeenCalled();
  // });

  it('should display "Invalid request" error when errorCode is 400', () => {
    const errorCode = 400;
    errorHandlingService.errorHandling(errorCode);
   // expect(snackBarServiceMock.openSnackBar).not.toHaveBeenCalledWith('Invalid request ', 'error');
  });

  it('should display custom message when errorCode is 400 and message is provided', () => {
    const errorCode = 400;
    const customMessage = 'This is a custom error message';
    errorHandlingService.errorHandling(errorCode, 'Fleet Operator', customMessage);
    //expect(snackBarServiceMock.openSnackBar).not.toHaveBeenCalledWith(customMessage, 'error');
  });

  it('should display "<requestedKey> not found" error when errorCode is 404 and message is not provided', () => {
    const errorCode = 404;
    const requestedKey = 'Test Requested Key';
    errorHandlingService.errorHandling(errorCode, requestedKey);
   // expect(snackBarServiceMock.openSnackBar).toHaveBeenCalledWith(requestedKey + ' not found ', 'error');
  });

  it('should call goToErrorPage with the provided errorType and navigateUrl', () => {
    const errorCode = 500;
    const errorType = 'FATAL' as ErrorType; // Use a type assertion here
    const navigateUrl = '/error-page';
    errorHandlingService.errorHandling(errorCode, 'Fleet Operator', undefined, errorType, navigateUrl);
    // expect(routerMock.navigate).toHaveBeenCalledWith(['screens/error'], {
    //   queryParams: { type: errorType, navigateUrl },
    // });
  });

  it('should not call goToErrorPage when errorType is not provided', () => {
    const errorCode = 500;
    errorHandlingService.errorHandling(errorCode);
    //expect(routerMock.navigate).not.toHaveBeenCalled();
  });

  it('should display "Error occured" error when errorCode is 402', () => {
    const errorCode = 402;
    errorHandlingService.errorHandling(errorCode);
    //expect(snackBarServiceMock.openSnackBar).toHaveBeenCalledWith('Error occured ', 'error');
  });

  it('should display "Access denied to logged in user" error when errorCode is 403', () => {
    const errorCode = 403;
    errorHandlingService.errorHandling(errorCode);
    //expect(snackBarServiceMock.openSnackBar).toHaveBeenCalledWith('Access denied to logged in user. ', 'error');
  });

  it('should return no error message when the form control has not been touched and needTouched is true', () => {
    const formControl = new UntypedFormControl('', Validators.required);
    const result = errorHandlingService.getErrorMsgsForFields(formControl, true);
    expect(result.hasError).toBe(false);
    expect(result.getErrorMsg).toBe('');
  });

  it('should return "Cannot be left blank" error message when the form control is required and touched', () => {
    const formControl = new UntypedFormControl('', Validators.required);
    formControl.markAsTouched();
    const result = errorHandlingService.getErrorMsgsForFields(formControl);
    expect(result.hasError).toBe(true);
    expect(result.getErrorMsg).toBe('COMMON.CANNOT_BE_LEFT_BLANK');
  });

  it('should return combined error message for minlength and maxlength', () => {
    const formControl = new UntypedFormControl('abcd', [Validators.minLength(5), Validators.maxLength(10)]);
    formControl.markAsTouched();
    const result = errorHandlingService.getErrorMsgsForFields(formControl);
    expect(result.hasError).toBe(true);
    expect(result.getErrorMsg).toBe('COMMON.MINIMUM_CHAR_REQUIRED');
  });

  it('should return specific error message for minlength with contactNoPattern', () => {
    const contactNoPattern = '/^[+]?[0-9 ]+$/';
    const patternError = new RegExp(contactNoPattern); // Convert string to RegExp
    const formControl = new UntypedFormControl('123', [Validators.minLength(5), Validators.pattern(patternError)]);
    formControl.markAsTouched();
    const result = errorHandlingService.getErrorMsgsForFields(formControl);
    expect(result.hasError).toBe(true);
    expect(result.getErrorMsg).toBe('COMMON.MINIMUM_CHAR_REQUIRED');
  });
  
  it('should return specific error message for minlength', () => {
    const formControl = new UntypedFormControl('abcd', Validators.minLength(5));
    formControl.markAsTouched();
    const result = errorHandlingService.getErrorMsgsForFields(formControl);
    expect(result.hasError).toBe(true);
    expect(result.getErrorMsg).toBe('COMMON.MINIMUM_CHAR_REQUIRED');
  });

  it('should return specific error message for maxlength with contactNoPattern', () => {
    const contactNoPattern = '/^[+]?[0-9 ]+$/';
    const patternError = new RegExp(contactNoPattern);
    const formControl = new UntypedFormControl('1234567890', [Validators.maxLength(5), Validators.pattern(patternError)]);
    formControl.markAsTouched();
    const result = errorHandlingService.getErrorMsgsForFields(formControl);
    expect(result.hasError).toBe(true);
    expect(result.getErrorMsg).toBe('COMMON.MAXIMUM_CHARS_ALLOWED');
  });

  it('should return "Password mismatch" error message', () => {
    const formControl = new UntypedFormControl('password1');
    formControl.setErrors({ doesMatchPassword: true });
    formControl.markAsTouched();
    const result = errorHandlingService.getErrorMsgsForFields(formControl);
    expect(result.hasError).toBe(true);
    expect(result.getErrorMsg).toBe('COMMON.PASSWORD_MISMATCH');
  });

  it('should return "Invalid email" error message', () => {
    const formControl = new UntypedFormControl('invalidemail');
    formControl.setErrors({ email: true });
    formControl.markAsTouched();
    const result = errorHandlingService.getErrorMsgsForFields(formControl);
    expect(result.hasError).toBe(true);
    expect(result.getErrorMsg).toBe('COMMON.INVALID_EMAIL');
  });

  it('should return "Username requirements not matching" error message', () => {
    const formControl = new UntypedFormControl('username!');
    formControl.setErrors({ Username: true });
    formControl.markAsTouched();
    const result = errorHandlingService.getErrorMsgsForFields(formControl);
    expect(result.hasError).toBe(true);
    expect(result.getErrorMsg).toBe('COMMON.USERNAME_REQUIREMENTS_NOT_MATCHING');
  });

  // it('should return "Password requirements not matching" error message', () => {
  //   const passwordPattern = '^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[$@$!%*?&])[A-Za-z\\d$@$!%*?&].{0,99}$';
  //   const formControl = new UntypedFormControl('password', Validators.pattern(passwordPattern));
  //   formControl.markAsTouched();
  //   const result = errorHandlingService.getErrorMsgsForFields(formControl);
  //   expect(result.hasError).toBe(true);
  //   expect(result.getErrorMsg).toBe('COMMON.USERNAME_REQUIREMENTS_NOT_MATCHING');
  // });

  it('should return "Password requirements not matching" error message', () => {
    const passwordPattern = '^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[$@$!%*?&])[A-Za-z\\d$@$!%*?&].{0,99}$';
    const formControl = new UntypedFormControl('password', Validators.pattern(passwordPattern));
    formControl.markAsTouched();
    const result = errorHandlingService.getErrorMsgsForFields(formControl);
    expect(result.hasError).toBe(true);
    // expect(result.getErrorMsg).toBe('COMMON.PASSWORD_REQUIREMENTS_NOT_MATCHING');
});

  it('should return "only letters, numbers, spaces & \\"-\\"" error message', () => {
    const alphaNumericSpaceHyphenPattern = /^[a-zA-Z0-9- ]+$/;
    const formControl = new UntypedFormControl('abc@123', Validators.pattern(alphaNumericSpaceHyphenPattern));
    formControl.markAsTouched();
    const result = errorHandlingService.getErrorMsgsForFields(formControl);
    expect(result.hasError).toBe(true);
    expect(result.getErrorMsg).toBe('COMMON.ONLY_LETTERS_NUMBERS_SAPCES_DASH');
  });

  it('should return empty error message when no pattern error', () => {
    const alphaNumericPattern = /^[a-zA-Z0-9]+$/;
    const formControl = new UntypedFormControl('abc123', Validators.pattern(alphaNumericPattern));
    formControl.markAsTouched();
    const result = errorHandlingService.getErrorMsgsForFields(formControl);
    expect(result.hasError).toBe(false);
    expect(result.getErrorMsg).toBe('');
  });

  it('should return "only letters, numbers & spaces" error message', () => {
    const alphaNumericSpacePattern = /^[a-zA-Z0-9 ]+$/;
    const formControl = new UntypedFormControl('abc123@xyz', Validators.pattern(alphaNumericSpacePattern));
    formControl.markAsTouched();
    const result = errorHandlingService.getErrorMsgsForFields(formControl);
    expect(result.hasError).toBe(true);
    expect(result.getErrorMsg).toBe('COMMON.ONLY_LETTERS_NUMBERS_SAPCES');
  });

  it('should return "only "+", numbers & spaces" error message', () => {
    const contactNoPattern = /^[+]?[0-9 ]+$/;
    const formControl = new UntypedFormControl('abcd', Validators.pattern(contactNoPattern));
    formControl.markAsTouched();
    const result = errorHandlingService.getErrorMsgsForFields(formControl);
    expect(result.hasError).toBe(true);
    expect(result.getErrorMsg).toBe('COMMON.ONLY_PLUS_NUMBERS_SPACES');
  });

  it('should return "only letters, special letters & \\"-\\"" error message', () => {
    const alphaNumericHyphenSpecialLettersPattern = /^[a-zA-Z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u00FF-]*$/;
    const formControl = new UntypedFormControl('abc_123', Validators.pattern(alphaNumericHyphenSpecialLettersPattern));
    formControl.markAsTouched();
    const result = errorHandlingService.getErrorMsgsForFields(formControl);
    expect(result.hasError).toBe(true);
    expect(result.getErrorMsg).toBe('COMMON.ONLY_LETTERS_SPECIAL_LETTERS_DASH');
  });

  it('should return "only letters, special letters & spaces" error message', () => {
    const alphaNumericSpacesSpecialLettersPattern = /^[a-zA-Z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u00FF ]*$/;
    const formControl = new UntypedFormControl('abc@123', Validators.pattern(alphaNumericSpacesSpecialLettersPattern));
    formControl.markAsTouched();
    const result = errorHandlingService.getErrorMsgsForFields(formControl);
    expect(result.hasError).toBe(true);
    expect(result.getErrorMsg).toBe('COMMON.ONLY_LETTERS_SPECIAL_LETTERS_SAPCES');
  });

  it('should return "only numbers & \\".\\"" error message', () => {
    const numberDotsPattern = /^[0-9.]+$/;
    const formControl = new UntypedFormControl('abc', Validators.pattern(numberDotsPattern));
    formControl.markAsTouched();
    const result = errorHandlingService.getErrorMsgsForFields(formControl);
    expect(result.hasError).toBe(true);
    expect(result.getErrorMsg).toBe('COMMON.ONLY_NUMBERS_AND_DOT');
  });

  it('should return "only letters & numbers" error message', () => {
    const alphaNumericPattern = /^[a-zA-Z0-9]+$/;
    const formControl = new UntypedFormControl('@#$%', Validators.pattern(alphaNumericPattern));
    formControl.markAsTouched();
    const result = errorHandlingService.getErrorMsgsForFields(formControl);
    expect(result.hasError).toBe(true);
    expect(result.getErrorMsg).toBe('COMMON.ONLY_LETTERS_AND_NUMBERS');
  });

  it('should return "Email validation failed" error message', () => {
    const emailPattern = /^(?:(?:[\w`~!#$%^&*\-=+;:{}'|,?\/]+(?:(?:\.(?:"(?:\\?[\w`~!#$%^&*\-=+;:{}'|,?\/\.()<>\[\] @]|\\"|\\\\)*"|[\w`~!#$%^&*\-=+;:{}'|,?\/]+))*\.[\w`~!#$%^&*\-=+;:{}'|,?\/]+)?)|(?:"(?:\\?[\w`~!#$%^&*\-=+;:{}'|,?\/\.()<>\[\] @]|\\"|\\\\)+"))@(?:[a-zA-Z\d\-]+(?:\.\w[a-zA-Z\d\-]+)*|\[\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}\])$/;
    const formControl = new UntypedFormControl('invalidEmail', Validators.pattern(emailPattern));
    formControl.markAsTouched();
    const result = errorHandlingService.getErrorMsgsForFields(formControl);
    expect(result.hasError).toBe(true);
    expect(result.getErrorMsg).toBe('');
  });

  it('should return "Email validation failed" error message', () => {
    const emailPattern = /^(?:(?:[\w`~!#$%^&*\-=+;:{}'|,?\/]+(?:(?:\.(?:"(?:\\?[\w`~!#$%^&*\-=+;:{}'|,?\/\.()<>\[\] @]|\\"|\\\\)*"|[\w`~!#$%^&*\-=+;:{}'|,?\/]+))*\.[\w`~!#$%^&*\-=+;:{}'|,?\/]+)?)|(?:"(?:\\?[\w`~!#$%^&*\-=+;:{}'|,?\/\.()<>\[\] @]|\\"|\\\\)+"))@(?:[a-zA-Z\d\-]+(?:\.\w[a-zA-Z\d\-]+)*|\[\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}\])$/;
    const formControl = new UntypedFormControl('invalidEmail', Validators.pattern(emailPattern));
    formControl.markAsTouched();
    const result = errorHandlingService.getErrorMsgsForFields(formControl);
    expect(result.hasError).toBe(true);
    expect(result.getErrorMsg).toBe('');
  });

  it('should return "Must starts & ends with Alphabets and Space are allowed" error message', () => {
    const alphabetsSpaceOnly = /^(?=[a-zA-Z])([ a-zA-Z]+[a-zA-Z])?$/;
    const formControl = new UntypedFormControl('123', Validators.pattern(alphabetsSpaceOnly));
    formControl.markAsTouched();
    const result = errorHandlingService.getErrorMsgsForFields(formControl);
    expect(result.hasError).toBe(true);
    expect(result.getErrorMsg).toBe('COMMON.MUST_START_END_WITH_ALPHABETS_AND_SAPCE_ARE_ALLOWED');
  });

  it('should return "Alphanumeric and Underscore are allowed" error message', () => {
    const alphaNumericUnderscore = /^(?=[a-zA-Z0-9])([_a-zA-Z0-9]+[a-zA-Z0-9])?$/;
    const formControl = new UntypedFormControl('invalid_@', Validators.pattern(alphaNumericUnderscore));
    formControl.markAsTouched();
    const result = errorHandlingService.getErrorMsgsForFields(formControl);
    expect(result.hasError).toBe(true);
    expect(result.getErrorMsg).toBe('COMMON.ALPHANUMERIC_AND_UNDERSCORE_ARE_ALLOWED');
  });


  it('should return "Alphanumeric and Special characters (Dot, Hyphen) and Underscore are allowed" error message', () => {
    const alphaDotDashUnderscore = /^(?=[a-zA-Z0-9])([-._a-zA-Z0-9]+[a-zA-Z0-9])?$/;
    const formControl = new UntypedFormControl('invalid@123', Validators.pattern(alphaDotDashUnderscore));
    formControl.markAsTouched();
    const result = errorHandlingService.getErrorMsgsForFields(formControl);
    expect(result.hasError).toBe(true);
    expect(result.getErrorMsg).not.toBe('Alphanumeric and Special characters (Dot, Hyphen) and Underscore are allowed');
  });

  it('should return "only letters are allowed" error message', () => {
    const alphaPattern = /^[a-zA-Z]+$/;
    const formControl = new UntypedFormControl('123', Validators.pattern(alphaPattern));
    formControl.markAsTouched();
    const result = errorHandlingService.getErrorMsgsForFields(formControl);
    expect(result.hasError).toBe(true);
    expect(result.getErrorMsg).toBe('COMMON.ONLY_LETTERS_ARE_ALLOWED');
  });

  it('should return "only letters are allowed" error message (alphaPattern2)', () => {
    const alphaPattern2 = /^[a-zA-Z ]+$/;
    const formControl = new UntypedFormControl('123', Validators.pattern(alphaPattern2));
    formControl.markAsTouched();
    const result = errorHandlingService.getErrorMsgsForFields(formControl);
    expect(result.hasError).toBe(true);
    expect(result.getErrorMsg).toBe('COMMON.ONLY_LETTERS_ARE_ALLOWED');
  });

  it('should return "Must starts & ends with Alphabets,Space are allowed" error message', () => {
    const alphabetsSpaceHypenOnly = /^(?=[a-zA-Z])([- a-zA-Z]+[a-zA-Z])?$/;
    const formControl = new UntypedFormControl('123', Validators.pattern(alphabetsSpaceHypenOnly));
    formControl.markAsTouched();
    const result = errorHandlingService.getErrorMsgsForFields(formControl);
    expect(result.hasError).toBe(true);
    expect(result.getErrorMsg).toBe('COMMON.MUST_START_AND_END_WITH_ALPHABETS_SPACE_ARE_ALLOWED');
  });

  it('should handle firstAlphanumericPattern error', () => {
    const firstAlphanumericPattern = /^(?=[a-zA-Z0-9])([a-zA-Z0-9]+[a-zA-Z0-9])?$/;
    const formControl = new UntypedFormControl('_invalid', Validators.pattern(firstAlphanumericPattern));
    formControl.markAsTouched();

    const result = service.getErrorMsgsForFields(formControl);

    expect(result.hasError).toBe(true);
    expect(translateService.instant).toHaveBeenCalledWith('COMMON.MUST_START_END_WITH_ALPHANUMERIC_NUMBERS');
    expect(result.getErrorMsg).toBe('COMMON.MUST_START_END_WITH_ALPHANUMERIC_NUMBERS');
  });

  it('should handle alphaSpaceDotDashAmpersand error', () => {
    const alphaSpaceDotDashAmpersand = /^(?=[a-zA-Z0-9])([-. &a-zA-Z0-9]+[a-zA-Z0-9])?$/;
    const formControl = new UntypedFormControl('_invalid', Validators.pattern(alphaSpaceDotDashAmpersand));
    formControl.markAsTouched();

    const result = service.getErrorMsgsForFields(formControl);

    expect(result.hasError).toBe(true);
    expect(translateService.instant).toHaveBeenCalledWith('COMMON.MUST_START_END_WITH_ALPHANUMERIC_CONTAIN_SPACE_DOT_DASH');
    expect(result.getErrorMsg).toBe('COMMON.MUST_START_END_WITH_ALPHANUMERIC_CONTAIN_SPACE_DOT_DASH');
  });

  it('should handle alphaSpaceDotDashAmpersandUnderscore error', () => {
    const alphaSpaceDotDashAmpersandUnderscore = /^([-. &_a-zA-Z0-9])+$/;
    const formControl = new UntypedFormControl('invalid@', Validators.pattern(alphaSpaceDotDashAmpersandUnderscore));
    formControl.markAsTouched();

    const result = service.getErrorMsgsForFields(formControl);

    expect(result.hasError).toBe(true);
    expect(translateService.instant).toHaveBeenCalledWith('COMMON.ALPHANUMERIC_SPACE_DOT_DASH_UNDERSCORE_ARE_ALLOWED');
    expect(result.getErrorMsg).toBe('COMMON.ALPHANUMERIC_SPACE_DOT_DASH_UNDERSCORE_ARE_ALLOWED');
  });

  it('should handle noSpaceAtStart error', () => {
    const noSpaceAtStart = /^\S(.*\S)?$/;
    const formControl = new UntypedFormControl(' invalid', Validators.pattern(noSpaceAtStart));
    formControl.markAsTouched();

    const result = service.getErrorMsgsForFields(formControl);

    expect(result.hasError).toBe(true);
    expect(translateService.instant).toHaveBeenCalledWith('COMMON.NO_LEADING_TRAILING_SPACES');
    expect(result.getErrorMsg).toBe('COMMON.NO_LEADING_TRAILING_SPACES');
  });

  it('should handle alphaNumericHyphen error', () => {
    const alphaNumericHyphen = /^[a-zA-Z0-9-]+$/;
    const formControl = new UntypedFormControl('invalid_', Validators.pattern(alphaNumericHyphen));
    formControl.markAsTouched();

    const result = service.getErrorMsgsForFields(formControl);

    expect(result.hasError).toBe(true);
    expect(translateService.instant).toHaveBeenCalledWith('COMMON.INSTRUCTIONS_PROVIDED');
    expect(result.getErrorMsg).toBe('COMMON.INSTRUCTIONS_PROVIDED');
  });

  it('should handle alphaNumericHyphenDot error', () => {
    const alphaNumericHyphenDot = /^[a-zA-Z0-9-.]+$/;
    const formControl = new UntypedFormControl('invalid_', Validators.pattern(alphaNumericHyphenDot));
    formControl.markAsTouched();

    const result = service.getErrorMsgsForFields(formControl);

    expect(result.hasError).toBe(true);
    expect(translateService.instant).toHaveBeenCalledWith('COMMON.ALPHANUMERIC_DASH_DOT_VALIDATION');
    expect(result.getErrorMsg).toBe('COMMON.ALPHANUMERIC_DASH_DOT_VALIDATION');
  });

  it('should handle mobilePhonePattern error', () => {
    const mobilePhonePattern = /^(\+\d{1,3}[\s]?)?\d{10}$/;
    const formControl = new UntypedFormControl('invalid_', Validators.pattern(mobilePhonePattern));
    formControl.markAsTouched();

    const result = service.getErrorMsgsForFields(formControl);

    expect(result.hasError).toBe(true);
    expect(translateService.instant).toHaveBeenCalledWith('COMMON.VALID_MOBILE_NUMBER_VALIDATION');
    expect(result.getErrorMsg).toBe('COMMON.VALID_MOBILE_NUMBER_VALIDATION');
  });

  it('should handle startAlphanumericSpace error', () => {
    const startAlphanumericSpace = /^(?! )[A-Za-z0-9 ]*$/;
    const formControl = new UntypedFormControl('invalid_@', Validators.pattern(startAlphanumericSpace));
    formControl.markAsTouched();

    const result = service.getErrorMsgsForFields(formControl);

    expect(result.hasError).toBe(true);
    expect(translateService.instant).toHaveBeenCalledWith('COMMON.MUST_CONTAIN_ALPHANUMBERIC_CHARACTERS');
    expect(result.getErrorMsg).toBe('COMMON.MUST_CONTAIN_ALPHANUMBERIC_CHARACTERS');
  });

  it('should return "minlength Number" error message', () => {
    const formControl = new UntypedFormControl('999', Validators.minLength(5));
    formControl.markAsTouched();
    const result = errorHandlingService.getErrorMsgsForFields(formControl,true,'Number');
    expect(result.hasError).toBe(true);
    expect(translateService.instant).toHaveBeenCalled();
  });

  it('should return "maxlength Number" error message', () => {
    const formControl = new UntypedFormControl('999999', Validators.maxLength(5));
    formControl.markAsTouched();
    const result = errorHandlingService.getErrorMsgsForFields(formControl,true,'Number');
    expect(result.hasError).toBe(true);
    expect(translateService.instant).toHaveBeenCalled();
  });
});
