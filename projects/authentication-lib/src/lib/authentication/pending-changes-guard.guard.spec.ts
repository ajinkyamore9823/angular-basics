import { TestBed, async, inject } from '@angular/core/testing';

import { PendingChangesGuard ,ComponentCanDeactivate} from './pending-changes-guard.guard';

describe('PendingChangesGuardGuard', () => {
  let guard: PendingChangesGuard;
  let component: ComponentCanDeactivate;
  
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [PendingChangesGuard]
    });
    guard = TestBed.inject(PendingChangesGuard);
    component = {
      canDeactivate: jasmine.createSpy('canDeactivate')
    };  
  });

  it('should ...', inject([PendingChangesGuard], (guard: PendingChangesGuard) => {
    expect(guard).toBeTruthy();
  }));

  it('should allow deactivation when there are no pending changes', () => {
    const canDeactivateSpy = jasmine.createSpy('canDeactivate').and.returnValue(false);
    component.canDeactivate = canDeactivateSpy;
  
    const result = guard.canDeactivate(component);
  
    expect(result).toBe(false);
  
    expect(canDeactivateSpy).toHaveBeenCalled();
  });

});
