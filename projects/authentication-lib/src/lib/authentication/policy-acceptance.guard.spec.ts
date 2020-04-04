import { TestBed, inject } from '@angular/core/testing';

import { PolicyAcceptanceGuard } from './policy-acceptance.guard';
import { RouterTestingModule } from '@angular/router/testing';
import { LocalStorageService } from 'common-lib';

describe('PolicyAcceptanceGuard', () => {
    let guard: PolicyAcceptanceGuard;
    let localStorageService: LocalStorageService;

    beforeEach(async () => {
        TestBed.configureTestingModule({
        imports: [RouterTestingModule],
        providers: [PolicyAcceptanceGuard]
        });

        guard = TestBed.get(PolicyAcceptanceGuard);
        localStorageService = TestBed.get(LocalStorageService);
    });

    it('should inject PolicyAcceptanceGuard', inject([PolicyAcceptanceGuard], (guard: PolicyAcceptanceGuard) => {
        spyOn(localStorageService, 'getItem').and.returnValue('false');
        expect(guard).toBeTruthy();
    }));

    it('PolicyAcceptanceGuard should return true when policySet', () => {
        spyOn(localStorageService, 'getItem').and.returnValue('true');
        expect(guard.canActivate(null, null)).toBeTruthy();
    });

    it('PolicyDeclineGuard should return true when policyNotSet', () => {
        spyOn(localStorageService, 'getItem').and.returnValue('false');
        expect(guard.canActivate(null, null)).toBeTruthy();
    });
});
