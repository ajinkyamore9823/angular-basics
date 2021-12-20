import { Component, OnInit } from '@angular/core';
import { IntercomService } from '../../services/intercom.service';


@Component({
  selector: 'lib-customer-details-screen',
  templateUrl: './customer-details-screen.component.html',
  styleUrls: ['./customer-details-screen.component.scss']
})
export class CustomerDetailsScreenComponent implements OnInit {
  searchModel: string = "";
  selectedCustomer;

  constructor(private intercom: IntercomService) { }

  ngOnInit(): void {
    this.intercom.publish('breadcrumb', 'Customer > Details');
  }

}
