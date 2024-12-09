import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { AccountResourceService, UserDTO } from 'api-lib';
import { MenuGroupDTO } from 'api-lib/model/menuGroupDTO';
import { MenuItemsDTO } from 'api-lib/model/menuItemsDTO';
import { Observable, mergeMap, of } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class MenuService {
  clickedMenuItemAuthorities: string[] = [];
  localStorage: Storage = window.localStorage;
  serviceMenuData;
  constructor(
    private http: HttpClient,
    private accountResourceService: AccountResourceService,
  ) { this.clickedMenuItemAuthorities = JSON.parse(this.localStorage.getItem('clickedMenuItemAuthorities')) || [];
    }

  getMenuData(): Observable<any> {

    if(this.serviceMenuData){
      const menuGroups: MenuGroupDTO[] = this.serviceMenuData.menuGroups || [];
        const menuData: MenuItemsDTO[] = menuGroups.reduce(
          (acc: MenuItemsDTO[], menuGroup: MenuGroupDTO) =>
            acc.concat(menuGroup.menuItems || []),
          []
        );
        const dynamicMenuData = {
          user: this.serviceMenuData,
          menuData: menuData,
        };
        return of(dynamicMenuData);
    }else{
      return this.accountResourceService.getAccountDetailsUsingGET().pipe(
        mergeMap((userData: UserDTO) => {
          this.localStorage.setItem('authorityData', JSON.stringify(userData));
          console.log('User Data:', userData);
          this.serviceMenuData = userData;
         
          const menuGroups: MenuGroupDTO[] = userData.menuGroups || [];
          const menuData: MenuItemsDTO[] = menuGroups.reduce(
            (acc: MenuItemsDTO[], menuGroup: MenuGroupDTO) =>
              acc.concat(menuGroup.menuItems || []),
            []
          );
          const dynamicMenuData = {
            user: userData,
            menuData: menuData,
          };
          return of(dynamicMenuData);
        })
      );
    }

    
  }
  setClickedMenuItemAuthorities(authorities: string[]) {
    this.clickedMenuItemAuthorities = authorities;
    this.localStorage.setItem('clickedMenuItemAuthorities', JSON.stringify(authorities));
    console.log('Clicked menu item authorities set:', this.clickedMenuItemAuthorities);
  }

  getClickedMenuItemAuthorities(): string[] {
    console.log('Getting clicked menu item authorities:', this.clickedMenuItemAuthorities);
    return this.clickedMenuItemAuthorities;
  }
}