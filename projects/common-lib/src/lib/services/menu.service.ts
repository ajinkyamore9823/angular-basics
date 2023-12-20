import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { AccountResourceService, UserDTO } from 'api-lib';
import { MenuGroupDTO } from 'api-lib/model/menuGroupDTO';
import { MenuItemsDTO } from 'api-lib/model/menuItemsDTO';
import { Observable, forkJoin, mergeMap, of } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class MenuService {
  localStorage: Storage = window.localStorage;

  private userAuthorities: string[] = [];

  constructor(
    private http: HttpClient,
    private accountResourceService: AccountResourceService,
  ) {}

  getMenuData(): Observable<any> {
   

    return this.accountResourceService.getAccountDetailsUsingGET().pipe(
      mergeMap((userData: UserDTO) => {
        this.localStorage.setItem('authorityData', JSON.stringify(userData));
        console.log('User Data:', userData);
        this.userAuthorities = this.extractAuthoritiesFromMenu(userData.menuGroups);
       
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

   extractAuthoritiesFromMenu(menuGroups: MenuGroupDTO[]): string[] {
    const authorities: string[] = [];
    
    menuGroups.forEach((group) => {
      if (group.menuItems && Array.isArray(group.menuItems)) {
        group.menuItems.forEach((menuItem) => {
          if (menuItem.authorities && Array.isArray(menuItem.authorities)) {
            authorities.push(...menuItem.authorities);
          }
        });
      }
    });

    return authorities;
  }

  hasAuthority(authority: string): boolean {
    return this.userAuthorities.includes(authority);
  }
}
