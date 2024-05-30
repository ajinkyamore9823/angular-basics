import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ChangeDriverConfirmationComponent } from './change-driver-confirmation.component';

describe('ChangeDriverConfirmationComponent', () => {
  let component: ChangeDriverConfirmationComponent;
  let fixture: ComponentFixture<ChangeDriverConfirmationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ChangeDriverConfirmationComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ChangeDriverConfirmationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
