import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { IntercomService } from '../../services/intercom.service';
import { LocalStorageService } from '../../services/local-storage.service';


@Component({
  selector: 'searchbar-poc',
  templateUrl: './searchbar.component.html',
  styleUrls: ['./searchbar.component.scss']
})
export class SearchbarPocComponent implements OnInit {
  @Input() content: Array<any>;
  @Input() searchLabels: Array<any> ;
  @Input() searchModel: string;
  @Input() filterDataKeys: Array<string>;
  @Input() placeholderText: string = 'Search';
  @Output() afterSearch = new EventEmitter();
  filteredContents = null;
  selectedModule;

  constructor( private intercom: IntercomService, private localStorage: LocalStorageService,) {}

  ngOnInit(): void {
    if (this.searchLabels.length === 0){
      this.filterDataKeys = Object?.keys?.(this.content[0]);
    } else {
      this.filterDataKeys = this.searchLabels;
    }

    this.selectedModule = JSON.parse(this.localStorage.getItem('selectedModule'));
    const vin = this.intercom?.getPersist('selectedVIN')

    setTimeout(() => {
    if (this.selectedModule === 'trip-mgmt'){
    if(vin){
      this.updateSearchModel(vin)
    }
    }
  },2000)

  }

  updateSearchModel(text: string) {
    if (this.searchLabels.length === 0){
      this.filterDataKeys = Object.keys(this.content[0]);
    } else {
      this.filterDataKeys = this.searchLabels;
    }
    text = text.toLowerCase();
    if (text) {
      this.filteredContents = this.content.filter(user => {
        let isMatched = false;
        this.filterDataKeys.forEach(fdk => {
          if ((user[fdk] || '').toString().toLowerCase().includes(text)) {
            isMatched = true;
          }
        });
        return isMatched;
      });
    } else {
      this.filteredContents = [];
    }
    this.afterSearch.emit({ search: text, value: this.filteredContents});
  }

  setSearchLabel(text: string){
    this.updateSearchModel(text);
  }

}
