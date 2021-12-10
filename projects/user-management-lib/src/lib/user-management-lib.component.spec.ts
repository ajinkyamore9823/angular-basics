import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UserManagementLibComponent } from './user-management-lib.component';

describe('UserManagementLibComponent', () => {
  let component: UserManagementLibComponent;
  let fixture: ComponentFixture<UserManagementLibComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ UserManagementLibComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(UserManagementLibComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
