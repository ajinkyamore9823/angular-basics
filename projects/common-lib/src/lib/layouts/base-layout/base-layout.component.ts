import { Component, Input, OnInit } from '@angular/core';

@Component({
  selector: 'base-layout',
  templateUrl: './base-layout.component.html',
  styleUrls: ['./base-layout.component.scss']
})
export class BaseLayoutComponent implements OnInit {
  @Input() pageTitle = 'Page Title';
  @Input() breadcrumb = 'Page / Breadcrumb / Will / Go / Here';
  @Input() hideNav = false;

  constructor() { }

  ngOnInit(): void {}

}
