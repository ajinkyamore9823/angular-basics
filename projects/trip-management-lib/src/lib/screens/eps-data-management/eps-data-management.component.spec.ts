import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EpsDataManagementComponent } from './eps-data-management.component';

describe('EpsDataManagementComponent', () => {
  let component: EpsDataManagementComponent;
  let fixture: ComponentFixture<EpsDataManagementComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ EpsDataManagementComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(EpsDataManagementComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
