import { AfterViewInit, Component, ElementRef, Input, OnInit, ViewChild, ViewChildren } from '@angular/core';
import { IntercomService } from '../../services/intercom.service';

@Component({
  selector: 'base-layout',
  templateUrl: './base-layout.component.html',
  styleUrls: ['./base-layout.component.scss']
})
export class BaseLayoutComponent implements OnInit, AfterViewInit {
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

  ngAfterViewInit(){
    const headElement = this.header.nativeElement as HTMLElement;
    console.log('head El: ', headElement);
    const breadcrumbElement = this.breadcrumbEl.nativeElement as HTMLElement;
    console.log('bread El: ', breadcrumbElement);
    this.headHeight = `${headElement.clientHeight}px`;
    this.breadHeight = `${breadcrumbElement.clientHeight + headElement.clientHeight}px`;
    this.toolbarHeight = `calc(100vh - ${this.headHeight})`;
    this.intercom.setPersist('headerHeight', this.headHeight);
    this.intercom.setPersist('breadHeight', this.breadHeight);
  }

  ngOnInit(): void {
    setTimeout(() => {
    });
  }

}
