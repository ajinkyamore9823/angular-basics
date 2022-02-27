import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NewRoleScreenComponent } from './new-role-screen.component';

describe('NewRoleScreenComponent', () => {
  let component: NewRoleScreenComponent;
  let fixture: ComponentFixture<NewRoleScreenComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ NewRoleScreenComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(NewRoleScreenComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
