import { Component, OnInit, Inject, OnDestroy } from '@angular/core';
import { DOCUMENT } from '@angular/common';
import { AuthenticationService } from 'authentication-lib';
import { Router, NavigationEnd } from '@angular/router';
import { LocalStorageService, PortalNameService } from 'common-lib';
import { NavItem, navItems, topMenuItems } from '../../screens/side-menu-items';
import { filter } from 'rxjs/operators';

@Component({
  selector: 'app-layout',
  templateUrl: `./layout.component.html`,
  styleUrls: ['./layout.component.scss']
})

export class LayoutComponent implements OnInit {

  public sidebarMinimized = true;
  public element: HTMLElement;  // No use
  public isExpanded = true;
  public sideNavEnable = true;
  public breadcrumbEnable = true;
  public breadcrumbPathEnable = true;
  public pageTitle = 'KPIT';
  public userRole = '';
  navItems: NavItem[] = navItems;
  loggedInUsername: string;
  public topMenuItems = topMenuItems;
  loggedInUserId: string;

  constructor(private authService: AuthenticationService, public router: Router, private portalNameService: PortalNameService,
              private localStorageService: LocalStorageService,
              @Inject(DOCUMENT) _document?: any) { }


  ngOnInit() {
    this.listenRouting();

    this.authService.authState.subscribe((currentAuthState) => {
      this.loggedInUsername = currentAuthState.firstname + ' ' + currentAuthState.lastname;
      this.loggedInUserId = currentAuthState.userId;
      this.getUserRole(currentAuthState);
    });
  }

  listenRouting() {
    this.router.events.pipe(
      filter(event => event instanceof NavigationEnd)
    ).subscribe((event: any) => {
      const currentPath = event.urlAfterRedirects;
      this.disableSidenav(currentPath);
    });
    this.disableSidenav(this.router.url);
  }

  /**
   * Disables sidenav
   * @param currentPath the acrive route url
   * Disable side-nav bar for certain screens
   */
  disableSidenav(currentPath) {
    // TODO: manage the situation when there is no policy accept and decline
    if (currentPath.includes('/screens/policy-decline') || currentPath.includes('/screens/policy-acceptance')
        || (currentPath.includes('/screens/documents-upload') && (this.localStorageService.getItem('policySet') === 'false'))) {
      this.sideNavEnable = false;
    } else {
      this.sideNavEnable = true;
    }

    // temporary disabling breadcrums for all screens
    // if (currentPath.includes('/screens/policy-decline') || currentPath.includes('/screens/policy-acceptance') ||
    //   currentPath.includes('/screens/error')) {
    //   this.breadcrumbEnable = false;
    // } else {
    //   this.breadcrumbEnable = true;
    // }
    this.breadcrumbEnable = false; // temporary disabling breadcrums for all screens

    if (currentPath.includes('/screens/triplist/trip-detail') || currentPath.includes('/screens/view-policies')) {
      this.isExpanded = false;
    } else {
      this.isExpanded = true;
    }
  }

  clickTopMenuButton(event) {
    // if (event === 'sign_out') {
    //   this.logout();
    // } else if (event === 'profile') {
    //   this.navigateToMyProfile();
    // } else if (event === 'policies') {
    //   this.navigateToViewPolicies();
    // }

    // TODO: topmenu click
  }

  /**
   * Logging out of application
   */
  logout() {
    // this.localStorageService.removeItem('policySet');
    // this.authService.signOut().then((success) => {
    //   this.router.navigate(['auth/login']);
    // },
    //   (error) => {
    //     this.router.navigate(['auth/login']);
    //   });
    // TODO:

  }

  // /**
  //  * Navigates to my profile
  //  */
  // navigateToMyProfile() {
  //   const userName = this.userRole.toLowerCase().replace(' ', '-');
  //   this.router.navigate(['screens/users/profile', userName, this.loggedInUserId]);
  // }

  // /**
  //  * Navigates to view policies
  //  */
  // navigateToViewPolicies() {
  //   this.router.navigate(['screens/view-policies']);
  // }

  /**
   * Gets user role using current Auth State
   * @param currentAuthState deetails of logged in User
   */
  getUserRole(currentAuthState) {
    this.userRole = this.portalNameService.getUserRoleMappedName(currentAuthState.role, true);
  }
}
