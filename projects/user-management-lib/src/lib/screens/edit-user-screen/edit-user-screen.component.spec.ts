import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditUserScreenComponent } from './edit-user-screen.component';

describe('EditUserScreenComponent', () => {
  let component: EditUserScreenComponent;
  let fixture: ComponentFixture<EditUserScreenComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ EditUserScreenComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(EditUserScreenComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
