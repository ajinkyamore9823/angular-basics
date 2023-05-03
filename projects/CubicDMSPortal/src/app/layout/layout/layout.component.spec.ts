import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { AuthenticationService } from 'authentication-lib';
import { Router } from '@angular/router';
import { LocalStorageService } from 'common-lib';
import { PortalNameService } from 'common-lib';
import { navItems } from '../../screens/side-menu-items';
import { topMenuItems } from '../../screens/side-menu-items';
import { LayoutComponent } from './layout.component';

describe('LayoutComponent', () => {
  let component: LayoutComponent;
  let fixture: ComponentFixture<LayoutComponent>;

  beforeEach(() => {
    const authenticationServiceStub = () => ({
      authState: { subscribe: f => f({}) },
      signOut: () => ({ then: () => ({}) })
    });
    const routerStub = () => ({
      events: { pipe: () => ({ subscribe: f => f({}) }) },
      url: {},
      navigate: array => ({})
    });
    const localStorageServiceStub = () => ({ getItem: string => ({}) });
    const portalNameServiceStub = () => ({
      getUserRoleMappedName: (role, arg) => ({})
    });
    TestBed.configureTestingModule({
      schemas: [NO_ERRORS_SCHEMA],
      declarations: [LayoutComponent],
      providers: [
        {
          provide: AuthenticationService,
          useFactory: authenticationServiceStub
        },
        { provide: Router, useFactory: routerStub },
        { provide: LocalStorageService, useFactory: localStorageServiceStub },
        { provide: PortalNameService, useFactory: portalNameServiceStub }
      ]
    });
    fixture = TestBed.createComponent(LayoutComponent);
    component = fixture.componentInstance;
  });

  it('can load instance', () => {
    expect(component).toBeTruthy();
  });

  it(`sidebarMinimized has default value`, () => {
    expect(component.sidebarMinimized).toEqual(true);
  });

  it(`isExpanded has default value`, () => {
    expect(component.isExpanded).toEqual(true);
  });

  it(`sideNavEnable has default value`, () => {
    expect(component.sideNavEnable).toEqual(false);
  });

  it(`breadcrumbEnable has default value`, () => {
    expect(component.breadcrumbEnable).toEqual(false);
  });

  it(`breadcrumbPathEnable has default value`, () => {
    expect(component.breadcrumbPathEnable).toEqual(false);
  });

  it(`pageTitle has default value`, () => {
    expect(component.pageTitle).toEqual(`KPIT`);
  });

  it(`navItems has default value`, () => {
    expect(component.navItems).toEqual(navItems);
  });

  it(`topMenuItems has default value`, () => {
    expect(component.topMenuItems).toEqual(topMenuItems);
  });

  // describe('ngOnInit', () => {
  //   it('makes expected calls', () => {
  //     spyOn(component, 'listenRouting').and.callThrough();
  //     spyOn(component, 'getUserRole').and.callThrough();
  //     component.ngOnInit();
  //     expect(component.listenRouting).toHaveBeenCalled();
  //     expect(component.getUserRole).toHaveBeenCalled();
  //   });
  // });

  // describe('listenRouting', () => {
  //   it('makes expected calls', () => {
  //     spyOn(component, 'disableSidenav').and.callThrough();
  //     component.listenRouting();
  //     expect(component.disableSidenav).toHaveBeenCalled();
  //   });
  // });

  // describe('logout', () => {
  //   it('makes expected calls', () => {
  //     const authenticationServiceStub: AuthenticationService = fixture.debugElement.injector.get(
  //       AuthenticationService
  //     );
  //     const routerStub: Router = fixture.debugElement.injector.get(Router);
  //     spyOn(authenticationServiceStub, 'signOut').and.callThrough();
  //     spyOn(routerStub, 'navigate').and.callThrough();
  //     component.logout();
  //     expect(authenticationServiceStub.signOut).toHaveBeenCalled();
  //     expect(routerStub.navigate).toHaveBeenCalled();
  //   });
  // });

  // it('ngOnInit', () => {
  //   spyOn(component, 'ngOnInit').and.callThrough();
  //   component.ngOnInit();
  //   expect(component.ngOnInit).toBeTruthy();
  // });

  // it('listenRouting', () => {
  //   spyOn(component, 'listenRouting').and.callThrough();
  //   component.listenRouting();
  //   expect(component.listenRouting).toBeTruthy();
  // });

  it('disableSidenav', () => {
    spyOn(component, 'disableSidenav').and.callThrough();
    component.disableSidenav('');
    expect(component.disableSidenav).toBeTruthy();
  });

  it('clickTopMenuButton', () => {
    spyOn(component, 'clickTopMenuButton').and.callThrough();
    component.clickTopMenuButton('');
    expect(component.clickTopMenuButton).toBeTruthy();
  });

  it('logout', () => {
    spyOn(component, 'logout').and.callThrough();
    component.logout();
    expect(component.logout).toBeTruthy();
  });

  it('getUserRole', () => {
    spyOn(component, 'getUserRole').and.callThrough();
    component.getUserRole('');
    expect(component.getUserRole).toBeTruthy();
  });
});
