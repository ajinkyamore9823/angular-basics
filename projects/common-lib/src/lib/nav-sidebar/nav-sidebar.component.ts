import { ChangeDetectorRef, Component, ElementRef, NgZone, OnInit, ViewChild } from '@angular/core';
import { LocalStorageService } from '../services/local-storage.service';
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
  @ViewChild('menu') menuElement: ElementRef;
  @ViewChild('nav') navElement: ElementRef;
  changeDetectorRef: ChangeDetectorRef;
  public mode;
  private user: UserDTO | any;
  public isAdmin: boolean;

  public children: any = [];
  public selectedItem: any = {};

  public inActiveIcons = {};
  public activeIcons = {};

  public navItems: any = [];
  showMenuForDashboard: boolean = false;

  constructor(
    private intercom: IntercomService,
    private localStorageService: LocalStorageService,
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

      if (!group.hasOwnProperty('imageUrl')) {
        console.error('Missing imageUrl property in group:', group);
        return null;
      }

      console.log('Image URL:', group.imageUrl);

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
            hasAuthorities: this.hasAuthorities(menuItem.menuName, menuItem.authorities),
          };
        }).filter(item => item !== null),
      };
    });

    this.navItems = this.navItems.filter(item => item !== null);

    console.log('Populated Nav Items:', this.navItems);
  }

  hasAuthorities(menuItemName: string, authorities: string[]): boolean {
    if (!authorities || authorities.length === 0) {

      console.warn(`Authorities for ${menuItemName} are not defined or empty.`);
      return false;
    }


    const hasAuthority = authorities.some((authority) => {
      if (this.user && this.user.authorities && this.user.authorities.includes(authority)) {
        return true;
      } else {
        console.warn(`User does not have authority ${authority} for ${menuItemName}`);
        return false;
      }
    });

    console.log(`Authorities for ${menuItemName}: ${authorities}, Has Authority: ${hasAuthority}`);
    return hasAuthority;
  }



  handleImageError(group: any): void {
    console.error('Image failed to load for group:', group);
  }

  handleMenuItemClick(group: any): void {
    console.log('Clicked on menu item:', group);
    this.router.navigate([group.link]);
  }
  checkLocalStorage(item) {
    console.log('Checking local storage for item:', item);
    this.intercom.setPersist('selectedDevice', undefined);
    this.intercom.setPersist('selectionCustomer', undefined);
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

  showMenuu(groupMode: string): void {
    if (groupMode === 'dashboard') {
      this.showMenuForDashboard = true;
    }
  }

  hideMenu(groupMode: string): void {
    if (groupMode === 'dashboard') {
      this.showMenuForDashboard = false;
    }
  }
}