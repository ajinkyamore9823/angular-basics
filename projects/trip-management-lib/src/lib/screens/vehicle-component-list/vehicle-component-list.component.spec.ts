import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VehicleComponentListComponent } from './vehicle-component-list.component';

describe('VehicleComponentListComponent', () => {
  let component: VehicleComponentListComponent;
  let fixture: ComponentFixture<VehicleComponentListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ VehicleComponentListComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(VehicleComponentListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
