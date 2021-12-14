import { Component, Input, OnInit } from '@angular/core';
import { UserResourceService } from 'api-lib';


const item = {
  selected: false,
  label: "Ajay Patil",
}

@Component({
  selector: 'lib-customer-selection-popup',
  templateUrl: './customer-selection-popup.component.html',
  styleUrls: ['./customer-selection-popup.component.scss']
})
export class CustomerSelectionPopupComponent implements OnInit {

  @Input() show: boolean;

  selectedCustomers: Array<any> = [];

  selectionList = [];

  constructor(private userResourceService: UserResourceService) { }

  ngOnInit(): void {
    this.userResourceService.getCustomersUsingGET().subscribe(c => {
      console.log(c)
      this.selectionList = c;
    })
  }

  onCancleClicked() {
    this.show = false
  }

  onSelection(item) {
    console.log(item)
    this.selectedCustomers.push(item)
  }


}
