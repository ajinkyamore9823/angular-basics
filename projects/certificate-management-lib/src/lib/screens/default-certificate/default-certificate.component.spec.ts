import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DefaultCertificateComponent } from './default-certificate.component';

describe('DefaultCertificateComponent', () => {
  let component: DefaultCertificateComponent;
  let fixture: ComponentFixture<DefaultCertificateComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ DefaultCertificateComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(DefaultCertificateComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
