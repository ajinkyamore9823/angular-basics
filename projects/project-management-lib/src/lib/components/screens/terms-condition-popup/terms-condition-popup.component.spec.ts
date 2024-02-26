import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MatDialogRef, MatDialogModule, MatDialog } from '@angular/material/dialog';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';
import { TermsConditionPopupComponent } from './terms-condition-popup.component';
import { By, DomSanitizer } from '@angular/platform-browser';
import { IntercomService } from 'common-lib';
import { HttpClient } from '@angular/common/http';

describe('TermsConditionPopupComponent', () => {
  let component: TermsConditionPopupComponent;
  let fixture: ComponentFixture<TermsConditionPopupComponent>;
  let dialogRefSpy: jasmine.SpyObj<MatDialogRef<TermsConditionPopupComponent>>;
  beforeEach(async () => {
    dialogRefSpy = jasmine.createSpyObj('MatDialogRef', ['close']);

    await TestBed.configureTestingModule({
      imports: [MatDialogModule, NoopAnimationsModule],
      declarations: [TermsConditionPopupComponent],
      providers: [
        { provide: MatDialogRef, useValue: dialogRefSpy }
      ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(TermsConditionPopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should emit accept event and close dialog on accept', () => {
    spyOn(component.accept, 'emit');

    // Find accept button and trigger click event
    const acceptBtn = fixture.debugElement.query(By.css('.accept-button-selector')); // Replace '.accept-button-selector' with your actual accept button's CSS selector
    acceptBtn.nativeElement.click();

    expect(component.accept.emit).toHaveBeenCalled();
    expect(dialogRefSpy.close).toHaveBeenCalled();
  });

  it('should emit decline event and close dialog on decline', () => {
    spyOn(component.decline, 'emit');

    // Find decline button and trigger click event
    const declineBtn = fixture.debugElement.query(By.css('.decline-button-selector')); // Replace '.decline-button-selector' with your actual decline button's CSS selector
    declineBtn.nativeElement.click();

    expect(component.decline.emit).toHaveBeenCalled();
    expect(dialogRefSpy.close).toHaveBeenCalled();
  });

});
