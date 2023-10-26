import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DriverDetailsFeatureTabsComponent } from './driver-details-feature-tabs.component';

describe('DriverDetailsFeatureTabsComponent', () => {
  let component: DriverDetailsFeatureTabsComponent;
  let fixture: ComponentFixture<DriverDetailsFeatureTabsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ DriverDetailsFeatureTabsComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(DriverDetailsFeatureTabsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
