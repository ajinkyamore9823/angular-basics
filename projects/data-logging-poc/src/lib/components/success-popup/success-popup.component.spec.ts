import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { SuccessPopupComponent } from './success-popup.component';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { AssetUrlPipe } from '../../pipes/asseturl.pipe';

fdescribe('SuccessPopupComponent', () => {
  let component: SuccessPopupComponent;
  let fixture: ComponentFixture<SuccessPopupComponent>;
  let dialogrefMock: jasmine.SpyObj< MatDialogRef<SuccessPopupComponent>>
  beforeEach(async () => {
    dialogrefMock= jasmine.createSpyObj('MatDialogRef',['close'])
    await TestBed.configureTestingModule({
      declarations: [ SuccessPopupComponent,AssetUrlPipe ],
      providers: [
        TranslateService,
        {provide:MatDialogRef, useValue:{}},
        {provide:MAT_DIALOG_DATA, useValue:{}},
        {provide:MatDialogRef, useValue:dialogrefMock},
    ], imports: [
      TranslateModule.forRoot()
    ],
    
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SuccessPopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should check  when onCancleClicked, dialogRef needs to close', () => {
  
    component.onCancleClicked();
    fixture.detectChanges();
    expect(dialogrefMock.close).toHaveBeenCalledWith(null);
   });

   it('should check  when onBtnClicked, dialogRef needs to close with True', () => {
  
    component.onBtnClicked();
    fixture.detectChanges();
    expect(dialogrefMock.close).toHaveBeenCalledWith(true);
   });
});
