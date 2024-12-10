import { ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';
import { NavSidebarComponent } from './nav-sidebar.component';
import { IntercomService } from '../services/intercom.service';
import { Router } from '@angular/router';
import { MenuService } from '../services/menu.service';
import { of } from 'rxjs';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { CdkAccordion, CdkAccordionModule } from '@angular/cdk/accordion';

describe('NavSidebarComponent', () => {
  let component: NavSidebarComponent;
  let fixture: ComponentFixture<NavSidebarComponent>;
  let intercomServiceMock: jasmine.SpyObj<IntercomService>;
  let routerMock: jasmine.SpyObj<Router>;
  let menuServiceMock: jasmine.SpyObj<MenuService>;

  beforeEach(async () => {
    intercomServiceMock = jasmine.createSpyObj('IntercomService', ['setPersist']);
    routerMock = jasmine.createSpyObj('Router', ['isActive']);
    menuServiceMock = jasmine.createSpyObj('MenuService', ['getMenuData', 'setClickedMenuItemAuthorities', 'getClickedMenuItemAuthorities']);

    await TestBed.configureTestingModule({
      declarations: [NavSidebarComponent],
      imports: [CdkAccordionModule], 
      providers: [
        { provide: IntercomService, useValue: intercomServiceMock },
        { provide: Router, useValue: routerMock },
        { provide: MenuService, useValue: menuServiceMock }
      ],
      schemas: [NO_ERRORS_SCHEMA]
    }).compileComponents();

    fixture = TestBed.createComponent(NavSidebarComponent);
    component = fixture.componentInstance;
    menuServiceMock.getMenuData.and.returnValue(of({}));
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('ngOnInit', () => {
    it('should call getMenuData and populate navItems', fakeAsync(() => {
      const mockMenuData = {
        user: {
          menuGroups: [
            {
              menuGroupId: 'group1',
              toolTip: 'Group 1',
              imageUrl: 'image1.png',
              groupName: 'Group 1',
              menuItems: [
                { menuId: 'item1', menuName: 'Item 1', pathUrl: '/item1', authorities: ['ADMIN'] }
              ]
            }
          ]
        }
      };

      menuServiceMock.getMenuData.and.returnValue(of(mockMenuData));

      component.ngOnInit();
      tick();

      expect(menuServiceMock.getMenuData).toHaveBeenCalled();
      expect(component.navItems.length).toBe(1);
      expect(component.navItems[0].mode).toBe('group1');
      expect(component.navItems[0].children.length).toBe(1);
    }));

    it('should handle empty or invalid menu data', fakeAsync(() => {
      menuServiceMock.getMenuData.and.returnValue(of({}));

      component.ngOnInit();
      tick();

      expect(component.navItems.length).toBe(0);
    }));
  });

  describe('populateNavItems', () => {
    it('should populate navItems correctly', () => {
      const mockMenuGroups = [
        {
          menuGroupId: 'group1',
          toolTip: 'Group 1',
          imageUrl: 'image1.png',
          groupName: 'Group 1',
          menuItems: [
            { menuId: 'item1', menuName: 'Item 1', pathUrl: '/item1', authorities: ['ADMIN'] }
          ]
        }
      ];

      component.populateNavItems(mockMenuGroups);

      expect(component.navItems.length).toBe(1);
      expect(component.navItems[0].mode).toBe('group1');
      expect(component.navItems[0].children.length).toBe(1);
    });

    it('should handle invalid menu groups', () => {
      spyOn(console, 'error');
      component.populateNavItems(null);
      expect(console.error).toHaveBeenCalledWith('Invalid or empty menu groups.');
      expect(component.navItems.length).toBe(0);
    });

    it('should handle invalid menu items', () => {
      spyOn(console, 'error');
      const invalidMenuGroups = [{ menuGroupId: 'group1', menuItems: null }];
      component.populateNavItems(invalidMenuGroups);
      // expect(console.error).toHaveBeenCalledWith('Invalid or empty menu items for group:', jasmine.any(Object));
      expect(component.navItems.length).toBe(0);
    });
  });

  describe('checkLocalStorage', () => {
    it('should clear localStorage and set clicked menu item authorities', () => {
      const mockItem = { authorities: ['ADMIN'] };
      component.checkLocalStorage(mockItem);

      expect(intercomServiceMock.setPersist).toHaveBeenCalledWith('selectedDevice', undefined);
      expect(intercomServiceMock.setPersist).toHaveBeenCalledWith('selectionCustomer', undefined);
      expect(menuServiceMock.setClickedMenuItemAuthorities).toHaveBeenCalledWith(['ADMIN']);
      expect(menuServiceMock.getClickedMenuItemAuthorities).toHaveBeenCalled();
    });
  });

  describe('isActiveGroup', () => {
    it('should return true if any child link is active', () => {
      const mockGroup = {
        children: [
          { link: '/active' },
          { link: '/inactive' }
        ]
      };
      routerMock.isActive.and.callFake((url) => url === '/active');

      expect(component.isActiveGroup(mockGroup)).toBeTruthy();
      expect(routerMock.isActive).toHaveBeenCalledWith('/active', false);
      expect(routerMock.isActive).toHaveBeenCalledWith('/active', false);
    });

    it('should return false if no child link is active', () => {
      const mockGroup = {
        children: [
          { link: '/inactive1' },
          { link: '/inactive2' }
        ]
      };
      routerMock.isActive.and.returnValue(false);

      expect(component.isActiveGroup(mockGroup)).toBeFalsy();
    });
  });

  describe('showMenu', () => {
    it('should toggle showMenu for the specified node', () => {
      component.navItems = [
        { mode: 'item1', showMenu: false },
        { mode: 'item2', showMenu: false }
      ];

      component.showMenu('item1');
      expect(component.navItems[0].showMenu).toBeTruthy();
      expect(component.navItems[1].showMenu).toBeFalsy();

      component.showMenu('item1');
      expect(component.navItems[0].showMenu).toBeFalsy();
    });
  });

  describe('hideMenu', () => {
    it('should set showMenu to false for the specified node', () => {
      component.navItems = [
        { mode: 'item1', showMenu: true },
        { mode: 'item2', showMenu: true }
      ];

      component.hideMenu('item1');
      expect(component.navItems[0].showMenu).toBeFalsy();
      expect(component.navItems[1].showMenu).toBeTruthy();
    });
  });

  describe('openSideBar', () => {
    it('should set openSidebarBool to true', () => {
      component.openSidebarBool = false;
      component.openSideBar();
      expect(component.openSidebarBool).toBeTruthy();
    });
  });

  describe('closeSideBar', () => {
    it('should set openSidebarBool to false', () => {
      component.openSidebarBool = true;
      component.closeSideBar();
      expect(component.openSidebarBool).toBeFalsy();
    });
  });
});