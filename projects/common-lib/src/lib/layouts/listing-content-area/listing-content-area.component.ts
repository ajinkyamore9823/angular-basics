import { Component, Input, OnInit } from '@angular/core';

@Component({
  selector: 'listing-content-area',
  templateUrl: './listing-content-area.component.html',
  styleUrls: ['./listing-content-area.component.scss']
})
export class ListingContentAreaComponent implements OnInit {
  @Input() listOptions;
  @Input() pageTitle;
  @Input() breadcrumb;
  @Input() forDeviceMonitoring;
  

  constructor() { }

  ngOnInit(): void {
  }

}
