import { Component, ElementRef, Input, OnInit, ViewChild, ViewChildren } from '@angular/core';
import { IntercomService } from '../../services/intercom.service';

@Component({
  selector: 'base-layout',
  templateUrl: './base-layout.component.html',
  styleUrls: ['./base-layout.component.scss']
})
export class BaseLayoutComponent implements OnInit {
  @Input() pageTitle = 'Page Title';
  @Input() breadcrumb = 'Page / Breadcrumb / Will / Go / Here';
  @Input() hideNav = false;

  @ViewChild('header') header: ElementRef;
  @ViewChild('breadcrumbEl') breadcrumbEl: ElementRef;
  headHeight = '0px';
  breadHeight = '0px';
  toolbarHeight = 'calc(100vh - 0px)';

  constructor(
    public intercom: IntercomService
  ) { }

  ngOnInit(): void {
    setTimeout(() => {
      const headElement = this.header.nativeElement as HTMLElement;
      const breadcrumbElement = this.breadcrumbEl.nativeElement as HTMLElement;
      this.headHeight = `${headElement.clientHeight}px`;
      this.breadHeight = `${breadcrumbElement.clientHeight + headElement.clientHeight}px`;
      console.log(this.headHeight);
      this.toolbarHeight = `calc(100vh - ${this.headHeight})`;
      this.intercom.setPersist('headerHeight', this.headHeight);
      this.intercom.setPersist('breadHeight', this.breadHeight);
    });
  }

}
