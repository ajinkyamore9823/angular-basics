import { Component, OnInit } from '@angular/core';
import { IntercomService } from '../services/intercom.service';
import { UserDTO } from 'api-lib';
import { Router } from '@angular/router';
import { MenuService } from '../services/menu.service';

@Component({
  selector: 'app-nav-sidebar',
  templateUrl: './nav-sidebar.component.html',
  styleUrls: ['./nav-sidebar.component.scss'],
})

export class NavSidebarComponent implements OnInit {

  public mode;
  private user: UserDTO | any;
  public children: any = [];
  public navItems: any = [];
  showMenuForDashboard: boolean = false;

  constructor(
    private intercom: IntercomService,
    public router: Router,
    private menuService: MenuService
  ) { }

  ngOnInit(): void {
    this.menuService.getMenuData().subscribe((dynamicMenuData) => {
      console.log('Received Dynamic Menu Data:', dynamicMenuData);
      if (dynamicMenuData && dynamicMenuData.user && dynamicMenuData.user.menuGroups) {
        console.log('Dynamic Menu Data:', dynamicMenuData.user.menuGroups);
        this.populateNavItems(dynamicMenuData.user.menuGroups);
      } else {
        console.error('Empty or invalid menu data.');
      }
    });
  }

  populateNavItems(menuGroups: any[]): void {
    console.log('Menu Groups:', menuGroups);
    this.navItems = [];
    if (!menuGroups || !Array.isArray(menuGroups)) {
      console.error('Invalid or empty menu groups.');
      return;
    }
    this.navItems = menuGroups.map((group) => {
      console.log('Processing group:', group);
      if (!group.menuItems || !Array.isArray(group.menuItems)) {
        console.error('Invalid or empty menu items for group:', group);
        return null;
      }
      return {
        mode: group.menuGroupId,
        tooltip: group.toolTip,
        img: group.imageUrl,
        showMenu: false,
        onClick: () => { },
        children: group.menuItems.map((menuItem) => {
          if (!menuItem) {
            console.error('Invalid or undefined menuItem in group:', group);
            return null;
          }
          return {
            mode: menuItem.menuId,
            tooltip: menuItem.menuName,
            link: menuItem.pathUrl,
            authorities: menuItem.authorities
          };
        }).filter(item => item !== null),
      };
    });
    this.navItems = this.navItems.filter(item => item !== null);
    console.log('Populated Nav Items:', this.navItems);
  }

  checkLocalStorage(item) {
    console.log('Checking local storage for item:', item);
    this.intercom.setPersist('selectedDevice', undefined);
    this.intercom.setPersist('selectionCustomer', undefined);
    this.menuService.setClickedMenuItemAuthorities(item.authorities);
    const clickedMenuItemAuthorities = this.menuService.getClickedMenuItemAuthorities();
    console.log('Clicked menu item authorities in component:', clickedMenuItemAuthorities);
   }

  showMenu(node: string) {
    this.navItems.forEach((item) => {
      if (item.mode === node) {
        item.showMenu = true;
      } else {
        item.showMenu = false;
      }
    });
  }

}