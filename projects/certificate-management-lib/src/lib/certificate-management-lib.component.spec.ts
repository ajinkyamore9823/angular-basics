import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CertificateManagementLibComponent } from './certificate-management-lib.component';

describe('CertificateManagementLibComponent', () => {
  let component: CertificateManagementLibComponent;
  let fixture: ComponentFixture<CertificateManagementLibComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CertificateManagementLibComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CertificateManagementLibComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
