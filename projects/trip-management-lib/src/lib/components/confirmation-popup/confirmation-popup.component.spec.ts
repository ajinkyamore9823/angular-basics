import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TranslateModule, TranslateLoader, TranslateFakeLoader } from '@ngx-translate/core';

import { ConfirmationPopupComponent } from './confirmation-popup.component';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';

describe('ConfirmationPopupComponent', () => {
  let component: ConfirmationPopupComponent;
  let fixture: ComponentFixture<ConfirmationPopupComponent>;
  let dialogrefMock: jasmine.SpyObj<MatDialogRef<ConfirmationPopupComponent>>

  beforeEach(async () => {
    dialogrefMock = jasmine.createSpyObj('MatDialogRef', ['close']);

    await TestBed.configureTestingModule({
      declarations: [ConfirmationPopupComponent],
      imports: [
        TranslateModule.forRoot({
          loader: { provide: TranslateLoader, useClass: TranslateFakeLoader }
        })
      ],
      providers: [
        { provide: MatDialogRef, useValue: dialogrefMock },
        { provide: MAT_DIALOG_DATA, useValue: {} },
      ]
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ConfirmationPopupComponent);
    component = fixture.componentInstance;
    // debugElement = fixture.debugElement;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should close the dialog when onCancelClicked is triggered', () => {
    component.data = { popupType: 'yourPopupType' };
    component.onCancleClicked();
    expect(dialogrefMock.close).toHaveBeenCalledWith({
      popupType: component.data.popupType,
      action: 'cancel '
    });
  });

  it('should OK the dialog when onBtnClicked is triggered', () => {
    component.data = { popupType: 'yourPopupType' };
    component.onBtnClicked();
    expect(dialogrefMock.close).toHaveBeenCalledWith({
      popupType: component.data.popupType,
      action: 'ok'
    });
  });

  it('should set btnText and cardTitle based on create flag', () => {
    component.data = { create: true };
    component.ngOnInit();
    fixture.detectChanges();
    expect(component.btnText).toEqual('Yes');
    expect(component.cardTitle).toEqual('New Device Group');
  });

  it('should set btnText and cardTitle for edit scenario', () => {
    component.data = { create: false };
    component.ngOnInit();
    fixture.detectChanges();
    expect(component.btnText).toEqual('Save');
    expect(component.cardTitle).toEqual('Edit Device Group');
  });
});
