import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { LocalStorageService } from '../services/local-storage.service';
import { IntercomService } from '../services/intercom.service';
import { ActivatedRoute, Router } from '@angular/router';
import { NavSidebarComponent } from './nav-sidebar.component';
import { MatDialogModule } from '@angular/material/dialog';
import { HttpClientModule } from '@angular/common/http';
import { MenuService } from '../services/menu.service';
import { RouterTestingModule } from '@angular/router/testing';
import { AccountResourceService } from 'api-lib';

describe('NavSidebarComponent', () => {
  let component: NavSidebarComponent;
  let fixture: ComponentFixture<NavSidebarComponent>;
  // let intercomServiceSpy: jasmine.SpyObj<IntercomService>;
  // let router: Router;

  let intercomService: IntercomService;
  let accountResourceService: AccountResourceService;
  let router: Router;
  let menuService: MenuService;
  let activatedRoute: ActivatedRoute;

  beforeEach(() => {
    // const localStorageServiceStub = () => ({ getItem: string => ({}) });
    // const intercomServiceStub = () => ({
    //   getISub: string => ({ subscribe: f => f({}) }),
    //   setPersist: (string, undefined0) => ({})
    // });
    // const routerStub = () => ({ navigate: array => ({}) });
    TestBed.configureTestingModule({
      schemas: [NO_ERRORS_SCHEMA],
      declarations: [NavSidebarComponent],
      imports: [
        MatDialogModule,
        HttpClientModule,
        RouterTestingModule
      ],
      providers: [
        IntercomService,
        AccountResourceService,
        { provide: Router, useClass: class { navigate = jasmine.createSpy('navigate'); } }, // Mock Router
        MenuService,
        { provide: ActivatedRoute, useValue: {} }
      ]
    });

    // Inject the dependencies
    intercomService = TestBed.inject(IntercomService);
    accountResourceService = TestBed.inject(AccountResourceService);
    router = TestBed.inject(Router);
    menuService = TestBed.inject(MenuService);
    activatedRoute = TestBed.inject(ActivatedRoute); // Inject ActivatedRoute

    fixture = TestBed.createComponent(NavSidebarComponent);
    component = fixture.componentInstance;
  });

  // it('can load instance', () => {
  //   expect(component).toBeTruthy();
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
