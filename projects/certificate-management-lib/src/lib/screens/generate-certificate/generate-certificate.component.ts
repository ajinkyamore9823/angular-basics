import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Subscription } from 'rxjs';

@Component({
  selector: 'lib-generate-certificate',
  templateUrl: './generate-certificate.component.html',
  styleUrls: ['./generate-certificate.component.scss']
})
export class GenerateCertificateComponent implements OnInit {

  tabRoot = 'CERTIFICATE_MANAGEMENT.ROOT_CERTIFICATE.ROOT_CERTIFICATE';
  tabIntermediate = 'CERTIFICATE_MANAGEMENT.INTERMEDIATE_CERTIFICATE.INTERMEDIATE_CERTIFICATE';
  tabLeaf = 'CERTIFICATE_MANAGEMENT.LEAF_CERTIFICATE.LEAF_CERTIFICATE';
  mainContentOptions = {
    tabs: [this.tabRoot, this.tabIntermediate, this.tabLeaf]
  };
  activeSlide = this.tabRoot;
  breadcrumb = 'CERTIFICATE_MANAGEMENT.ROOT_CERTIFICATE.ROOT_CERTIFICATE_BREADCRUMB';
  routeSubscribe: Subscription;

  constructor(
    public route: ActivatedRoute,
    public router: Router,
  ) { }

  ngOnDestroy() {
    this.routeSubscribe.unsubscribe();
  }

  ngOnInit(): void {

    this.routeSubscribe = this.route.paramMap.subscribe((params: any) => {
      const selectedTab = params.get('tab');
      if (selectedTab) {
        this.manageBreadCrumb(selectedTab);
      }
    });
  }

  manageBreadCrumb(selectedTab) {
    switch (selectedTab) {
      case 'root-certificate':
        this.activeSlide = this.tabRoot;
        this.breadcrumb = 'CERTIFICATE_MANAGEMENT.ROOT_CERTIFICATE.ROOT_CERTIFICATE_BREADCRUMB';
        return;

      case 'intermediate-certificate':
        this.activeSlide = this.tabIntermediate;
        this.breadcrumb = 'CERTIFICATE_MANAGEMENT.INTERMEDIATE_CERTIFICATE.INTERMEDIATE_CERTIFICATE_BREADCRUMB';
        return;

      case 'leaf-certificate':
        this.activeSlide = this.tabLeaf;
        this.breadcrumb = 'CERTIFICATE_MANAGEMENT.LEAF_CERTIFICATE.LEAF_CERTIFICATE_BREADCRUMB';
        return;
    }
  }

  getUrlName(event) {
    switch (event) {
      case this.tabRoot:
        return 'root-certificate';

      case this.tabIntermediate:
        return 'intermediate-certificate';

      case this.tabLeaf:
        return 'leaf-certificate';
    }
  }

  afterTabSelected(event) {
    const urlPart = this.getUrlName(event);
    this.router.navigate([`/screens/certificate-management/generate-certificate/${urlPart}`]);
  }



}
