import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { MenuService } from './menu.service';
import { AccountResourceService, UserDTO } from 'api-lib';
import { of } from 'rxjs';
import { HttpResponse } from '@angular/common/http';

describe('MenuService', () => {
  let service: MenuService;
  let accountResourceServiceSpy: jasmine.SpyObj<AccountResourceService>;

  beforeEach(() => {
    const spy = jasmine.createSpyObj('AccountResourceService', ['getAccountDetailsUsingGET']);

    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [
        MenuService,
        { provide: AccountResourceService, useValue: spy }
      ]
    });

    service = TestBed.inject(MenuService);
    accountResourceServiceSpy = TestBed.inject(AccountResourceService) as jasmine.SpyObj<AccountResourceService>;
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should initialize clickedMenuItemAuthorities from localStorage', () => {
    const mockAuthorities = ['AUTH1', 'AUTH2'];
    spyOn(localStorage, 'getItem').and.returnValue(JSON.stringify(mockAuthorities));
    service = new MenuService(null, null);
    expect(service.clickedMenuItemAuthorities).toEqual(mockAuthorities);
  });

  it('should return cached menu data if available', (done) => {
    const mockMenuData: UserDTO = {
      email: 'test@example.com',
      login: 'testuser',
      menuGroups: [
        {
          groupName: 'Group 1',
          imageUrl: 'image1.jpg',
          menuGroupId: 1,
          menuItems: [
            { 
              authorities: ['AUTH1'],
              menuId: 1,
              menuName: 'Item 1',
              pathUrl: '/item1'
            },
            { 
              authorities: ['AUTH2'],
              menuId: 2,
              menuName: 'Item 2',
              pathUrl: '/item2'
            }
          ],
          toolTip: 'Group 1 Tooltip'
        }
      ]
    };
    service.serviceMenuData = mockMenuData;

    service.getMenuData().subscribe(result => {
      expect(result).toEqual({
        user: mockMenuData,
        menuData: mockMenuData.menuGroups[0].menuItems
      });
      done();
    });
  });


  it('should set clicked menu item authorities', () => {
    const mockAuthorities = ['AUTH1', 'AUTH2'];
    spyOn(localStorage, 'setItem');

    service.setClickedMenuItemAuthorities(mockAuthorities);

    expect(service.clickedMenuItemAuthorities).toEqual(mockAuthorities);
    expect(localStorage.setItem).toHaveBeenCalledWith('clickedMenuItemAuthorities', JSON.stringify(mockAuthorities));
  });

  it('should get clicked menu item authorities', () => {
    const mockAuthorities = ['AUTH1', 'AUTH2'];
    service.clickedMenuItemAuthorities = mockAuthorities;

    const result = service.getClickedMenuItemAuthorities();

    expect(result).toEqual(mockAuthorities);
  });
  it('should initialize clickedMenuItemAuthorities from localStorage', () => {
    const mockAuthorities = ['AUTH1', 'AUTH2'];
    spyOn(localStorage, 'getItem').and.returnValue(JSON.stringify(mockAuthorities));
    service = new MenuService(null, accountResourceServiceSpy);
    expect(service.clickedMenuItemAuthorities).toEqual(mockAuthorities);
  });

  it('should return cached menu data if available', (done) => {
    const mockMenuData: UserDTO = {
      email: 'test@example.com',
      login: 'testuser',
      menuGroups: [
        {
          groupName: 'Group 1',
          imageUrl: 'image1.jpg',
          menuGroupId: 1,
          menuItems: [
            { 
              authorities: ['AUTH1'],
              menuId: 1,
              menuName: 'Item 1',
              pathUrl: '/item1'
            },
            { 
              authorities: ['AUTH2'],
              menuId: 2,
              menuName: 'Item 2',
              pathUrl: '/item2'
            }
          ],
          toolTip: 'Group 1 Tooltip'
        }
      ]
    };
    service['serviceMenuData'] = mockMenuData;

    service.getMenuData().subscribe(result => {
      expect(result).toEqual({
        user: mockMenuData,
        menuData: mockMenuData.menuGroups[0].menuItems
      });
      done();
    });
  });

  it('should return cached menu data if available', (done) => {
    const mockMenuData: UserDTO = {
      email: 'test@example.com',
      login: 'testuser',
      menuGroups: [
        {
          groupName: 'Group 1',
          imageUrl: 'image1.jpg',
          menuGroupId: 1,
          menuItems: [
            { 
              authorities: ['AUTH1'],
              menuId: 1,
              menuName: 'Item 1',
              pathUrl: '/item1'
            }
          ],
          toolTip: 'Group 1 Tooltip'
        }
      ]
    };
    service['serviceMenuData'] = mockMenuData;

    service.getMenuData().subscribe(result => {
      expect(result.user).toEqual(mockMenuData);
      expect(result.menuData).toEqual(mockMenuData.menuGroups[0].menuItems);
      done();
    });
  });


  it('should set clicked menu item authorities', () => {
    const mockAuthorities = ['AUTH1', 'AUTH2'];
    spyOn(localStorage, 'setItem');
    spyOn(console, 'log');

    service.setClickedMenuItemAuthorities(mockAuthorities);

    expect(service.clickedMenuItemAuthorities).toEqual(mockAuthorities);
    expect(localStorage.setItem).toHaveBeenCalledWith('clickedMenuItemAuthorities', JSON.stringify(mockAuthorities));
    expect(console.log).toHaveBeenCalledWith('Clicked menu item authorities set:', mockAuthorities);
  });

  it('should get clicked menu item authorities', () => {
    const mockAuthorities = ['AUTH1', 'AUTH2'];
    service.clickedMenuItemAuthorities = mockAuthorities;
    spyOn(console, 'log');

    const result = service.getClickedMenuItemAuthorities();

    expect(result).toEqual(mockAuthorities);
    expect(console.log).toHaveBeenCalledWith('Getting clicked menu item authorities:', mockAuthorities);
  });
});