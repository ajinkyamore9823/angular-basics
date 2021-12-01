import { Component, OnInit, Input, HostBinding, EventEmitter, Output, ChangeDetectorRef } from '@angular/core';
import { NavItem, TopMenuItem } from '../side-menu-items';
import { trigger, state, style, transition, animate } from '@angular/animations';
import { Router } from '@angular/router';
import { DomSanitizer } from '@angular/platform-browser';
import { MediaMatcher } from '@angular/cdk/layout';

@Component({
  selector: 'kpit-app-menu-list-item',
  templateUrl: './menu-list-item.component.html',
  styleUrls: ['./menu-list-item.component.scss'],
  animations: [
    trigger('indicatorRotate', [
      state('collapsed', style({ transform: 'rotate(0deg)' })),
      state('expanded', style({ transform: 'rotate(180deg)' })),
      transition('expanded <=> collapsed',
        animate('225ms cubic-bezier(0.4,0.0,0.2,1)')
      ),
    ])
  ]
})

export class MenuListItemComponent implements OnInit {


  @HostBinding('attr.aria-expanded') ariaExpanded;
  @Input() item: NavItem;
  @Input() depth: number;
  @Input() isExpanded: boolean;
  @Input() theme: string;
  @Output() clickEvent = new EventEmitter<boolean>();
  expanded: boolean;
  private _mobileQueryListener: () => void;
  mobileQuery: MediaQueryList;
  isMobileView = false;

  constructor(public router: Router, public sanitizer: DomSanitizer,
    changeDetectorRef: ChangeDetectorRef, media: MediaMatcher) {
    this.ariaExpanded = this.expanded;
    this.mobileQuery = media.matchMedia('(max-width: 959px)');
    this._mobileQueryListener = () => changeDetectorRef.detectChanges();
    // this.mobileQuery.addEventListener('change', this._mobileQueryListener);
    this.mobileQuery.addListener(this._mobileQueryListener);
  }

  ngOnInit() {
    if (this.mobileQuery.matches) {
      this.isMobileView = true;
    } else {
      this.isMobileView = false;
    }
  }

  onItemSelected(item: NavItem) {
    this.clickEvent.emit(true);
    if (item.route === 'screens/ota-groups') {
      window.open('/ota-groups/', "_blank");
    } else {
      if ((!item.children || !item.children.length) && !item.disabled) {
        this.router.navigate([item.route]);
      }
      if (item.children && item.children.length) {
        this.expanded = !this.expanded;
      }
    }
  }

}
