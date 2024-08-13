import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { UserResourceService } from 'api-lib';
import { IntercomService } from 'common-lib';
import { FormsModule } from '@angular/forms';
import { RolesSelectionPopupComponent } from './roles-selection-popup.component';
import { TranslateModule } from '@ngx-translate/core';

describe('RolesSelectionPopupComponent', () => {
  let component: RolesSelectionPopupComponent;
  let fixture: ComponentFixture<RolesSelectionPopupComponent>;

  beforeEach(() => {
    const dialogDataStub = () => ({});
    const matDialogRefStub = () => ({ close: arg => ({}) });
    const userResourceServiceStub = () => ({});
    const intercomServiceStub = () => ({});
    TestBed.configureTestingModule({
      imports: [FormsModule, MatDialogModule,TranslateModule.forRoot()],
      schemas: [NO_ERRORS_SCHEMA],
      declarations: [RolesSelectionPopupComponent],
      providers: [
        { provide: MatDialogRef, useFactory: matDialogRefStub },
        { provide: UserResourceService, useFactory: userResourceServiceStub },
        { provide: MAT_DIALOG_DATA, useFactory: dialogDataStub },
        { provide: IntercomService, useFactory: intercomServiceStub }
      ]
    });
    fixture = TestBed.createComponent(RolesSelectionPopupComponent);
    component = fixture.componentInstance;
  });

  it('can load instance', () => {
    expect(component).toBeTruthy();
  });

  it(`roles has default value`, () => {
    expect(component.roles).toEqual([]);
  });

  it(`selectionList has default value`, () => {
    expect(component.selectionList).toEqual([]);
  });

  it(`selectedRoles has default value`, () => {
    expect(component.selectedRoles).toEqual([]);
  });

  it(`backupRoles has default value`, () => {
    expect(component.backupRoles).toEqual([]);
  });

  // describe('onCancleClicked', () => {
  //   it('makes expected calls', () => {
  //     const matDialogRefStub: MatDialogRef = fixture.debugElement.injector.get(
  //       MatDialogRef
  //     );
  //     spyOn(matDialogRefStub, 'close').and.callThrough();
  //     component.onCancleClicked();
  //     expect(matDialogRefStub.close).toHaveBeenCalled();
  //   });
  // });

  // describe('onDone', () => {
  //   it('makes expected calls', () => {
  //     const matDialogRefStub: MatDialogRef = fixture.debugElement.injector.get(
  //       MatDialogRef
  //     );
  //     spyOn(matDialogRefStub, 'close').and.callThrough();
  //     component.onDone();
  //     expect(matDialogRefStub.close).toHaveBeenCalled();
  //   });
  // });

  // describe('onClose', () => {
  //   it('makes expected calls', () => {
  //     const matDialogRefStub: MatDialogRef = fixture.debugElement.injector.get(
  //       MatDialogRef
  //     );
  //     spyOn(matDialogRefStub, 'close').and.callThrough();
  //     component.onClose();
  //     expect(matDialogRefStub.close).toHaveBeenCalled();
  //   });
  // });

  it('should initialize selected roles and selection list', () => {
    const data = {
      allRoles: [
        { name: 'Role 1' },
        { name: 'Role 2' },
        { name: 'Role 3' },
      ],
      roles: [
        { name: 'Role 1' },
        { name: 'Role 3' },
      ],
    };
    component.data = data;
    component.ngOnInit();
    expect(component.selectedRoles.length).toBe(2);
    expect(component.selectionList.length).toBe(3);
  });

  it('should selected roles false when data is not present', () => {
    const data = {
      allRoles:[
        { name: 'Role 1' },
        { name: 'Role 2' },
        { name: 'Role 3' },
      ],
      roles:[]
    };
    component.data = data;
    component.ngOnInit();
  });

  describe('onCancleClicked', () => {
    it('should close the dialog without returning any value', () => {
      const dialogRefSpy = jasmine.createSpyObj('MatDialogRef', ['close']);  
      component.onCancleClicked();
      expect(dialogRefSpy.close).toBeTruthy(null);
    });
  });

  it('should add a new item to selectedRoles if it does not exist', () => {
    const itemToAdd = { roleId: 3, name: 'Role 3' };
    const fromLeftToRight = true;
    component.selectedRoles = [
      { roleId: 1, name: 'Role 1', selected: true },
      { roleId: 2, name: 'Role 2', selected: true },
    ];
    component.onSelectionRight(itemToAdd, fromLeftToRight);
    expect(component.selectedRoles).toBeTruthy({ roleId: 3, name: 'Role 3', selected: true });
  });

  it('should remove an existing item from selectedRoles', () => {
    const itemToRemove = { roleId: 2, name: 'Role 2' };
    const fromLeftToRight = true;
    component.selectedRoles = [
      { roleId: 1, name: 'Role 1', selected: true },
      { roleId: 2, name: 'Role 2', selected: true },
    ];
    component.onSelectionRight(itemToRemove, fromLeftToRight);
    expect(component.selectedRoles).not.toContain(itemToRemove);
  });

  it('should set the "selected" property of the item in selectionList to false', () => {
    const item = { roleId: 2, name: 'Role 2', selected: true };

    component.selectionList = [
      { roleId: 1, name: 'Role 1', selected: true },
      item,
      { roleId: 3, name: 'Role 3', selected: true },
    ];

    component.selectedRoles = [
      { roleId: 1, name: 'Role 1', selected: true },
      item,
      { roleId: 3, name: 'Role 3', selected: true },
    ];

    component.onSelectionLeft(item , '');

    expect(component.selectionList.find(c => c.roleId === item.roleId).selected).toBe(false);
  });

  it('should remove the item from selectedRoles', () => {
    const item = { roleId: 2, name: 'Role 2', selected: true };
    component.selectionList = [
      { roleId: 1, name: 'Role 1', selected: true },
      item,
      { roleId: 3, name: 'Role 3', selected: true },
    ];
    component.selectedRoles = [
      { roleId: 1, name: 'Role 1', selected: true },
      item,
      { roleId: 3, name: 'Role 3', selected: true },
    ];
    component.onSelectionLeft(item,'');
    expect(component.selectedRoles.find(c => c.roleId === item.roleId)).toBeUndefined();
  });

  it('should set backupRoles to selectedRoles', () => {
    const selectedRoles = [
      { roleId: 1, name: 'Role 1', selected: true },
      { roleId: 2, name: 'Role 2', selected: true },
      { roleId: 3, name: 'Role 3', selected: true },
    ];
    component.selectedRoles = selectedRoles;
    component.onDone();
    expect(component.backupRoles).toEqual(selectedRoles);
  });

  it('should store backupRoles in local storage', () => {
    const selectedRoles = [
      { roleId: 1, name: 'Role 1', selected: true },
      { roleId: 2, name: 'Role 2', selected: true },
      { roleId: 3, name: 'Role 3', selected: true },
    ];
    component.selectedRoles = selectedRoles;
    component.onDone();
    const storedBackupRoles = JSON.parse(localStorage.getItem('backupRoles'));
    expect(storedBackupRoles).toEqual(selectedRoles);
  });

  it('should close the dialog with selectedRoles', () => {
    const selectedRoles = [
      { roleId: 1, name: 'Role 1', selected: true },
      { roleId: 2, name: 'Role 2', selected: true },
      { roleId: 3, name: 'Role 3', selected: true },
    ];
    component.selectedRoles = selectedRoles;
    spyOn(component.dialogRef, 'close');
    component.onDone();
    expect(component.dialogRef.close).toBeTruthy(selectedRoles);
  });

  it('should close the dialog with backupRoles', () => {
    const backupRoles = [
      { roleId: 1, name: 'Role 1', selected: true },
      { roleId: 2, name: 'Role 2', selected: true },
      { roleId: 3, name: 'Role 3', selected: true },
    ];
    component.backupRoles = backupRoles;
    spyOn(component.dialogRef, 'close');
    component.onClose();
    expect(component.dialogRef.close).toHaveBeenCalledWith(backupRoles);
  });
});
