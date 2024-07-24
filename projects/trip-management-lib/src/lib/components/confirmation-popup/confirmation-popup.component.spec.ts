import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { ConfirmationPopupComponent } from './confirmation-popup.component';
import { By } from '@angular/platform-browser';
import { DebugElement } from '@angular/core';

describe('ConfirmationPopupComponent', () => {
  let component: ConfirmationPopupComponent;
  let fixture: ComponentFixture<ConfirmationPopupComponent>;
  let dialogRefSpy: jasmine.SpyObj<MatDialogRef<ConfirmationPopupComponent>>;
  let debugElement: DebugElement;

  beforeEach(async () => {
    const dialogRefSpyObj = jasmine.createSpyObj('MatDialogRef',['close']);
    await TestBed.configureTestingModule({
      declarations: [ ConfirmationPopupComponent ],
      providers: [
        { provode: MAT_DIALOG_DATA, useValue: { create: true, popupType: 'test'}},
        { provide: MatDialogRef, useValue: dialogRefSpyObj}
      ]
    })
    .compileComponents();

    dialogRefSpy = TestBed.inject(MatDialogRef) as jasmine.SpyObj<MatDialogRef<ConfirmationPopupComponent>>;
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ConfirmationPopupComponent);
    component = fixture.componentInstance;
    debugElement = fixture.debugElement;
    fixture.detectChanges();
  });

  /*
  // it('should create', () => {
  //   expect(component).toBeTruthy();
  // });
  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should initialize correctly with create data', () => {
    expect(component.btnText).toBe('Yes');
    expect(component.cardTitle).toBe('New Device Group');
  });

  it('should initialize correctly with non-create data', () => {
    component.data.create = false;
    component.ngOnInit();
    expect(component.btnText).toBe('Save');
    expect(component.cardTitle).toBe('Edit Device Group');
  });

  it('should emit onClickYes and close dialog with ok action on button click', () => {
    spyOn(component.onClickYes, 'emit');
    const button = debugElement.query(By.css('button')).nativeElement;
    button.click();
    expect(dialogRefSpy.close).toHaveBeenCalledWith({popupType: 'test', action: 'ok'});
    expect(component.onClickYes.emit).toHaveBeenCalled();
  });

  it('should close dialog with cancel action on cancel button click', () => {
    component.onCancleClicked();
    expect(dialogRefSpy.close).toHaveBeenCalledWith({ popupType: 'test', action: 'cancel'})
  });
  */
});
