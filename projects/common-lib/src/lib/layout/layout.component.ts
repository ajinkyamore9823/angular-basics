import { Component, OnInit, Input, Output, EventEmitter, ChangeDetectorRef, OnDestroy} from '@angular/core';
import {navItems, topMenuItems, NavItem, TopMenuItem} from './side-menu-items';
import {MediaMatcher} from '@angular/cdk/layout';
import { ResizedEvent } from 'angular-resize-event';
import { CryptoServiceService } from '../services/crypto-service.service';


@Component({
  selector: 'kpit-layout',
  templateUrl: './layout.component.html',
  styleUrls: ['./layout.component.scss']
})
/*
* A common web component of application layout.
*/
export class LayoutComponent implements OnInit, OnDestroy {
  mobileQuery: MediaQueryList;

  @Input() sideNavEnable = true;
  @Input() navItems: NavItem[];
  @Input() pageTitle: string;
  @Input() pageTitle2: string;
  @Input() loggedInUsername: string;
  @Input() userRole: string;
  @Input() topMenuItems: TopMenuItem[];
  @Input() breadcrumbEnable = true;
  @Input() isExpanded: boolean;
  @Input() breadcrumbPathEnable = true;

  @Output() clickTopMenuButton = new EventEmitter<string>();

  private _mobileQueryListener: () => void;
  toolbarLeft: number;
  toolbarWidth: any;
  theme: any;

  constructor(changeDetectorRef: ChangeDetectorRef, media: MediaMatcher, private cryptoService: CryptoServiceService) {
    this.theme = cryptoService.decryptData(localStorage.getItem('config')).theme;
    this.mobileQuery = media.matchMedia('(max-width: 959px)');
    this._mobileQueryListener = () => changeDetectorRef.detectChanges();
    this.mobileQuery.addListener(this._mobileQueryListener);
    // this.mobileQuery.addEventListener('change', this._mobileQueryListener);
   }

  ngOnInit() {
    this.navItems = navItems;
    this.topMenuItems = topMenuItems;
    if (this.mobileQuery.matches) {
      this.isExpanded = true;
      this.sideNavEnable = false;

      // Disabling Remote Diagnostics and OTA screens on Mobile devices since mobile UX for these screen is not ready
      this.navItems[2]['disabled'] = true;
      this.navItems[3]['disabled'] = true;
      
    } else {
      this.isExpanded = false; // adding temporarily since expanded left menu ui is not in scope
    }
  }
  ngOnDestroy(): void {
    this.mobileQuery.removeListener(this._mobileQueryListener);
    // this.mobileQuery.removeEventListener('change', this._mobileQueryListener);
  }


  /**
   * On click on menu item of top menu dropdown
   * @param id id of the element of menu list which was clicked
   */
  clickEvent(id) {
    this.clickTopMenuButton.emit(id);
  }


  /**
   * Toggles side nav in layout component
   */
  expand() {
    if (this.mobileQuery.matches) {
      this.sideNavEnable = !this.sideNavEnable;
    } else {
      this.isExpanded = !this.isExpanded;
    }
    window.dispatchEvent(new Event('resize')); // added to solve ngx datatable resize column width bug
    // this.setToolbarCss();
  }

  toggleSidebar() {
    if (this.mobileQuery.matches) {
      this.expand();
    }
  }

  /**
   * Sets top toolbar css to fit in mat-content-body
   */
  setToolbarCss() {

      const elmnt = document.getElementById('breadcrumbElement');
      const drawerElemnt = document.getElementById('drawer');

      this.toolbarLeft = drawerElemnt.offsetWidth;
      if (elmnt) {
        this.toolbarWidth = elmnt.offsetWidth + 'px';
      } else {
        this.toolbarWidth = 'calc(100% - ' + this.toolbarLeft + 'px)';
      }
  }


  /**
   * Executes when an element is resized
   * @param event returns new and old element paramaters
   */
  onResized(event: ResizedEvent) {
    this.setToolbarCss();
  }

}
