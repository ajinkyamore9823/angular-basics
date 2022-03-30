import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'lib-new-campaign-screen',
  templateUrl: './new-campaign-screen.component.html',
  styleUrls: ['./new-campaign-screen.component.css']
})
export class NewCampaignScreenComponent implements OnInit {

    contentOptions = {
    createBtn: 'Create Campaign',
    cancleBtn: 'Cancel',
    tab: ['New Package'],
    onCreateClicked: this.createCampaign.bind(this),
    onCancleClicked: this.goBack.bind(this),
  };

  activeTab : any;
  tabs = ['Packages', 'Devices']
  constructor() { }

  ngOnInit(): void {
  }

  createCampaign(){

  }

goBack(){}

selectedTab(tab) { this.activeTab = tab; }

}
