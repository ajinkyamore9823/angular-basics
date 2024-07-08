import { Component, Input, OnInit } from '@angular/core';
import { IntercomService } from '../../services/intercom.service';

@Component({
  selector: 'creation-content-area',
  templateUrl: './creation-content-area.component.html',
  styleUrls: ['./creation-content-area.component.scss']
})
export class CreationContentAreaComponent implements OnInit {
  @Input() contentOptions: any = {
    createBtn: 'Create New',
    cancleBtn: 'Cancel',
    tab: ['New Something'],
    permissions:[],
    cancelBtnMinWidth:'',
    createBtnMinWidth:''
  };

  tabs = [];
  breadHeight = 0;
  isDisabled : boolean  ;
  constructor(
    public intercom: IntercomService
  ) { }

  ngOnInit(): void { 
    if(this.contentOptions.createBtn === 'DEVICE_MANAEMENT.DEVICE_GROUP_MANAGEMENT.NEW_GROUP.CREATE_NEW_GROUP' || this.contentOptions.createBtn === 'Upload' || this.contentOptions.createBtn === 'Create Campaign'  || this.contentOptions.createBtn === 'Save')  {
      this.isDisabled = true;
      console.log('logged',this.isDisabled);
      console.log('logged1',this.contentOptions.createBtn.value);
    }
    else{
      this.isDisabled = false;
      console.log('else logged',this.isDisabled);
    }
    this.breadHeight = this.intercom.getPersist('breadHeight');
  }

  onCancleClicked() {
    if (this.contentOptions && this.contentOptions.onCancleClicked) {
      this.contentOptions.onCancleClicked();
      localStorage.removeItem('selectedPackageVersionId');
    }
  }

  onCreateClicked() {
    this.contentOptions.onCreateClicked();
  }

}
