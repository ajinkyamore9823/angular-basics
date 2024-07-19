import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GenerateCertificateComponent } from './generate-certificate.component';
import { ActivatedRoute, ParamMap, Router } from '@angular/router';
import { of } from 'rxjs';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import { TranslateModule } from '@ngx-translate/core';

describe('GenerateCertificateComponent', () => {
  let component: GenerateCertificateComponent;
  let fixture: ComponentFixture<GenerateCertificateComponent>;
  let mockActivatedRoute: Partial<ActivatedRoute>
  let dialogRef: MatDialogRef<any>;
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
      imports:[TranslateModule.forRoot()],
      providers: [
        { provide: Router, useFactory: routerStub },
        { provide: ActivatedRoute, useValue: mockActivatedRoute },
        {
          provide: MatDialog, useValue: dialogRef 
        },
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
   // should initialize with default active slide as 'Root Certificate'
  //  it('should initialize with default active slide as "Root Certificate"', function() {
  //   const component = new GenerateCertificateComponent(null, null);
  //   expect(component.activeSlide).toBe('Root Certificate');
  // });

  // // should update breadcrumb correctly on initialization
  // it('should update breadcrumb correctly on initialization', function() {
  //   const component = new GenerateCertificateComponent(null, null);
  //   expect(component.breadcrumb).toBe('Generate Certificate > Root Certificate');
  // });

  // // should navigate to the correct route when a tab is selected
  // it('should navigate to the correct route when a tab is selected', function() {
  //   const router = jasmine.createSpyObj('Router', ['navigate']);
  //   const component = new GenerateCertificateComponent(null, router);
  //   component.afterTabSelected('Intermediate Certificate');
  //   expect(router.navigate).toHaveBeenCalledWith(['/screens/certificate-management/generate-certificate/Intermediate Certificate']);
  // });

  // // should update activeSlide and breadcrumb when route parameter changes
  // it('should update activeSlide and breadcrumb when route parameter changes', function() {
  //   const route:any= {
  //     paramMap: {
  //       subscribe: (fn) => fn({ get: () => 'Intermediate Certificate' })
  //     }
  //   };
  //   const component = new GenerateCertificateComponent(route, null);
  //   component.ngOnInit();
  //   expect(component.activeSlide).toBe('Intermediate Certificate');
  //   expect(component.breadcrumb).toBe('Generate Certificate > Intermediate Certificate');
  // });

  // // should correctly populate mainContentOptions with tabs
  // it('should correctly populate mainContentOptions with tabs', function() {
  //   const component = new GenerateCertificateComponent(null, null);
  //   expect(component.mainContentOptions.tabs).toEqual(['Root Certificate', 'Intermediate Certificate', 'Default Certificate']);
  // });

  // // should handle scenario where route parameter 'tab' is null or undefined
  // it('should handle scenario where route parameter "tab" is null or undefined', function() {
  //   const route:any = {
  //     paramMap: {
  //       subscribe: (fn) => fn({ get: () => null })
  //     }
  //   };
  //   const component = new GenerateCertificateComponent(route, null);
  //   component.ngOnInit();
  //   expect(component.activeSlide).toBe('Root Certificate');
  //   expect(component.breadcrumb).toBe('Generate Certificate > Root Certificate');
  // });

  // // should handle invalid or unexpected route parameter values gracefully
  // it('should handle invalid or unexpected route parameter values gracefully', function() {
  //   const route:any = {
  //     paramMap: {
  //       subscribe: (fn) => fn({ get: () => 'Invalid Tab' })
  //     }
  //   };
  //   const component = new GenerateCertificateComponent(route, null);
  //   component.ngOnInit();
  //   expect(component.activeSlide).toBe('Invalid Tab');
  //   expect(component.breadcrumb).toBe('Generate Certificate > Invalid Tab');
  // });

  // // should ensure no navigation occurs if afterTabSelected is called with an invalid tab name
  // it('should ensure no navigation occurs if afterTabSelected is called with an invalid tab name', function() {
  //   const router = jasmine.createSpyObj('Router', ['navigate']);
  //   const component = new GenerateCertificateComponent(null, router);
  //   component.afterTabSelected('Invalid Tab');
  //   expect(router.navigate).not.toHaveBeenCalled();
  // });

  // // should handle rapid successive tab changes without errors
  // it('should handle rapid successive tab changes without errors', function() {
  //   const router = jasmine.createSpyObj('Router', ['navigate']);
  //   const component = new GenerateCertificateComponent(null, router);
  //   component.afterTabSelected('Root Certificate');
  //   component.afterTabSelected('Intermediate Certificate');
  //   component.afterTabSelected('Default Certificate');
  //   expect(router.navigate.calls.count()).toBe(3);
  // });

  // // should unsubscribe from routeSubscribe on component destruction
  // it('should unsubscribe from routeSubscribe on component destruction', function() {
  //   const subscription = jasmine.createSpyObj('Subscription', ['unsubscribe']);
  //   const component = new GenerateCertificateComponent(null, null);
  //   component.routeSubscribe = subscription;
  //   component.ngOnDestroy();
  //   expect(subscription.unsubscribe).toHaveBeenCalled();
  // });

  // // should ensure breadcrumb format is consistent across different tabs
  // it('should ensure breadcrumb format is consistent across different tabs', function() {
  //   const route:any = {
  //     paramMap: {
  //       subscribe: (fn) => fn({ get: () => 'Default Certificate' })
  //     }
  //   };
  //   const component = new GenerateCertificateComponent(route, null);
  //   component.ngOnInit();
  //   expect(component.breadcrumb).toBe('Generate Certificate > Default Certificate');
  // });

  // // should verify that the component renders the correct template based on activeSlide
  // it('should verify that the component renders the correct template based on activeSlide', function() {
  //   const fixture = TestBed.createComponent(GenerateCertificateComponent);
  //   const component = fixture.componentInstance;
  //   component.activeSlide = 'Intermediate Certificate';
  //   fixture.detectChanges();
  //   const compiled = fixture.nativeElement;
  //   expect(compiled.querySelector('.active-slide').textContent).toContain('Intermediate Certificate');
  // });

});
