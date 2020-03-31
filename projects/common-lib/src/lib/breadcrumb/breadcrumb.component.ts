import { Component, OnInit, Input } from '@angular/core';
import { ActivatedRoute, Router, NavigationEnd, PRIMARY_OUTLET } from '@angular/router';
import { filter, distinctUntilChanged, map, subscribeOn } from 'rxjs/operators';

@Component({
  selector: 'app-breadcrumb',
  templateUrl: './breadcrumb.component.html',
  styleUrls: ['./breadcrumb.component.scss']
})

export class BreadcrumbComponent implements OnInit {


  public breadcrumbs: Breadcrumb[];
  public pageTitle: string;
  public previousBreadcrumb: string;

  @Input() breadcrumbPathEnable: boolean;

  constructor(private router: Router, private route: ActivatedRoute) { }

  ngOnInit() {
    if (this.router.navigated) {
      const root: ActivatedRoute = this.route.root;
      this.previousBreadcrumb = null;
      this.breadcrumbs = this.getBreadcrumbs(root);
    }

    this.router.events.pipe(filter(event => event instanceof NavigationEnd)).subscribe(event => {
      // set breadcrumbs
      const root: ActivatedRoute = this.route.root;
      this.previousBreadcrumb = null;
      this.breadcrumbs = this.getBreadcrumbs(root);
    });

  }


  private getBreadcrumbs(route: ActivatedRoute, url: string = '', breadcrumbs: Breadcrumb[] = []): Breadcrumb[] {
    const ROUTE_DATA_BREADCRUMB = 'breadcrumb';
    const ROUTE_DATA_SUBTITLE = 'subTitle';

    // get the child routes
    const children: ActivatedRoute[] = route.children;

    // return if there are no more children

    if (children.length === 0) {
      if (breadcrumbs.length > 0 && breadcrumbs[0].label === '') {
        return breadcrumbs.slice(1);
      } else {
        return breadcrumbs;
      }
    }

    // iterate over each children
    for (const child of children) {
      // Setting Page Title
      if (child.snapshot.data.hasOwnProperty(ROUTE_DATA_SUBTITLE)) {
        this.pageTitle = child.snapshot.data[ROUTE_DATA_SUBTITLE];
      }

      // verify primary route
      if (child.outlet !== PRIMARY_OUTLET || child.snapshot.url.length === 0) {
        continue;
      }

      // verify the custom data property "breadcrumb" is specified on the route
      if (!child.snapshot.data.hasOwnProperty(ROUTE_DATA_BREADCRUMB)) {
        return this.getBreadcrumbs(child, url, breadcrumbs);
      }

      // If breadcrumb key is copied from parent data object
      if (this.previousBreadcrumb === child.snapshot.data[ROUTE_DATA_BREADCRUMB]) {
        delete child.snapshot.data[ROUTE_DATA_BREADCRUMB];
        return this.getBreadcrumbs(child, url, breadcrumbs);
      }

      this.previousBreadcrumb = child.snapshot.data[ROUTE_DATA_BREADCRUMB];

      // get the route's URL segment
      const routeURL: string = child.snapshot.url.map(segment => segment.path).join('/');

      // append route URL to URL
      url += `/${routeURL}`;

      if (child.snapshot.data[ROUTE_DATA_BREADCRUMB] === 'User Management') {
        if (localStorage.getItem('userRole') === 'FLEET_MANAGER') {
          url = `/screens/users/fleet-manager`;
        } else if (localStorage.getItem('userRole') === 'DRIVER') {
          url = `/screens/users/driver`;
        } else if (localStorage.getItem('userRole') === 'ACCOUNT_MANAGER') {
          url = `/screens/users/account-manager`;
        } else if (localStorage.getItem('userRole') === 'SYSTEM_ADMIN') {
          url = `/screens/users/system-admin`;
        } else if (localStorage.getItem('userRole') === 'DATA_SCIENTIST') {
          url = `/screens/users/data-scientist`;
        } else {
          url = `/screens/users/fleet-admin`;
        }
      }

      // add breadcrumb
      const breadcrumb: Breadcrumb = {
        label: child.snapshot.data[ROUTE_DATA_BREADCRUMB],
        url: url
      };
      breadcrumbs.push(breadcrumb);

      // recursive
      return this.getBreadcrumbs(child, url, breadcrumbs);
    }

    if (breadcrumbs.length > 0 && breadcrumbs[0].label === '') {
      return breadcrumbs.slice(1);
    } else {
      return breadcrumbs;
    }
  }


}

export interface Breadcrumb {
  label: string;
  url: string;
}
