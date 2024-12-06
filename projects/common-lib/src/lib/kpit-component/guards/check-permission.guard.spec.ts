import { TestBed } from '@angular/core/testing';
import { ActivatedRouteSnapshot, RouterStateSnapshot } from '@angular/router';
import { of } from 'rxjs';
import { CheckPermissionGuard } from './check-permission.guard';
import { UserPermissionService } from '../../services/user-permission.service';

describe('CheckPermissionGuard', () => {
  let guard: CheckPermissionGuard;
  let userPermissionServiceSpy: jasmine.SpyObj<UserPermissionService>;

  beforeEach(() => {
    const spy = jasmine.createSpyObj('UserPermissionService', [
      'checkMenuGroup',
      'checkAuthority',
    ]);

    TestBed.configureTestingModule({
      providers: [
        CheckPermissionGuard,
        { provide: UserPermissionService, useValue: spy },
      ],
    });

    guard = TestBed.inject(CheckPermissionGuard);
    userPermissionServiceSpy = TestBed.inject(UserPermissionService) as jasmine.SpyObj<UserPermissionService>;
  });

  it('should allow access if both menu group and required permission are satisfied', () => {
    let routeSnapshot: ActivatedRouteSnapshot = new ActivatedRouteSnapshot();
    let routerStateSnapshot: RouterStateSnapshot = jasmine.createSpyObj('RouterStateSnapshot', ['toString']);

    routerStateSnapshot.url = '/screens/identity-and-governance/user-details';
    routeSnapshot.data = {requiredPermission:'users:create-user'}

    userPermissionServiceSpy.checkMenuGroup.and.returnValue(true);
    userPermissionServiceSpy.checkAuthority.and.returnValue(true);

    const result = guard.canActivate(routeSnapshot, routerStateSnapshot);

    expect(result).toBe(true);
    expect(userPermissionServiceSpy.checkMenuGroup).toHaveBeenCalledWith('identity-and-governance'); 
    expect(userPermissionServiceSpy.checkAuthority).toHaveBeenCalledWith('users:create-user'); 
  });


   it('should allow access if only menu group is satisfied (no required permission)', () => {
    // Arrange
    const routeSnapshot: ActivatedRouteSnapshot = new ActivatedRouteSnapshot();
    const routerStateSnapshot: RouterStateSnapshot = jasmine.createSpyObj('RouterStateSnapshot', ['toString']);

    userPermissionServiceSpy.checkMenuGroup.and.returnValue(true);

    routerStateSnapshot.url = '/screens/identity-and-governance/user-details';

    // Act
    const result = guard.canActivate(routeSnapshot, routerStateSnapshot);

    // Assert
    expect(result).toBe(true);
    expect(userPermissionServiceSpy.checkMenuGroup).toHaveBeenCalledWith('identity-and-governance');
  });
});
