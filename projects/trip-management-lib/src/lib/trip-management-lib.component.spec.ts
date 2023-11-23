import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TripManagementLibComponent } from './trip-management-lib.component';

describe('TripManagementLibComponent', () => {
  let component: TripManagementLibComponent;
  let fixture: ComponentFixture<TripManagementLibComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ TripManagementLibComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(TripManagementLibComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
