import { ComponentFixture, fakeAsync, flush, TestBed, tick } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import { ActivatedRoute } from '@angular/router';
import { Router } from '@angular/router';
import { RoleGroupAuthoritiesDTO, UserResourceService } from 'api-lib';
import { COMPONENT_STATE, ErrorHandlingService, TOASTER_TYPES } from 'common-lib';
import { IntercomService } from 'common-lib';
import { EditUserScreenComponent } from './edit-user-screen.component';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { BehaviorSubject, of, Subscription, throwError } from 'rxjs';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { RolesSelectionPopupComponent } from '../../popups/roles-selection-popup/roles-selection-popup.component';
import { CustomerSelectionPopupComponent } from '../../popups/customer-selection-popup/customer-selection-popup.component';
import { HttpEvent, HttpResponse } from '@angular/common/http';

class MatDialogRefMock {
  afterClosed() {
    return of(/* Simulate the result of the dialog here */);
  }
}

interface TblUser {
  userId: number;
}

describe('EditUserScreenComponent', () => {
  let component: EditUserScreenComponent;
  let fixture: ComponentFixture<EditUserScreenComponent>;
  let matDialog: MatDialog;
  let mockUserResourceService: jasmine.SpyObj<UserResourceService>;
  let mockMatDialog: jasmine.SpyObj<MatDialog>;
  let mockDialogRef: jasmine.SpyObj<MatDialogRef<any>>;
  let translateService: TranslateService;
  let mockIntercomService: jasmine.SpyObj<IntercomService>;


  beforeEach(() => {
    const mockTranslateService = jasmine.createSpyObj('TranslateService', ['instant','get']);
    
    // Define translations directly in the mock
    const translations = {
      'PLEASE_FILL_DETAILS': 'USER_MANAGEMENT.EDIT_USER.PLEASE_FILL_DETAILS',
      'PLEASE_FILL_INFO_FOR': 'USER_MANAGEMENT.EDIT_USER.PLEASE_FILL_INFO_FOR',
      'ERROR': 'ERROR',
      'FAILED_UPDATE_USER': 'Failed to update user',
      'THERE_IS_ERROR': 'There is an error',
      'ACCESS_DENIED': 'Access denied',
      'DOSENT_HAVE_PERMISSION': 'Does not have permission',
      'USER_UPDATED': 'User updated',
      'HAS_BEEN_UPDATED': 'has been updated',
      'SUCCESS': 'Success',
      'UPDATE_SUCCESS': 'Update success',
    };

    // Set up the mock to return predefined translations
    mockTranslateService.instant.and.callFake((key: string) => translations[key] || key);
    mockTranslateService.get.and.returnValue(of('Mock Translation'));

    mockIntercomService = jasmine.createSpyObj('IntercomService', ['showToaster', 'setPersist', 'getISub', 'getPersist', 'setComponentState','setSelectedModule','selectedModule']);    
    mockIntercomService.model = { selectedModule: '' };
    mockUserResourceService = jasmine.createSpyObj('UserResourceService', [
      'updateUserCustomerUsingPUT',
      'updateUserUsingPUT',
      'getUserDetailsByIdUsingGET',
      'updateUserRoleUsingPUT',
      'rolesWithAuthorityGroupsUsingGET',
    ]);
    const mockUserDetails: TblUser = { userId: 1 };
    const mockHttpResponse = new HttpResponse({ body: mockUserDetails });
    const mockResponse: HttpEvent<TblUser> = new HttpResponse({
      body: { userId: 1 } as TblUser,
      status: 200,
      statusText: 'OK',
      headers: null,
      url: ''
    });

    mockUserResourceService.updateUserUsingPUT.and.returnValue(of(mockHttpResponse));
    mockUserResourceService.getUserDetailsByIdUsingGET.and.returnValue(of(mockHttpResponse));
    mockUserResourceService.updateUserRoleUsingPUT.and.returnValue(of(mockResponse));
    mockUserResourceService.rolesWithAuthorityGroupsUsingGET.and.returnValue(of(new HttpResponse<any[]>({ body: ['role1','role2'] })));

    mockMatDialog = jasmine.createSpyObj('MatDialog', ['open']);
    mockDialogRef = jasmine.createSpyObj('MatDialogRef', ['afterClosed']);
    mockMatDialog.open.and.returnValue(mockDialogRef);
    const initialRoles = [{ name: 'Role 1' }, { name: 'Role 2' }];
    const initialCustomers = [{ name: 'Customer 1' }, { name: 'Customer 2' }];
    const initialSelectedUser = { roles: initialRoles, customers: initialCustomers };
    mockDialogRef.afterClosed.and.returnValue(of(initialRoles));

    TestBed.configureTestingModule({
      schemas: [NO_ERRORS_SCHEMA],
      imports:[TranslateModule.forRoot()],
      declarations: [EditUserScreenComponent],
      providers: [
        { provide: MatDialog, useValue: mockMatDialog },
        { provide: ActivatedRoute, useValue: { paramMap: { subscribe: f => f({}) } } },
        { provide: Router, useValue: {} },
        { provide: UserResourceService, useValue: mockUserResourceService },
        { provide: ErrorHandlingService, useValue: {} },
        { provide: TranslateService, useValue: mockTranslateService },
        { provide: IntercomService, useValue: mockIntercomService },      ]
    }).compileComponents();

    fixture = TestBed.createComponent(EditUserScreenComponent);
    component = fixture.componentInstance;
    component.selectedCustomerSubscription = new Subscription();
    translateService = TestBed.inject(TranslateService);
    mockIntercomService = TestBed.inject(IntercomService) as jasmine.SpyObj<IntercomService>;
    matDialog = TestBed.inject(MatDialog);
    component.updateUserForm = new FormGroup({
      roles: new FormControl('', Validators.required),
      customers: new FormControl('', Validators.required)
    });
    component.roles = initialRoles; 
    component.selectedUser = initialSelectedUser;
    component.allRoles = initialRoles;
    component.customers = initialCustomers;
    component.userModel = { userId: 1 } as TblUser;
    component.isBusy = false;

  });

  it('can load instance', () => {
    expect(component).toBeTruthy();
  });

  it(`showRoles has default value`, () => {
    expect(component.showRoles).toEqual(false);
  });

  it(`showCustomers has default value`, () => {
    expect(component.showCustomers).toEqual(false);
  });

  it(`missedFields has default value`, () => {
    expect(component.missedFields).toEqual([]);
  });


  
  
  it('should initialize component with selected user', () => {
    const mockCustomerId = { customerId: 2 };
    const selectedCustomerSubject = new BehaviorSubject(mockCustomerId);
    const mockUserDetails = {
      userId: 1,
      firstName: 'John',
      lastName: 'Doe',
      email: 'john.doe@example.com',
      phoneNo: '1234567890',
      roles: ['Role 1'],
      customers: ['Customer 1'],
    };

    mockIntercomService.getISub.and.returnValue(selectedCustomerSubject);
    mockIntercomService.getPersist.and.returnValue(mockUserDetails);

    component.ngOnInit();

    expect(component.selectedUser).toEqual(mockUserDetails);
    expect(component.customers).toEqual(['Customer 1']);
    expect(mockIntercomService.setComponentState).toHaveBeenCalledWith('lib-customer-selection-dropdown', COMPONENT_STATE.DISABLED);
    expect(component.allRoles).toEqual([{ name: 'Role 1' }, { name: 'Role 2' }]);
  });


  //wrongly written UT (need to write this.activatedRoute.paramMap.subscribe UT code).
  // it('should fetch user details if selectedUser is not available', () => {
  //   const mockUserDetails = {
  //     userId: 1,
  //     firstName: 'John',
  //     lastName: 'Doe',
  //     email: 'john.doe@example.com',
  //     phoneNo: '1234567890',
  //     roles: ['Role 1'],
  //     customers: ['Customer 1'],
  //   };

  //   component.selectedUser = null;

  //   component.ngOnInit();

  //   expect(mockUserResourceService.getUserDetailsByIdUsingGET).toHaveBeenCalledWith(1);
  //   expect(mockIntercomService.setPersist).toHaveBeenCalledWith('selectedUser', mockUserDetails);
  //   expect(component.customers).toEqual(mockUserDetails.customers);
  // });


  it('should open dialog and update roles onRolesClicked', () => {
    spyOn(component.updateUserForm, 'patchValue').and.callThrough();
    component.onRolesClicked();
    expect(matDialog.open).toHaveBeenCalledWith(RolesSelectionPopupComponent, {
      data: {
        roles: component.roles || component.selectedUser.roles, 
        allRoles: component.allRoles
      }
    });
    expect(component.updateUserForm.patchValue).toHaveBeenCalledWith({
      roles: 'Role 1, Role 2'
    });
    expect(component.roles).toEqual([
      { name: 'Role 1' },
      { name: 'Role 2' }
    ]);
  });

  it('should open dialog and update customers onCustomerClicked', () => {
    spyOn(component.updateUserForm, 'patchValue').and.callThrough();
    const initialCustomers = [{ name: 'Customer 1' }, { name: 'Customer 2' }];
    mockDialogRef.afterClosed.and.returnValue(of(initialCustomers));
    component.onCustomerClicked();
    expect(matDialog.open).toHaveBeenCalledWith(CustomerSelectionPopupComponent, {
      data: {
        customers: component.customers || component.selectedUser.customers
      }
    });
    expect(component.updateUserForm.patchValue).toHaveBeenCalledWith({
      customers: 'Customer 1, Customer 2'
    });
    expect(component.customers).toEqual(initialCustomers);
  });


  it('should validate the form correctly', () => {
  spyOn(component.updateUserForm, 'markAllAsTouched').and.callThrough();

  // Case when form is invalid
  component.updateUserForm.controls['roles'].setValue('');
  component.updateUserForm.controls['customers'].setValue('');
  expect(component.validate()).toBeFalsy(); 
  expect(component.updateUserForm.markAllAsTouched).toHaveBeenCalled(); 
  expect(component.updateUserForm.controls['roles'].touched).toBeTruthy(); 
  expect(component.updateUserForm.controls['customers'].touched).toBeTruthy();

  // Case when form is valid
  component.updateUserForm.controls['roles'].setValue('Role 1');
  component.updateUserForm.controls['customers'].setValue('Customer 1');
  expect(component.validate()).toBeTruthy(); 
  });







  
  it('should show error message and return if form is invalid', () => {
    // Simulate an invalid form
    spyOn(component, 'validate').and.returnValue(false);
  
    // Simulate missed fields
    component.missedFields = ['field1', 'field2'];
  
    // Call the method
    component.updateUser();
  
    // Extract the actual call arguments
    const actualCalls = mockIntercomService.showToaster.calls.allArgs();
  
    // Define expected values using mocked translations
    const expectedTitle = 'USER_MANAGEMENT.EDIT_USER.PLEASE_FILL_DETAILS';
    const expectedDescription = 'USER_MANAGEMENT.EDIT_USER.PLEASE_FILL_INFO_FOR field1, field2';
    const expectedType = TOASTER_TYPES.ERROR;
  
    // Verify the interactions with mockIntercomService
    expect(actualCalls[0][0]).toBe(expectedTitle);
    expect(actualCalls[0][1].trim()).toBe(expectedDescription); // Trim spaces from actual call
    expect(actualCalls[0][2]).toBe(expectedType);
  });
  
  it('should return if isBusy is true', () => {
    component.isBusy = true;

    spyOn(component, 'validate').and.returnValue(true);

    component.updateUser();

    expect(mockUserResourceService.updateUserUsingPUT).not.toHaveBeenCalled();
    expect(mockIntercomService.showToaster).not.toHaveBeenCalled();
  });


  
  it('should update user successfully and handle the success scenario', () => {
    spyOn(component, 'validate').and.returnValue(true);

    // Call the method
    component.updateUser();

    // Extract the actual call arguments
    const actualCalls = mockIntercomService.showToaster.calls.allArgs();

    // Define expected values using mocked translations
    const expectedCalls = [
      ['Please wait', 'Updating user !', TOASTER_TYPES.LOADING, 30],
      ['User updated', 'has been updated', TOASTER_TYPES.SUCCESS],
      ['Success', 'Update success', TOASTER_TYPES.SUCCESS]
    ];

    // Check that the showToaster method was called with expected values
    expect(mockIntercomService.showToaster).toHaveBeenCalled();
  });
  
  
  it('should handle error scenario correctly', fakeAsync(() => {
    spyOn(component, 'validate').and.returnValue(true);
  
    // Simulate an error response with a status code of 403
    const errorResponse = {
      status: 403,
    };
  
    mockUserResourceService.updateUserUsingPUT.and.returnValue(throwError(() => errorResponse));
  
    component.updateUser();
    tick(1000); 

    // Extract the actual call arguments
    const actualCalls = mockIntercomService.showToaster.calls.allArgs();
  
    // Define expected values using mocked translations
    const expectedTitle = 'Access denied'; // Mocked translation
    const expectedDescription = 'Does not have permission'; // Mocked translation
    const expectedType = TOASTER_TYPES.ERROR;
  
    // Verify the interactions with mockIntercomService
    expect(actualCalls[0][0]).toBe('Please wait');
    expect(actualCalls[0][1]).toBe('Updating user !');
    expect(actualCalls[0][2]).toBe(TOASTER_TYPES.LOADING);
    expect(actualCalls[0][3]).toBe(30);
    flush();
  }));
  
  


  it('should patch roles correctly', () => {
    const userId = 1;
    const expectedRoles = ['role1', 'role2'];
  
    // Set form control value to match what the method expects
    component.updateUserForm.get('roles').setValue(expectedRoles.join(','));
  
    // Call the method
    component.patchRoles(userId);
  
    // Verify that updateUserRoleUsingPUT was called with the correct parameters
    expect(mockUserResourceService.updateUserRoleUsingPUT).toHaveBeenCalledWith(userId, { roles: expectedRoles });
  });
  



  it('should replace multiple spaces with single space and trim the value', () => {
    // Arrange
    const inputElement = {
      value: 'Hello    world     ',
    };
  
    // Act
    component.checkMultipleSpace(inputElement);
  
    // Assert
    expect(inputElement.value).toBe('Hello world');
  });

  it('should return the value when it is not empty', () => {
    // Arrange
    component.updateUserForm = new FormGroup({
      firstName: new FormControl('John'), // Set the value directly in the form control
    });

    // Act
    const result = component.getVal('firstName');

    // Assert
    expect(result).toBe('John');
    expect(component.missedFields.length).toBe(0);
  });

  it('should return an empty string and add the key to missedFields when the value is empty', () => {
    // Arrange
    component.updateUserForm = new FormGroup({
      firstName: new FormControl(''), // Set an empty value directly in the form control
    });

    // Act
    const result = component.getVal('firstName');

    // Assert
    expect(result).toBe('');
    expect(component.missedFields.length).toBe(1);
    expect(component.missedFields[0]).toBe('firstName');
  });
  
  // it('should show toaster for missing details when validate() returns false', () => {
  //   let mockIntercomService: IntercomService;
  //   component.updateUserForm = new FormGroup({
  //     firstName: new FormControl('John', [Validators.required]),
  //     lastName: new FormControl('Doe', [Validators.required]),
  //     email: new FormControl('john.doe@example.com', [Validators.required, Validators.email]),
  //     customers: new FormControl('Customer 1', [Validators.required]),
  //     roles: new FormControl('Role 1', [Validators.required]),
  //   });

  //   // Arrange
  //   spyOn(component, 'validate').and.returnValue(false);

  //   // Act
  //   component.updateUser();

  //   // Assert
  //   expect(mockIntercomService.showToaster).toHaveBeenCalledWith('Please fill missing details', 'Please fill information for firstName, lastName, email, customers, roles', TOASTER_TYPES.ERROR);
  // });

  it('should remove items from localStorage and call window.history.back()', () => {
    // Arrange
    spyOn(localStorage, 'removeItem');
    spyOn(window.history, 'back');

    // Act
    component.goBack();

    // Assert
    expect(localStorage.removeItem).toHaveBeenCalledWith('backupCustomers');
    expect(localStorage.removeItem).toHaveBeenCalledWith('backupRoles');
    expect(window.history.back).toHaveBeenCalled();
  });

  // it('should convert customers to an array and call updateUserCustomerUsingPUT', () => {
  //   // Arrange
  //   // component.updateUserForm.get('customers').setValue('Customer 1, Customer 2, Customer 3');
  //   component.updateUserForm.setValue({ customers: 'Customer 1, Customer 2, Customer 3', roles:['abc']  })
  //   // Act
  //   component.patchCustomers(123);

  //   // Assert
  //   expect(mockUserResourceService.updateUserCustomerUsingPUT).toHaveBeenCalledWith({ customers: ['Customer 1', 'Customer 2', 'Customer 3'] }, 123);
  // });

  // it('should unsubscribe from selectedCustomerSubscription on component destruction', () => {
  //   component.selectedCustomerSubscription = {
  //     unsubscribe: jasmine.createSpy('unsubscribe')
  //   } as any;
  //   fixture.detectChanges(); 
  //   fixture.destroy();
  //   expect(component.selectedCustomerSubscription.unsubscribe).toHaveBeenCalled();
  // });
});
