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
  };

  tabs = [];
  breadHeight = 0;

  constructor(
    public intercom: IntercomService
  ) { }

  ngOnInit(): void {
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
