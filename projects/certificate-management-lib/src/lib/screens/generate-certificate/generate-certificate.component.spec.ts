import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GenerateCertificateComponent } from './generate-certificate.component';
import { ActivatedRoute, ParamMap, Router } from '@angular/router';
import { of } from 'rxjs';

describe('GenerateCertificateComponent', () => {
  let component: GenerateCertificateComponent;
  let fixture: ComponentFixture<GenerateCertificateComponent>;
  let mockActivatedRoute: Partial<ActivatedRoute>

  beforeEach(async () => {
    mockActivatedRoute = {
      paramMap: of({
        get: (key: string) => {
          return key === 'tab' ? 'selectedTabValue' : null;
        }
      } as ParamMap)
    };
    const routerStub = () => ({
      navigate: array => ({}),
      navigateByUrl: string => ({})
    });
    await TestBed.configureTestingModule({
      declarations: [ GenerateCertificateComponent ],
      providers: [
        { provide: Router, useFactory: routerStub },
        { provide: ActivatedRoute, useValue: mockActivatedRoute },
      ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(GenerateCertificateComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
