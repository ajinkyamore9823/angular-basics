import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';

@Component({
  selector: 'searchbar',
  templateUrl: './searchbar.component.html',
  styleUrls: ['./searchbar.component.scss']
})
export class SearchbarComponent implements OnInit {
  @Input() content: Array<any> ;
  @Input() searchModel: string;
  @Input() filterDataKeys: Array<string>;

  filteredContents = null;

  @Output() afterSearch = new EventEmitter();

  constructor() {}

  ngOnInit(): void {
    this.filterDataKeys = Object.keys(this.content[0]);
  }


  updateSearchModel(text: string) {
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

}
