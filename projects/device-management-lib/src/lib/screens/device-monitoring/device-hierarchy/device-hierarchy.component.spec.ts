import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DeviceHierarchyComponent } from './device-hierarchy.component';

describe('DeviceHierarchyComponent', () => {
  let component: DeviceHierarchyComponent;
  let fixture: ComponentFixture<DeviceHierarchyComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ DeviceHierarchyComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(DeviceHierarchyComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
