import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VehiclesUsedScreenComponent } from './vehicles-used-screen.component';

describe('VehiclesUsedScreenComponent', () => {
  let component: VehiclesUsedScreenComponent;
  let fixture: ComponentFixture<VehiclesUsedScreenComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ VehiclesUsedScreenComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(VehiclesUsedScreenComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
