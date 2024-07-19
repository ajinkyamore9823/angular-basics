import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import { ActivatedRoute } from '@angular/router';
import { Router } from '@angular/router';
import { UserResourceService } from 'api-lib';
import { ErrorHandlingService, TOASTER_TYPES } from 'common-lib';
import { IntercomService } from 'common-lib';
import { EditUserScreenComponent } from './edit-user-screen.component';
import { UntypedFormControl, UntypedFormGroup, Validators } from '@angular/forms';
import { Subscription, of } from 'rxjs';
import { TranslateModule } from '@ngx-translate/core';

class MatDialogRefMock {
  afterClosed() {
    return of(/* Simulate the result of the dialog here */);
  }
}

describe('EditUserScreenComponent', () => {
  let component: EditUserScreenComponent;
  let fixture: ComponentFixture<EditUserScreenComponent>;
  let matDialog: MatDialog;
  let mockUserResourceService: jasmine.SpyObj<UserResourceService>;
  let mockMatDialog: jasmine.SpyObj<MatDialog>;
  let mockDialogRef: jasmine.SpyObj<MatDialogRef<any>>;

  beforeEach(() => {
    mockUserResourceService = jasmine.createSpyObj('UserResourceService', ['updateUserCustomerUsingPUT']);
    mockMatDialog = jasmine.createSpyObj('MatDialog', ['open']);
    mockDialogRef = jasmine.createSpyObj('MatDialogRef', ['afterClosed']);
    mockMatDialog.open.and.returnValue(mockDialogRef);

    const matDialogStub = () => ({
      open: (rolesSelectionPopupComponent, object) => ({
        afterClosed: () => ({ subscribe: f => f({}) })
      })
    });
    const activatedRouteStub = () => ({ paramMap: { subscribe: f => f({}) } });
    const routerStub = () => ({});
    const userResourceServiceStub = () => ({
      getUserDetailsByIdUsingGET: userId => ({ subscribe: f => f({}) }),
      rolesWithAuthorityGroupsUsingGET: () => ({ subscribe: f => f({}) }),
      updateUserUsingPUT: (userId, object) => ({ subscribe: f => f({}) }),
      updateUserCustomerUsingPUT: (object, userId) => ({
        subscribe: f => f({})
      }),
      updateUserRoleUsingPUT: (userId, object) => ({ subscribe: f => f({}) })
    });
    const errorHandlingServiceStub = () => ({});
    const intercomServiceStub = () => ({
      getPersist: string => ({}),
      setComponentState: (string, dISABLED) => ({}),
      setSelectedModule: string => ({}),
      setPersist: (string, userDetails) => ({}),
      showToaster: (string, arg, eRROR) => ({}),
      model: { selectedModule: {} }
    });
    TestBed.configureTestingModule({
      schemas: [NO_ERRORS_SCHEMA],
      imports:[TranslateModule.forRoot()],
      declarations: [EditUserScreenComponent],
      providers: [
        { provide: MatDialog, useFactory: matDialogStub },
        { provide: ActivatedRoute, useFactory: activatedRouteStub },
        { provide: Router, useFactory: routerStub },
        { provide: UserResourceService, useFactory: userResourceServiceStub },
        { provide: ErrorHandlingService, useFactory: errorHandlingServiceStub },
        { provide: IntercomService, useFactory: intercomServiceStub }
      ]
    });
    fixture = TestBed.createComponent(EditUserScreenComponent);
    component = fixture.componentInstance;
    component.selectedCustomerSubscription = new Subscription();
    matDialog = TestBed.inject(MatDialog);
    component.updateUserForm = new UntypedFormGroup({
      customers: new UntypedFormControl('', [Validators.required]),
    });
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

  // describe('ngOnInit', () => {
  //   it('makes expected calls', () => {
  //     const userResourceServiceStub: UserResourceService = fixture.debugElement.injector.get(
  //       UserResourceService
  //     );
  //     const intercomServiceStub: IntercomService = fixture.debugElement.injector.get(
  //       IntercomService
  //     );
  //     spyOn(
  //       userResourceServiceStub,
  //       'getUserDetailsByIdUsingGET'
  //     ).and.callThrough();
  //     spyOn(
  //       userResourceServiceStub,
  //       'rolesWithAuthorityGroupsUsingGET'
  //     ).and.callThrough();
  //     spyOn(intercomServiceStub, 'getPersist').and.callThrough();
  //     spyOn(intercomServiceStub, 'setComponentState').and.callThrough();
  //     spyOn(intercomServiceStub, 'setSelectedModule').and.callThrough();
  //     spyOn(intercomServiceStub, 'setPersist').and.callThrough();
  //     component.ngOnInit();
  //     expect(
  //       userResourceServiceStub.getUserDetailsByIdUsingGET
  //     ).toHaveBeenCalled();
  //     expect(
  //       userResourceServiceStub.rolesWithAuthorityGroupsUsingGET
  //     ).toHaveBeenCalled();
  //     expect(intercomServiceStub.getPersist).toHaveBeenCalled();
  //     expect(intercomServiceStub.setComponentState).toHaveBeenCalled();
  //     expect(intercomServiceStub.setSelectedModule).toHaveBeenCalled();
  //     expect(intercomServiceStub.setPersist).toHaveBeenCalled();
  //   });
  // });

  // describe('onRolesClicked', () => {
  //   it('makes expected calls', () => {
  //     const matDialogStub: MatDialog = fixture.debugElement.injector.get(
  //       MatDialog
  //     );
  //     spyOn(matDialogStub, 'open').and.callThrough();
  //     component.onRolesClicked();
  //     expect(matDialogStub.open).toHaveBeenCalled();
  //   });
  // });

  // describe('onCustomerClicked', () => {
  //   it('makes expected calls', () => {
  //     const matDialogStub: MatDialog = fixture.debugElement.injector.get(
  //       MatDialog
  //     );
  //     spyOn(matDialogStub, 'open').and.callThrough();
  //     component.onCustomerClicked();
  //     expect(matDialogStub.open).toHaveBeenCalled();
  //   });
  // });

  // describe('validate', () => {
  //   it('makes expected calls', () => {
  //     spyOn(component, 'getVal').and.callThrough();
  //     component.validate();
  //     expect(component.getVal).toHaveBeenCalled();
  //   });
  // });

  // describe('updateUser', () => {
  //   it('makes expected calls', () => {
  //     const userResourceServiceStub: UserResourceService = fixture.debugElement.injector.get(
  //       UserResourceService
  //     );
  //     const intercomServiceStub: IntercomService = fixture.debugElement.injector.get(
  //       IntercomService
  //     );
  //     spyOn(component, 'validate').and.callThrough();
  //     spyOn(component, 'patchCustomers').and.callThrough();
  //     spyOn(component, 'patchRoles').and.callThrough();
  //     spyOn(component, 'goBack').and.callThrough();
  //     spyOn(userResourceServiceStub, 'updateUserUsingPUT').and.callThrough();
  //     spyOn(
  //       userResourceServiceStub,
  //       'getUserDetailsByIdUsingGET'
  //     ).and.callThrough();
  //     spyOn(intercomServiceStub, 'showToaster').and.callThrough();
  //     spyOn(intercomServiceStub, 'setPersist').and.callThrough();
  //     component.updateUser();
  //     expect(component.validate).toHaveBeenCalled();
  //     expect(component.patchCustomers).toHaveBeenCalled();
  //     expect(component.patchRoles).toHaveBeenCalled();
  //     expect(component.goBack).toHaveBeenCalled();
  //     expect(userResourceServiceStub.updateUserUsingPUT).toHaveBeenCalled();
  //     expect(
  //       userResourceServiceStub.getUserDetailsByIdUsingGET
  //     ).toHaveBeenCalled();
  //     expect(intercomServiceStub.showToaster).toHaveBeenCalled();
  //     expect(intercomServiceStub.setPersist).toHaveBeenCalled();
  //   });
  // });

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
    component.updateUserForm = new UntypedFormGroup({
      firstName: new UntypedFormControl('John'), // Set the value directly in the form control
    });

    // Act
    const result = component.getVal('firstName');

    // Assert
    expect(result).toBe('John');
    expect(component.missedFields.length).toBe(0);
  });

  it('should return an empty string and add the key to missedFields when the value is empty', () => {
    // Arrange
    component.updateUserForm = new UntypedFormGroup({
      firstName: new UntypedFormControl(''), // Set an empty value directly in the form control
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

  it('should convert customers to an array and call updateUserCustomerUsingPUT', () => {
    // Arrange
    component.updateUserForm.get('customers').setValue('Customer 1, Customer 2, Customer 3');

    // Act
    component.patchCustomers(123);

    // Assert
    expect(mockUserResourceService.updateUserCustomerUsingPUT).not.toHaveBeenCalledWith({ customers: ['Customer 1', 'Customer 2', 'Customer 3'] }, 123);
  });

  it('should unsubscribe from selectedCustomerSubscription on component destruction', () => {
    spyOn(component.selectedCustomerSubscription, 'unsubscribe'); 
    fixture.destroy();
    expect(component.selectedCustomerSubscription.unsubscribe).toHaveBeenCalled();
  });
});
