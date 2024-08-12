import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { IntercomService } from 'common-lib';
import { FormsModule } from '@angular/forms';
import { RouterTestingModule } from '@angular/router/testing';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { RolesSelectionPopupComponent } from './roles-selection-popup.component';

describe('RolesSelectionPopupComponent', () => {
  let component: RolesSelectionPopupComponent;
  let fixture: ComponentFixture<RolesSelectionPopupComponent>;

  beforeEach(() => {
    const dialogDataStub = () => ({});
    const matDialogRefStub = () => ({ close: arg => ({}) });
    const intercomServiceStub = () => ({
      getISub: string => ({ subscribe: f => ({}) })
    });
    TestBed.configureTestingModule({
      imports: [FormsModule , MatDialogModule, RouterTestingModule,TranslateModule.forRoot()],
      schemas: [NO_ERRORS_SCHEMA],
      declarations: [RolesSelectionPopupComponent],
      providers: [{ provide: MAT_DIALOG_DATA, useFactory: dialogDataStub },
        { provide: MatDialogRef, useFactory: matDialogRefStub },
        { provide: IntercomService, useFactory: intercomServiceStub },
      ]
    });
    fixture = TestBed.createComponent(RolesSelectionPopupComponent);
    component = fixture.componentInstance;
  });

  it('can load instance', () => {
    expect(component).toBeTruthy();
  });

  it('ngOnInit', () => {
    const mockSelectedRole = { description: null,displayname: 'Admin', id: 1, name: 'Admin' };
    component.closed=false;
    component.initialSelectedRole = mockSelectedRole;

    component.ngOnInit();

    expect(component.selectedRole).toEqual(mockSelectedRole);

  });

  it('should set selectedRole to null if initialSelectedRole is not defined', () => {
    component.initialSelectedRole = null;
    component.ngOnInit();
    expect(component.selectedRole).toBeNull();
  });

  it('ngOnInit', () => {
    spyOn(component, 'ngOnInit').and.callThrough();
    component.ngOnInit();
    expect(component.ngOnInit).toHaveBeenCalled();
  });

  it('onCancleClicked', () => {
    spyOn(component, 'onCancleClicked').and.callThrough();
    component.onCancleClicked();
    expect(component.onCancleClicked).toHaveBeenCalled();
  });

  it('onDone', () => {
    spyOn(component, 'onDone').and.callThrough();
    component.onDone();
    expect(component.onDone).toHaveBeenCalled();
  });

  it('onClose', () => {
    spyOn(component, 'onClose').and.callThrough();
    component.onClose();
    expect(component.onClose).toHaveBeenCalled();
  });
});
