import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LoginCheckPopupComponent } from './login-check-popup.component';

describe('LoginCheckPopupComponent', () => {
  let component: LoginCheckPopupComponent;
  let fixture: ComponentFixture<LoginCheckPopupComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ LoginCheckPopupComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(LoginCheckPopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
