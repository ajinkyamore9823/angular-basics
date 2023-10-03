import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PackageManagementLibComponent } from './package-management-lib.component';

describe('PackageManagementLibComponent', () => {
  let component: PackageManagementLibComponent;
  let fixture: ComponentFixture<PackageManagementLibComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PackageManagementLibComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PackageManagementLibComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
