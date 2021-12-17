import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditPrivilegesScreenComponent } from './edit-privileges-screen.component';

describe('EditPrivilegesScreenComponent', () => {
  let component: EditPrivilegesScreenComponent;
  let fixture: ComponentFixture<EditPrivilegesScreenComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ EditPrivilegesScreenComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(EditPrivilegesScreenComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
