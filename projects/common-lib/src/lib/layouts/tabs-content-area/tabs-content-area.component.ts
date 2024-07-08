import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { IntercomService } from '../../services/intercom.service';

@Component({
  selector: 'tabs-content-area',
  templateUrl: './tabs-content-area.component.html',
  styleUrls: ['./tabs-content-area.component.scss']
})
export class TabsContentAreaComponent implements OnInit {  
  @Input() mainContentOptions = {
    createBtn: 'Create New',
    cancleBtn: 'Cancel',
    refreshBtn: false,
    tabs: ['Tab Title'],
    onCreateClicked: () => {},
    onEditClicked: () => {},
    afterTabSelected: (label) => {},
    onRefreshBtn: () => {},
    permissions:[],
    createBtnMinWidth: '',
    cancelBtnMinWidth: ''
  };
  tabs = [];
  breadHeight = 0;

  constructor(public intercom: IntercomService) { }

  ngOnInit(): void {
    this.breadHeight = this.intercom.getPersist('breadHeight');
  }

  afterTabSelected(label: string) {
    this.mainContentOptions.afterTabSelected(label);
  }

  onEditClicked() {
    this.mainContentOptions.onEditClicked();
  }

  onCreateClicked() {
    this.mainContentOptions.onCreateClicked();
  }
  onRefreshBtn(){
    this.mainContentOptions.onRefreshBtn();
  }

  getCreatePermissionAuthority(){
    if(this.mainContentOptions.permissions.length>=1){
      return this.mainContentOptions.permissions[0];
    }

    return true;
  }

  getCancelPermissionAuthority(){
    if(this.mainContentOptions.permissions.length>=2){
      return this.mainContentOptions.permissions[1];
    }

    return true;
  }
}
