import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UserDetailsScreenComponent } from './user-details-screen.component';

describe('UserDetailsScreenComponent', () => {
  let component: UserDetailsScreenComponent;
  let fixture: ComponentFixture<UserDetailsScreenComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ UserDetailsScreenComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(UserDetailsScreenComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
