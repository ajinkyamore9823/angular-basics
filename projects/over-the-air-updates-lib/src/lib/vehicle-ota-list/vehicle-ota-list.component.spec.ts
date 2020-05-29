import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { VehicleOtaListComponent } from './vehicle-ota-list.component';

describe('VehicleOtaListComponent', () => {
  let component: VehicleOtaListComponent;
  let fixture: ComponentFixture<VehicleOtaListComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ VehicleOtaListComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(VehicleOtaListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
