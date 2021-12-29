import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditRoleScreenComponent } from './edit-role-screen.component';

describe('EditRoleScreenComponent', () => {
  let component: EditRoleScreenComponent;
  let fixture: ComponentFixture<EditRoleScreenComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ EditRoleScreenComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(EditRoleScreenComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
