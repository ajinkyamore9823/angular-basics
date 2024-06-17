import { Component, OnInit } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Subscription } from 'rxjs';

@Component({
  selector: 'lib-generate-certificate',
  templateUrl: './generate-certificate.component.html',
  styleUrls: ['./generate-certificate.component.scss']
})
export class GenerateCertificateComponent implements OnInit {
  
  dataUploadForm: FormGroup;

  tabRoot = 'Root Certificate';
  tabIntermediate = 'Intermediate Certificate';
  tabDefault = 'Default Certificate';
  mainContentOptions = {
    tabs: [this.tabRoot, this.tabIntermediate, this.tabDefault]
  };
  activeSlide = 'Root Certificate';
  breadcrumb = 'Generate Certificate > Root Certificate';
  routeSubscribe: Subscription;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
  ) { }

  ngOnInit(): void {

    this.routeSubscribe = this.route.paramMap.subscribe((params: any) => {
      const selectedTab = params.get('tab');
      if (selectedTab) {
        this.activeSlide = selectedTab;
        this.breadcrumb = 'Generate Certificate > ' + this.activeSlide;
      }
    });
  }

  afterTabSelected(event) {
    this.router.navigate([`/screens/certificate-management/generate-certificate/${event}`]);
  }

}
