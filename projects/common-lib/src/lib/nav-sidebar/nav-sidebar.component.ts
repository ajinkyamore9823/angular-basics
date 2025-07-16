import { Component, OnInit, ViewChild } from '@angular/core';
import { IntercomService } from '../services/intercom.service';
import { UserDTO } from 'api-lib';
import { Router } from '@angular/router';
import { MenuService } from '../services/menu.service';
import { CdkAccordion } from '@angular/cdk/accordion';

@Component({
  selector: 'app-nav-sidebar',
  templateUrl: './nav-sidebar.component.html',
  styleUrls: ['./nav-sidebar.component.scss'],
})

export class NavSidebarComponent implements OnInit {
  activeGroupIndex: number | null = null;
  mode: any;
  user: UserDTO | any;
  children: any = [];
  navItems: any = [];
  showMenuForDashboard: boolean = false;
  openSidebarBool = false;

  // @ViewChild(CdkAccordion) cdkSideNav = CdkAccordion;
  constructor(
    private intercom: IntercomService,
    public router: Router,
    private menuService: MenuService
  ) { }

  ngOnInit(): void {
    this.menuService.getMenuData().subscribe((dynamicMenuData) => {
      //  console.log('Received Dynamic Menu Data:', dynamicMenuData);
      if (dynamicMenuData && dynamicMenuData.user && dynamicMenuData.user.menuGroups) {
        //   console.log('Dynamic Menu Data:', dynamicMenuData.user.menuGroups);
        this.populateNavItems(dynamicMenuData.user.menuGroups);
      }
    });
  }


  populateNavItems(menuGroups: any[]): void {
    //  console.log('Menu Groups:', menuGroups);
    this.navItems = [];
    if (!menuGroups || !Array.isArray(menuGroups)) {
      console.error('Invalid or empty menu groups.');
      return;
    }
    this.navItems = menuGroups.map((group) => {
      // console.log('Processing group:', group);
      if (!group.menuItems || !Array.isArray(group.menuItems)) {
        console.error('Invalid or empty menu items for group:', group);
        return null;
      }
      return {
        mode: group.menuGroupId,
        tooltip: group.toolTip,
        img: group.imageUrl,
        menu_name: group.groupName,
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



    console.log('***************** -> ', this.navItems); 
    // this.navItems.push({
    //   img: "assets/img/Dashboard.svg",
    //   menu_name: "Data Logger",
    //   mode: 187,
    //   showMenu: false,
    //   tooltip: "Data Logger",
    //   children: [
    //     {
    //       authorities: ['ROLE_USER'],
    //       link: "/screens/data-logging/list",
    //       mode: 123,
    //       tooltip: "Configuration Campaign Management"
    //     },
    //     // {
    //     //   authorities: ['ROLE_USER'],
    //     //   link: "/screens/data-logging/new-campaign",
    //     //   mode: 125,
    //     //   tooltip: "new-campaign"}, 
    //     {
    //       authorities: ['ROLE_USER'],
    //       link: "/screens/data-logging/config-table-view",
    //       mode: 126,
    //       tooltip: "Configuration Table Management"
    //     }, 
    //     // {
    //     //   authorities: ['ROLE_USER'],
    //     //   link: "/screens/data-logging/upload-table-package",
    //     //   mode: 127,
    //     //   tooltip: "upload-table-package"
    //     // }, 
    //     // {
    //     //   authorities: ['ROLE_USER'],
    //     //   link: "/screens/data-logging/software-list",
    //     //   mode: 128,
    //     //   tooltip: "Software List"
    //     // }, 
    //     // {
    //     //   authorities: ['ROLE_USER'],
    //     //   link: "/screens/data-logging/software-new-campaign",
    //     //   mode: 129,
    //     //   tooltip: "software-new-campaign"
    //     // }, {
    //     //   authorities: ['ROLE_USER'],
    //     //   link: "/screens/data-logging/config-table-details",
    //     //   mode: 130,
    //     //   tooltip: "config-table-details"
    //     // }, {
    //     //   authorities: ['ROLE_USER'],
    //     //   link: "/screens/data-logging/ota-software-tcu",
    //     //   mode: 131,
    //     //   tooltip: "ota-software-tcu"
    //     // },
    //     {
    //       authorities: ['ROLE_USER'],
    //       link: "/screens/data-logging/home",
    //       mode: 133,
    //       tooltip: "Configuration Editor"
    //     },
    //     {
    //       authorities: ['ROLE_USER'],
    //       link: "/screens/data-logging/vehicle-monitoring",
    //       mode: 133,
    //       tooltip: "Vehicle Monitoring"
    //     }
    //   ]
    // });

  }

  checkLocalStorage(item) {
    this.intercom.setPersist('selectedDevice', undefined);
    this.intercom.setPersist('selectionCustomer', undefined);
    this.menuService.setClickedMenuItemAuthorities(item.authorities);
    const clickedMenuItemAuthorities = this.menuService.getClickedMenuItemAuthorities();
    // console.log('Clicked menu item authorities in component:', clickedMenuItemAuthorities);
  }

  isActiveGroup(group: any): boolean {
    return group.children.some(child => this.router.isActive(child.link, false));
  }

  showMenu(node: string) {
    this.navItems.forEach((item) => {
      if (item.mode === node) {
        item.showMenu = !item.showMenu;
      } else {
        item.showMenu = false;
      }
    });
  }

  hideMenu(node: string) {
    this.navItems.forEach((item) => {
      if (item.mode === node) {
        item.showMenu = false;
      }
    });
  }

  openSideBar() {
    this.openSidebarBool = true;
  }

  closeSideBar() {
    this.openSidebarBool = false;
  }

}