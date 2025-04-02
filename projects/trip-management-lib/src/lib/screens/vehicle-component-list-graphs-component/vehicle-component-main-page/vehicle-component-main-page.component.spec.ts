import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VehicleComponentMainPageComponent } from './vehicle-component-main-page.component';

describe('VehicleComponentMainPageComponent', () => {
  let component: VehicleComponentMainPageComponent;
  let fixture: ComponentFixture<VehicleComponentMainPageComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [VehicleComponentMainPageComponent]
    });
    fixture = TestBed.createComponent(VehicleComponentMainPageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
