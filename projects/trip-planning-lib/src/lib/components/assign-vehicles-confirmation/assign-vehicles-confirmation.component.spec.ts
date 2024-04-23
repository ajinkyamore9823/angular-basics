import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AssignVehiclesConfirmationComponent } from './assign-vehicles-confirmation.component';

describe('AssignVehiclesConfirmationComponent', () => {
  let component: AssignVehiclesConfirmationComponent;
  let fixture: ComponentFixture<AssignVehiclesConfirmationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AssignVehiclesConfirmationComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AssignVehiclesConfirmationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
