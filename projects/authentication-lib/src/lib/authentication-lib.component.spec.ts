import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { AuthenticationLibComponent } from './authentication-lib.component';

describe('AuthenticationLibComponent', () => {
  let component: AuthenticationLibComponent;
  let fixture: ComponentFixture<AuthenticationLibComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ AuthenticationLibComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(AuthenticationLibComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
