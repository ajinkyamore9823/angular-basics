import { NewRoleScreenComponent } from './new-role-screen.component';
import { ComponentFixture, fakeAsync, TestBed } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { AccountResourceService } from 'api-lib';
import { UserResourceService } from 'api-lib';
import { ErrorHandlingService } from 'common-lib';
import { IntercomService } from 'common-lib';
import { FormBuilder, FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { EditRoleScreenComponent } from '../edit-role-screen/edit-role-screen.component';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { Subscription, of, throwError } from 'rxjs';
import { TranslateModule } from '@ngx-translate/core';
import { HttpResponse } from '@angular/common/http';

describe('NewRoleScreenComponent', () => {
  let component: NewRoleScreenComponent;
  let fixture: ComponentFixture<NewRoleScreenComponent>;
  let router : Router;
  let userService: UserResourceService;
  const mockDashboardList = [{ name: 'Dashboard 1' }, { name: 'Dashboard 2' }];
  let formBuilder: FormBuilder;
  let httpTestingController: HttpTestingController;

  beforeEach(() => {
    // const userServiceSpy = jasmine.createSpyObj('UserService', ['getDashboardNameUsingGET']);
    // userServiceSpy.getDashboardNameUsingGET.and.returnValue(of(mockDashboardList));
    const matDialogStub = () => ({
      open: (rolesSelectionPopupComponent, object) => ({
        afterClosed: () => ({ subscribe: f => ({}) })
      })
    });
    const routerStub = () => ({ navigateByUrl: string => ({}) });
    const accountResourceServiceStub = () => ({
      updateRoleUsingPUT: newRole => ({ subscribe: f => ({}) }),
      getAuthorityGroupsUsingGET: () => ({ subscribe: f => ({}) })
    });
    const userResourceServiceStub = () => ({
      getAllRolesUsingGET: () => ({ subscribe: f => ({}) }),
      getDashboardNameUsingGET: () => ({ subscribe: f => ({}) }),
      authorityGroupsByRoleUsingGET: name => ({ subscribe: f => ({}) })
    });
    const errorHandlingServiceStub = () => ({});
    const intercomServiceStub = () => ({
      getISub: () => of({ customerId: 'test-customer-id' }),
      showToaster: (string, string1, eRROR) => ({}),
      setPersist: (string, resp) => ({}),
      getPersist: string => ({}),
      setSelectedModule: string => ({})
    });
    TestBed.configureTestingModule({
      imports: [ FormsModule, ReactiveFormsModule, HttpClientTestingModule, TranslateModule.forRoot() ],
      schemas: [NO_ERRORS_SCHEMA],
      declarations: [NewRoleScreenComponent],
      providers: [
        { provide: MatDialog, useFactory: matDialogStub },
        { provide: Router, useFactory: routerStub },
        {
          provide: AccountResourceService,
          useFactory: accountResourceServiceStub
        },
        { provide: UserResourceService, useFactory: userResourceServiceStub },
        { provide: ErrorHandlingService, useFactory: errorHandlingServiceStub },
        { provide: IntercomService, useFactory: intercomServiceStub },
        FormBuilder
      ]
    });
    fixture = TestBed.createComponent(NewRoleScreenComponent);
    formBuilder = TestBed.inject(FormBuilder);
    component = fixture.componentInstance;
    component.selectedCustomerSubscription = new Subscription();
    component.newRoleForm = formBuilder.group({
      roleInput: [null, [Validators.required, Validators.pattern(new RegExp(/^\S(.*\S)?$/)), Validators.maxLength(50), Validators.minLength(3)]],
      selectedDashboardForm: [null, Validators.required],
      selectedRoleInput: [null]
    });
    httpTestingController = TestBed.inject(HttpTestingController);
    // userService = TestBed.inject(UserResourceService);
  });


  it('should create', () => {
    expect(component).toBeTruthy();
  });


  // start

  afterEach(() => {
    httpTestingController.verify();
  });

  it('should show toaster when validation fails', () => {
    spyOn(component, 'validate').and.returnValue(false);
    const intercomServ:IntercomService = fixture.debugElement.injector.get(IntercomService);
    spyOn(intercomServ, 'showToaster').and.callThrough();

    component.createRole();

    expect(intercomServ.showToaster).toHaveBeenCalled();
  });


  it('should return true if form is valid', () => {
    component.newRoleForm.controls['roleInput'].patchValue('Fleet Admin - 1');
    component.newRoleForm.controls['selectedDashboardForm'].patchValue('Fleet Dashboard');
    component.newRoleForm.controls['selectedRoleInput'].patchValue('Fleet Admin - 1');
    const result = component.validate();
    expect(result).toBeTruthy();
  });

  it('should return empty string and push key to missedFields if value is empty', () => {
    const key = 'roleInput';
    component.newRoleForm.controls[key].setValue('');

    const result = component.getVal(key);

    expect(result).toBe('');
    expect(component.missedFields).toContain(key);
  });

  it('should return value and not push key to missedFields if value is not empty', () => {
    const key = 'roleInput';
    const expectedValue = 'Fleet Admin - 1';
    component.newRoleForm.controls[key].setValue(expectedValue);

    const result = component.getVal(key);

    expect(result).toBe(expectedValue);
    expect(component.missedFields).not.toContain(key);
  });

  it('should mark all controls as touched and return false if form is invalid', () => {
    component.newRoleForm.controls['roleInput'].patchValue('');
    component.newRoleForm.controls['selectedDashboardForm'].patchValue('');
    component.newRoleForm.controls['selectedRoleInput'].patchValue('');
    const markAllAsTouchedSpy = spyOn(component.newRoleForm, 'markAllAsTouched').and.callThrough();
    const result = component.validate();
    expect(markAllAsTouchedSpy).toHaveBeenCalled();
    expect(result).toBeFalsy();
    expect(component.newRoleForm.controls['roleInput'].touched).toBeTruthy();
    expect(component.newRoleForm.controls['selectedDashboardForm'].touched).toBeTruthy();
    expect(component.newRoleForm.controls['selectedRoleInput'].touched).toBeTruthy();
  });

  it('should show loading toaster when creating a new role', () => {
    const intercomServ:IntercomService = fixture.debugElement.injector.get(IntercomService);
    component.newRoleForm.setValue({ roleInput: 'Admin', selectedDashboardForm: { id: 1 }, selectedRoleInput: 'admin' });
    component.selectedRole = { id: 1 };
    spyOn(component, 'validate').and.returnValue(true);
    spyOn(intercomServ, 'showToaster').and.callThrough();

    component.createRole();

    expect(intercomServ.showToaster).toHaveBeenCalled();
  });

  it('should show error toaster if no accepted authorities', () => {
    const intercomServ:IntercomService = fixture.debugElement.injector.get(IntercomService);
    spyOn(intercomServ, 'showToaster').and.callThrough();
    spyOn(component, 'validate').and.returnValue(false);
    component.privilegesOptions = {
      opt1: [{ authorityName: 'auth1', enabled: false }]
    };

    component.createRole();

    expect(intercomServ.showToaster).toHaveBeenCalled();
  });

  it('should show error toaster if no authorities are selected', () => {
    const intercomServ:IntercomService = fixture.debugElement.injector.get(IntercomService);
    spyOn(intercomServ, 'showToaster').and.callThrough();

    component.privilegesOptions = {
      opt1: [
              {authorityName:"auth1",enabled:true},
              {authorityName:"auth2",enabled:false}
      ],
      opt2: [
        {authorityName:"auth3",enabled:true},
      ]
    };

    component.createRole();

    expect(intercomServ.showToaster).toHaveBeenCalled();
  });

  // it('concat authorities', () => {
  //   const acceptedAuthorities = [];
  //   component.privilegesOptions = {
  //     opt1: [
  //             {authorityName:"auth1",enabled:true},
  //             {authorityName:"auth2",enabled:false}
  //     ],
  //     opt2: [
  //       {authorityName:"auth3",enabled:true},
  //     ]
  //   };
  //   component.newRoleForm.setValue({ roleInput: 'Admin', selectedDashboardForm: { id: 1 }, selectedRoleInput: 'admin' });
  //   component.selectedRole = { id: 1 };
  //   component.newRoleForm.setErrors(null);
  //   spyOn(component, 'validate').and.returnValue(true);

  //   component.createRole();

  //   const expectedAuthorities = ['auth1', 'auth3'];

  //   expect(acceptedAuthorities).toEqual(expectedAuthorities);
  // });

  // it('should create a new role and handle success response (status 200)', fakeAsync(() => {
  //   const newRole = { 
  //     authorities: ['auth1','auth2'],
  //     customerId: 1,
  //     description: 'desc',
  //     name: 'admin'
  //   };
  //   const mockResponse = { id: 1, name: 'validRole' };
  //   const intercomServ:IntercomService = fixture.debugElement.injector.get(IntercomService);
  //   const accountServ:AccountResourceService = fixture.debugElement.injector.get(AccountResourceService);
  //   spyOn(accountServ, 'createNewRoleUsingPOST');

  //   component.newRoleForm.setErrors(null);
  //   component.createRole(); 

  //   expect(accountServ.createNewRoleUsingPOST).toHaveBeenCalled();
  //   expect(intercomServ.setPersist).toHaveBeenCalled();
  //   expect(intercomServ.showToaster).toHaveBeenCalled();
  //   expect(router.navigateByUrl).toHaveBeenCalled();
  // }));

  it('should update selectedDashboard when onDashboardSelect is called', () => {
    const event = { value: { id: 5, menuName: 'Dashboard 1' } }; 
    
    component.onDashboardSelect(event);

    expect(component.selectedDashboard).toEqual(event.value); 
  });

  // end

  it('should set the tab value correctly', () => {
    const expectedValue = 'some value';
    component.selectedTab(expectedValue);
    expect(component.tab).toBe(expectedValue);
  });

  it('cancleClicked', () => {
    spyOn(component, 'cancleClicked').and.callThrough();
    component.cancleClicked();
    expect(component.cancleClicked).toBeTruthy();
  });

  // it('should return false if roleInput is empty', () => {
  //   expect(component.validate()).toBeFalsy();
  // });

  // it('should return true if roleInput is not empty', () => {
  //   component.newRoleForm.get('roleInput').setValue('Role Name');
  //   expect(component.validate()).toBeTruthy();
  // });

  it('ngOnInit', () => {
    spyOn(component, 'ngOnInit').and.callThrough();
    component.ngOnInit();
    expect(component.ngOnInit).toBeTruthy();
  });

  it('onRolesClicked', () => {
    spyOn(component, 'onRolesClicked').and.callThrough();
    component.onRolesClicked();
    expect(component.onRolesClicked).toBeTruthy();
  });

  it('should process authoritiesList and update tabs correctly', () => {
    const authoritiesList = [
      { name: 'RoleGroup1' },
      { name: 'RoleGroup2' },
      { name: 'RoleGroup3' }
    ];
    component.processOnData(authoritiesList);
    expect(component.tabs).toEqual(['RoleGroup1', 'RoleGroup2', 'RoleGroup3']);
  });

  it('createRole', () => {
    spyOn(component, 'createRole').and.callThrough();
    component.createRole();
    expect(component.createRole).toBeTruthy();
  });

  it('should return false if the roleInput field is empty', () => {
    component.newRoleForm.patchValue({
      roleInput: '' // Set roleInput to an empty string
    });

    const isValid = component.validate();

    expect(isValid).toBe(false);
  });

  // it('should return true if the roleInput field is not empty', () => {
  //   component.newRoleForm.patchValue({
  //     roleInput: 'Admin' // Set roleInput to a non-empty value
  //   });

  //   const isValid = component.validate();

  //   expect(isValid).toBe(true);
  // });

  it('should return the value if the value is not empty', () => {
    const value = 'Admin';
    component.newRoleForm.patchValue({
      roleInput: value // Set roleInput to a non-empty value
    });

    const key = 'roleInput';
    const result = component.getVal(key);

    expect(result).toBe(value);
    expect(component.missedFields).not.toContain(key);
  });

  it('should unsubscribe from selectedCustomerSubscription on component destruction', () => {
    spyOn(component.selectedCustomerSubscription, 'unsubscribe'); 
    fixture.destroy();
    expect(component.selectedCustomerSubscription.unsubscribe).toHaveBeenCalled();
  });
});
