import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditVehiclesDriverComponent } from './edit-vehicles-driver.component';

describe('EditVehiclesDriverComponent', () => {
  let component: EditVehiclesDriverComponent;
  let fixture: ComponentFixture<EditVehiclesDriverComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ EditVehiclesDriverComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(EditVehiclesDriverComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
