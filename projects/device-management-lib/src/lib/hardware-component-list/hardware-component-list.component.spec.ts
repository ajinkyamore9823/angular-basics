import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HardwareComponentListComponent } from './hardware-component-list.component';

describe('HardwareComponentListComponent', () => {
  let component: HardwareComponentListComponent;
  let fixture: ComponentFixture<HardwareComponentListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ HardwareComponentListComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(HardwareComponentListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
