import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { LocalStorageService } from '../services/local-storage.service';
import { IntercomService } from '../services/intercom.service';
import { Router } from '@angular/router';
import { NavSidebarComponent } from './nav-sidebar.component';

describe('NavSidebarComponent', () => {
  let component: NavSidebarComponent;
  let fixture: ComponentFixture<NavSidebarComponent>;
  let intercomServiceSpy: jasmine.SpyObj<IntercomService>;
  let router: Router;

  beforeEach(() => {
    const localStorageServiceStub = () => ({ getItem: string => ({}) });
    const intercomServiceStub = () => ({
      getISub: string => ({ subscribe: f => f({}) }),
      setPersist: (string, undefined0) => ({})
    });
    const routerStub = () => ({ navigate: array => ({}) });
    TestBed.configureTestingModule({
      schemas: [NO_ERRORS_SCHEMA],
      declarations: [NavSidebarComponent],
      providers: [
        { provide: LocalStorageService, useFactory: localStorageServiceStub },
        { provide: IntercomService, useFactory: intercomServiceStub },
        { provide: Router, useFactory: routerStub }
      ]
    });
    fixture = TestBed.createComponent(NavSidebarComponent);
    component = fixture.componentInstance;
  });

  // it('can load instance', () => {
  //   expect(component).toBeTruthy();
  // });

  // it(`children has default value`, () => {
  //   expect(component.children).toEqual([]);
  // });

  // it(`navItems has default value`, () => {
  //   expect(component.navItems).toEqual([, , , , , ,]);
  // });

  // describe('ngOnInit', () => {
  //   it('makes expected calls', () => {
  //     const localStorageServiceStub: LocalStorageService = fixture.debugElement.injector.get(
  //       LocalStorageService
  //     );
  //     const intercomServiceStub: IntercomService = fixture.debugElement.injector.get(
  //       IntercomService
  //     );
  //     spyOn(localStorageServiceStub, 'getItem').and.callThrough();
  //     spyOn(intercomServiceStub, 'getISub').and.callThrough();
  //     component.ngOnInit();
  //     expect(localStorageServiceStub.getItem).toHaveBeenCalled();
  //     expect(intercomServiceStub.getISub).toHaveBeenCalled();
  //   });
  // });

  // it('should set the corresponding showMenu to true and others to false', () => {
  //   // Create a sample navItems array for testing
    
  //   // Call the method with a specific node ('user-mgmt')
  //   component.showMenu('user-mgmt');

  //   // Assert that the corresponding item.showMenu is set to true
  //   expect(component.navItems[0].showMenu).toBeFalsy();
  //   expect(component.navItems[1].showMenu).toBeTruthy();
  //   expect(component.navItems[2].showMenu).toBeFalsy();
  // });

});
