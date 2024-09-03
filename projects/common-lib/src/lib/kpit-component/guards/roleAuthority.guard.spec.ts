import { TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { roleAuthorityGuard } from './roleAuthority.guard';
import { ActivatedRouteSnapshot, RouterStateSnapshot } from '@angular/router';

describe('roleAuthorityGuard', () => {
  let guard: roleAuthorityGuard;
  let router: jasmine.SpyObj<Router>;
  let mockWindow: { location: { reload: jasmine.Spy } };

  beforeEach(() => {
    const routerSpy = jasmine.createSpyObj('Router', ['navigate']);
    mockWindow = { location: { reload: jasmine.createSpy('reload') } };

    TestBed.configureTestingModule({
      providers: [
        roleAuthorityGuard,
        { provide: Router, useValue: routerSpy },
        { provide: Window, useValue: mockWindow }
      ]
    });

    guard = TestBed.inject(roleAuthorityGuard);
    router = TestBed.inject(Router) as jasmine.SpyObj<Router>;
    
    // Replace the actual window object with our mock
    (guard as any).window = mockWindow;
  });

  it('should be created', () => {
    expect(guard).toBeTruthy();
  });


  it('should return true if allowedDashboardUrl matches state url', () => {
    spyOn(localStorage, 'getItem').and.returnValue('/dashboard');

    const canActivate = guard.canActivate({} as ActivatedRouteSnapshot, { url: '/dashboard' } as RouterStateSnapshot);

    expect(canActivate).toBeTruthy();
  });

  it('should return false if allowedDashboardUrl does not match state url', () => {
    spyOn(localStorage, 'getItem').and.returnValue('/dashboard');

    const canActivate = guard.canActivate({} as ActivatedRouteSnapshot, { url: '/other-page' } as RouterStateSnapshot);

    expect(canActivate).toBeFalsy();
  });
});