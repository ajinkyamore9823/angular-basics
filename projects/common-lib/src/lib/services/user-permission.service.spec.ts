import { TestBed } from '@angular/core/testing';
import { UserPermissionService } from './user-permission.service';
import { IntercomService } from './intercom.service';


describe('UserPermissionService', () => {
  let service: UserPermissionService;
  let intercomServiceSpy: jasmine.SpyObj<IntercomService>;

  beforeEach(() => {
    const spy = jasmine.createSpyObj('IntercomService', ['getPersist']);

    TestBed.configureTestingModule({
      providers: [
        UserPermissionService,
        { provide: IntercomService, useValue: spy },
      ],
    });

    service = TestBed.inject(UserPermissionService);
    intercomServiceSpy = TestBed.inject(IntercomService) as jasmine.SpyObj<IntercomService>;

  });

  it('should return true if permission is included in authorities', () => {
    const userData = { authorities: ['permission1', 'permission2', 'permission3'] };
    intercomServiceSpy.getPersist.and.returnValue(userData);
    const result = service.checkAuthority('permission2');
    expect(result).toBe(true);
    expect(intercomServiceSpy.getPersist).toHaveBeenCalledWith('userData');
  });

  it('should return false if permission is not included in authorities', () => {
    const userData = { authorities: ['permission1', 'permission3'] };
    intercomServiceSpy.getPersist.and.returnValue(userData);
    const result = service.checkAuthority('permission2');
    expect(result).toBe(false);
    expect(intercomServiceSpy.getPersist).toHaveBeenCalledWith('userData');
  });
  
  it('should return true if library route is found in menuGroups', () => {
    const userData = {
      menuGroups: [
        { menuItems: [{ pathUrl: '/screens/identity-and-governance/user-details' }] },
      ],
    };
    intercomServiceSpy.getPersist.and.returnValue(userData);
    const result = service.checkMenuGroup('identity-and-governance');
    expect(result).toBe(true);
    expect(intercomServiceSpy.getPersist).toHaveBeenCalledWith('userData');
  });

  it('should return false if library route is not found in menuGroups', () => {
    const userData = {
      menuGroups: [
        { menuItems: [{ pathUrl: '/screens/identity-and-governance/user-details' }] },
      ],
    };
    intercomServiceSpy.getPersist.and.returnValue(userData);
    const result = service.checkMenuGroup('lib3');
    expect(result).toBe(false);
    expect(intercomServiceSpy.getPersist).toHaveBeenCalledWith('userData');
  });
});
