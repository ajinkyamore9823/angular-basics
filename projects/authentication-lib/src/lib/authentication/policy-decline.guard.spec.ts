import { TestBed, inject } from '@angular/core/testing';

import { PolicyDeclineGuard } from './policy-decline.guard';
import { RouterTestingModule } from '@angular/router/testing';
import { LocalStorageService } from 'common-lib';

describe('PolicyDeclineGuard', () => {
    let guard: PolicyDeclineGuard;
    let localStorageService: LocalStorageService;

    beforeEach(async () => {
        TestBed.configureTestingModule({
        imports: [RouterTestingModule],
        providers: [PolicyDeclineGuard]
        });

        guard = TestBed.get(PolicyDeclineGuard);
        localStorageService = TestBed.get(LocalStorageService);
    });

    it('should inject PolicyDeclineGuard', inject([PolicyDeclineGuard], (guard: PolicyDeclineGuard) => {
        expect(guard).toBeTruthy();
    }));

    it('PolicyDeclineGuard should return false when policySet', () => {
        spyOn(localStorageService, 'getItem').and.returnValue('true');
        expect(guard.canActivate(null, null)).toBeFalsy();
    });

    it('PolicyDeclineGuard should return true when policyNotSet', () => {
        spyOn(localStorageService, 'getItem').and.returnValue('false');
        expect(guard.canActivate(null, null)).toBeTruthy();
    });
});
