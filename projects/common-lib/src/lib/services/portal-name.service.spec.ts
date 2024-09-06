import { TestBed } from '@angular/core/testing';
import { PortalNameService, PortalName, Roles } from './portal-name.service';
import { PioneerUser } from '../kpit-component/enums/pioneer-user.enum';

describe('PortalNameService', () => {
  let service: PortalNameService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [PortalNameService]
    });
    service = TestBed.inject(PortalNameService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  describe('getPortalName', () => {
    it('should return PioneerPortal when localStorage has "Pioneer"', () => {
      spyOn(localStorage, 'getItem').and.returnValue('Pioneer');
      expect(PortalNameService.getPortalName()).toBe(PortalName.PioneerPortal);
    });

    it('should return FleetPortal when localStorage has "Fleet"', () => {
      spyOn(localStorage, 'getItem').and.returnValue('Fleet');
      expect(PortalNameService.getPortalName()).toBe(PortalName.FleetPortal);
    });

    it('should return null for any other value', () => {
      spyOn(localStorage, 'getItem').and.returnValue('Other');
      expect(PortalNameService.getPortalName()).toBeNull();
    });
  });

  describe('isPioneerPortal', () => {
    it('should return true when localStorage has "Pioneer"', () => {
      spyOn(localStorage, 'getItem').and.returnValue('Pioneer');
      expect(service.isPioneerPortal()).toBeTruthy();
    });

    it('should return false when localStorage does not have "Pioneer"', () => {
      spyOn(localStorage, 'getItem').and.returnValue('Fleet');
      expect(service.isPioneerPortal()).toBeFalsy();
    });
  });

  describe('isFleetPortal', () => {
    it('should return true when localStorage has "Fleet"', () => {
      spyOn(localStorage, 'getItem').and.returnValue('Fleet');
      expect(service.isFleetPortal()).toBeTruthy();
    });

    it('should return false when localStorage does not have "Fleet"', () => {
      spyOn(localStorage, 'getItem').and.returnValue('Pioneer');
      expect(service.isFleetPortal()).toBeFalsy();
    });
  });

  describe('getUserRoleMappedName', () => {
    it('should return SYSTEM_ADMIN for Pioneer portal', () => {
      spyOn(service, 'isPioneerPortal').and.returnValue(true);
      expect(service.getUserRoleMappedName(PioneerUser.SYSTEM_ADMIN)).toBe(Roles.SYSTEM_ADMIN);
    });

    it('should return FLEET_ADMIN for Fleet portal', () => {
      spyOn(service, 'isPioneerPortal').and.returnValue(false);
      spyOn(service, 'isFleetPortal').and.returnValue(true);
      expect(service.getUserRoleMappedName(PioneerUser.SYSTEM_ADMIN)).toBe(Roles.FLEET_ADMIN);
    });

    it('should return ACCOUNT_MANAGER for Pioneer portal', () => {
      spyOn(service, 'isPioneerPortal').and.returnValue(true);
      expect(service.getUserRoleMappedName(PioneerUser.ACCOUNT_MANAGER)).toBe(Roles.ACCOUNT_MANAGER);
    });

    it('should return FLEET_MANAGER for Fleet portal', () => {
      spyOn(service, 'isPioneerPortal').and.returnValue(false);
      spyOn(service, 'isFleetPortal').and.returnValue(true);
      expect(service.getUserRoleMappedName(PioneerUser.ACCOUNT_MANAGER)).toBe(Roles.FLEET_MANAGER);
    });

    it('should return DATA_SCIENTIST for both portals', () => {
      expect(service.getUserRoleMappedName(PioneerUser.DATA_SCIENTIST)).toBe(Roles.DATA_SCIENTIST);
    });

    it('should return the input role for unknown roles', () => {
      const unknownRole = 'UNKNOWN_ROLE';
      expect(service.getUserRoleMappedName(unknownRole)).toBe(unknownRole);
    });

    it('should remove underscores when requested', () => {
      spyOn(service, 'removeUnderscores').and.callThrough();
      service.getUserRoleMappedName(Roles.AFTER_SALES_MANAGER, true);
      expect(service.removeUnderscores).toHaveBeenCalled();
    });
  });

  describe('removeUnderscores', () => {
    it('should replace underscores with spaces', () => {
      expect(service.removeUnderscores('AFTER_SALES_MANAGER')).toBe('AFTER SALES MANAGER');
    });

    it('should return an empty string for null input', () => {
      expect(service.removeUnderscores(null)).toBe('');
    });

    it('should return an empty string for undefined input', () => {
      expect(service.removeUnderscores(undefined)).toBe('');
    });
  });
});