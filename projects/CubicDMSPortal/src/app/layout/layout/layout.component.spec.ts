import { TestBed, async, ComponentFixture } from '@angular/core/testing';
import { RouterTestingModule } from '@angular/router/testing';
import { LayoutComponent } from './layout.component';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { TranslateService } from '@ngx-translate/core';
import { RouterEventsService, CommonLibModule, LocalStorageService } from 'common-lib';
import { NgxPermissionsModule, NgxPermissionsStore, NgxRolesStore, NgxPermissionsConfigurationStore } from 'ngx-permissions';
import { DebugElement } from '@angular/core';
import { PolicyLibModule, PoliciesService } from 'policy-lib';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { AuthState, AuthenticationService } from 'authentication-lib';
import { of } from 'rxjs';
import { Router, NavigationEnd } from '@angular/router';

class MockAuthService {
    authState = of({ fleetOperatorId: 'sdferfer' } as AuthState);

    signOut() {
        return Promise.resolve({ success: 's' });
    }
}

const mockRouter = {
    navigate: jasmine.createSpy('navigate'),
    navigated: true,
    events: of([new NavigationEnd(0, '/screens/policy-decline', '/screens/policy-decline')]),
    url: '/screens/policy-decline'
};

class MockPoliciesService {
    logoutChange = of({ success: 's' });
    toggleChange = of(true);
    fetchLanguage() {
        return of({
            languages: [{
                countryName: 'United Kingdom',
                countryCode: 'GB',
                iconCode: 'flag-icon-gb',
                language: 'English'
              }]});
    }
    getJSONPolices() {
        return of({
            policies: [
              {
                policyId: 3434,
                policySet: false,
                policyHeader: 'EULA Privacy Policy',
                policyBody: 'KPIT values the privacy and security',
                policyCheckTitle: ' I am accepting Terms & Conditions: '
              }],
              cookies: {
                id: 11,
                cookiesHeader: 'COOKIES POLICY',
                cookiePolicySet: false,
                cookiesType: [{
                    cookiesTitle: 'ESSENTIAL COOKIES',
                    subCookies: [{
                        subCookiesId: 11123,
                        subCookiesTitle: 'Strictly Necessary Cookie One',
                        description: ' There are many variations',
                        subCookiesChecked: true
                      }, ]}]}});
    }

    showPolicy() {}
}

describe('LayoutComponent', () => {

    let http: HttpTestingController;
    let component: LayoutComponent;
    let fixture: ComponentFixture<LayoutComponent>;
    let debugEl: DebugElement;
    let localStorageService: LocalStorageService;

    beforeEach(async(() => {
        TestBed.configureTestingModule({
        imports: [
            RouterTestingModule,
            HttpClientTestingModule,
            NgxPermissionsModule.forRoot(),
            PolicyLibModule,
            CommonLibModule,
            BrowserAnimationsModule
        ],
        providers: [TranslateService, NgxPermissionsStore, NgxRolesStore, NgxPermissionsConfigurationStore, RouterEventsService,
            { provide: AuthenticationService, useClass: MockAuthService },
            { provide: Router, useValue: mockRouter },
            { provide: PoliciesService, useClass: MockPoliciesService}
        ],
        declarations: [
            LayoutComponent
        ],
        }).compileComponents();
        http = TestBed.get(HttpTestingController);
        fixture = TestBed.createComponent(LayoutComponent);
        component = fixture.componentInstance;
        localStorageService = TestBed.get(LocalStorageService);
        spyOn(localStorageService, 'getItem').and.returnValue('false');
        debugEl = fixture.debugElement;
        fixture.detectChanges();
    }));

    it('should create', () => {
        expect(component).toBeTruthy();
    });

    it('should navigateToMyProfile', () => {
        component.userRole = 'FLEET ADMIN';
        component.navigateToMyProfile();
        expect(mockRouter.navigate).toHaveBeenCalled();
    });

    it('should acceptEvent', () => {
        component.acceptEvent('e');
        expect(mockRouter.navigate).toHaveBeenCalledWith(['/screens']);
    });

    it('should declineEvent', () => {
        component.declineEvent();
        expect(mockRouter.navigate).toHaveBeenCalledWith(['/screens/policy-decline']);
    });

    it('should disableSidenav', () => {
        component.disableSidenav('/screens/policy-acceptance');
        expect(component.sideNavEnable).toBeFalsy();
        component.disableSidenav('/screens/triplist/trip-detail');
        expect(component.isExpanded).toBeFalsy();
        component.disableSidenav('/screens/policy-accepte1');
        expect(component.sideNavEnable).toBeTruthy();
    });

    it('should clickTopMenuButton', () => {
        spyOn(component, 'logout');
        component.clickTopMenuButton('sign_out');
        expect(component.logout).toHaveBeenCalled();
        spyOn(component, 'navigateToMyProfile');
        component.clickTopMenuButton('profile');
        expect(component.navigateToMyProfile).toHaveBeenCalled();
    });
});
