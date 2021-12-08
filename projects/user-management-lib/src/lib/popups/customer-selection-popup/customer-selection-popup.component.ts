import { Component, Input, OnInit } from '@angular/core';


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

  selectedCustomers: Array < any > = [];

  selectionList = [item, item, item, item, item, item, item, item, item, item, item, item, item, item, item, item, item, item, item, item, item, item, item, item, item, item];

  constructor() {}

  ngOnInit(): void {}

  onCancleClicked() {
    this.show = false
  }

  onSelection(item) {
    console.log(item)
    this.selectedCustomers.push(item)
  }


}
