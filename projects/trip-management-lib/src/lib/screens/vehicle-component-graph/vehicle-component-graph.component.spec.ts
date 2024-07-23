import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VehicleComponentGraphComponent } from './vehicle-component-graph.component';

describe('VehicleComponentGraphComponent', () => {
  let component: VehicleComponentGraphComponent;
  let fixture: ComponentFixture<VehicleComponentGraphComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ VehicleComponentGraphComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(VehicleComponentGraphComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
