import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RemoveConfirmPopupComponent } from './remove-confirm-popup.component';

describe('RemoveConfirmPopupComponent', () => {
  let component: RemoveConfirmPopupComponent;
  let fixture: ComponentFixture<RemoveConfirmPopupComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ RemoveConfirmPopupComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(RemoveConfirmPopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
