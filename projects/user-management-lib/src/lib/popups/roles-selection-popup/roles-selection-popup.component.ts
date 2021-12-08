import { Component, Input, OnInit } from '@angular/core';

@Component({
  selector: 'lib-roles-selection-popup',
  templateUrl: './roles-selection-popup.component.html',
  styleUrls: ['./roles-selection-popup.component.scss']
})
export class RolesSelectionPopupComponent implements OnInit {

  @Input() show: boolean;

  constructor() {}

  ngOnInit(): void {}

  onCancleClicked(){
    this.show = false
  }

}
