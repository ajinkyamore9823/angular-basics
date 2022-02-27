import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RolePrivilegesScreenComponent } from './role-privileges-screen.component';

describe('RolePrivilegesScreenComponent', () => {
  let component: RolePrivilegesScreenComponent;
  let fixture: ComponentFixture<RolePrivilegesScreenComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ RolePrivilegesScreenComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(RolePrivilegesScreenComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
