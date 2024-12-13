import { Component, EventEmitter, Input, OnInit, Output, ViewChild, ViewChildren, OnChanges } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';

@Component({
  selector: 'app-select-search',
  templateUrl: './select-search.component.html',
  styleUrls: ['./select-search.component.scss']
})
export class SelectSearchComponent implements OnInit, OnChanges {
  @ViewChild('menu') menu;
  @Input() public label: string;
  @Input() public value: string;
  @Input() public options: string[] | object[];
  @Input() public key: string;
  @Input() public disabled = false;
  @Input() public showMenu = false;
  @Input() public isSearch: boolean;
  @Input() public isCheckbox: boolean;
  @Input() public valueKey: string;
  selectedLabel: any //= 'Select';
  optionArray: any;
  @Output() public afterSelected: EventEmitter<any> = new EventEmitter();
  optionCheckArr: any = [];
  selectedOptionArr: any = [];
  @Input() public isSelectAll: boolean;
  selectedOptionsKey = '';
  @Input() public searchPlaceholder: string;
  @Input() public dropdownName: string;
  dataFound = false;
  @Input() maxSelection: any;
  @Input() showSelectAll = true;
  private documentClickHandler: any;
  constructor(private translate:TranslateService) {
    // this.isSelectAll = false;
  }

  ngOnInit(): void {
    this.options = this.options || [];
    this.dataFound = this.options.length > 0;
    this.optionArray = [...this.options];
    this.optionCheckArr = [];
    this.searchPlaceholder = this.searchPlaceholder || 'COMMON.SEARCH';

    // Initialize selections from parent component
    this.options.forEach((item) => {
      const option = {
        [this.key]: item[this.key],
        [this.valueKey]: item[this.valueKey],
        selected: item.selected || false
      };
      this.optionCheckArr.push(option);
      if(option.selected) {
        this.selectedOptionArr.push(item);
      }
    });

    // Set initial dropdown state
    if(this.selectedOptionArr.length > 0) {
      this.selectedLabel = `${this.selectedOptionArr.length} ${this.dropdownName} selected`;
    } else {
      this.selectedLabel = 'COMMON.SELECT';
    }

    // Keep reference of all options
    if(document.getElementsByClassName("menu-option-wrapper").length === 0) {
      this.optionCheckArr = [...this.optionArray];
    }
    this.documentClickHandler = (e: any) => {
      if (this.menu && !this.menu.nativeElement.contains(e.target)) {
        this.showMenu = false;
      }
    };

    document.addEventListener('click', this.documentClickHandler);
  }
  ngOnDestroy(): void {
    document.removeEventListener('click', this.documentClickHandler);
  }

  checkIfAllSelected() {
    if (this.optionArray.length === this.selectedOptionArr.length) {
      this.isSelectAll = true;
    } else {
      this.isSelectAll = false;
    }
  }

  ngOnChanges(changes) {
    if (changes.options && changes.options.currentValue) {
      this.options = changes.options.currentValue;
      this.optionArray = changes.options.currentValue;

      this.onSearch('', this.key);
      if (this.optionArray.length === 0) {
        this.selectedLabel = 'COMMON.SELECT';
        this.selectedOptionArr = [];
      } else {
        let newlySelectedArr = []
        this.selectedOptionArr.forEach((item) => {
          let obj = this.optionArray.find(el => el[this.key] === item[this.key]);
          if (obj) {
            obj.selected = true;
            newlySelectedArr.push(obj);
          }
        })
        this.selectedOptionArr = newlySelectedArr

        this.selectedLabel = this.selectedOptionArr.length > 0 ? `${this.selectedOptionArr.length} ${this.dropdownName} selected` : 'COMMON.SELECT';
      }
      
      this.checkIfAllSelected();
      this.ngOnInit();
    }
  }
  //   console.log(this.options, this.optionArray, this.optionCheckArr, this.selectedOptionArr)
  //   if(changes.options.currentValue){
  //     // this.dataChanged = true;
  //     // console.log('ON change data===>', this.options, this.optionCheckArr, this.selectedOptionArr)
  //     //   this.options = changes.options.currentValue;
  //     //   this.optionArray = changes.options.currentValue;
  //     //   this.optionCheckArr = []
  //     //   this.options.forEach((item, index) => {
  //     //     const selectedOption = this.selectedOptionArr.find(el => (el[this.key] === item[this.key] && (el[this.valueKey] === item[this.valueKey])));
  //     //     console.log(item, index, selectedOption, selectedOption&&selectedOption.length);
  //     //     this.optionCheckArr.push({
  //     //       [this.key]: item[this.key],
  //     //       [this.valueKey]: item[this.valueKey],
  //     //       selected: selectedOption&&selectedOption.selected? true: false
  //     //     });
  //     //   });
  //   }
  //   this.ngOnInit();
  //   // if(changes.options.currentValue){
  //   // }
  // }

  getSelectedOptions(arr) {
    let str1 = '';
    let str2 = '';
    let count = 0;
    const obj = {
      key: '',
      value: ''
    };
    arr.forEach(item => {
      if (item.selected) {
        if (str2) {
          str1 = `${str1},${item[this.valueKey]}`;
          str2 = `${str2},${item[this.key]}`;
        } else {
          str1 = item[this.valueKey];
          str2 = item[this.key];
        }
        count = count + 1;
      }
    });
    str2 = str2 ? str2 : 'Select';
    console.log(this.dropdownName);
    this.selectedLabel = count ? `${count} `+ this.translate.instant(this.dropdownName) + ' ' + this.translate.instant('COMMON.SELECT') : 'COMMON.SELECT';
    obj.key = str2;
    obj.value = str1;
    this.isSelectAll = count === this.options.length ? true : false;
    return obj;
  }

     /*
    // jscpd:ignore-start
  */
  public onClick(label, event) {
    const selected = this.getSelectedOptions(this.options);
    const currentlySelected = selected && selected.key && selected.key !== 'Select' ? (`${selected.key}`).split(',') : [];
    const selectedOption = this.optionCheckArr.find(item => item[this.key] === label[this.key]);
    if ((currentlySelected.length === this.maxSelection && !selectedOption.selected) || (currentlySelected.length === this.maxSelection-1 && selectedOption.selected)) {
      console.log('select only 2 options')
return false;
    } else {
      if (!this.disabled) {
        if (typeof this.options[0] === 'object') {
          this.value = label;
          if (this.key === 'description') {
            this.label = label.reasonCode + ' - ' + label[this.key];
            const selectedOption = this.optionCheckArr.find(item => item[this.key] === label[this.key]);
            selectedOption.selected = !selectedOption.selected;
            const isexist = this.selectedOptionArr.find(item => item[this.key] === label[this.key])
            if (!isexist) {
              this.selectedOptionArr.push(label);
            } else {
              this.selectedOptionArr = this.selectedOptionArr.filter((e) => {
                return e[this.key] !== label[this.key]
              })
            }
            const data = this.getSelectedOptions(this.optionCheckArr);

            this.label = data.key;
            this.selectedOptionsKey = data.value;
          } else {
            // this.label = label[this.key];
            const selectedOption = this.optionCheckArr.find(item => item[this.key] === label[this.key]);
            // this.optionCheckArr['selected'] = true;
            selectedOption.selected = !selectedOption.selected;
            const isexist = this.selectedOptionArr.find(item => item[this.key] === label[this.key])
            if (!isexist) {
              this.selectedOptionArr.push(label);
            } else {
              this.selectedOptionArr = this.selectedOptionArr.filter((e) => {
                return e[this.key] !== label[this.key]
              })
              // }
            }
            const data = this.getSelectedOptions(this.optionCheckArr);
            console.log(88888888888, data)
            this.label = data.key;
            this.selectedOptionsKey = data.value;
          }
        } else {

          this.value = label;
          this.label = label;
        }
        // this.showMenu = false;
        this.afterSelected.emit(this.selectedOptionsKey);
      }
    }
  }
  /*
      // jscpd:ignore-end
  */
 
 /*
    // jscpd:ignore-start
  */
  public onSingleClick(label) {
    if (!this.disabled) {
      if (typeof this.options[0] === 'object') {
        this.value = label;
        if (this.key === 'description') {
          this.label = label.reasonCode + ' - ' + label[this.key];
        } else {
          this.label = label[this.key];
          this.selectedLabel = label[this.key];
        }
      } else {
        this.value = label;
        this.label = label;
        this.selectedLabel = label;
      }
    }
    this.showMenu = false;
    this.afterSelected.emit(label[this.valueKey]);
  }
  /*
      // jscpd:ignore-end
  */

  onSelectAll(event) {
    this.isSelectAll = !this.isSelectAll;
    this.selectedOptionArr = []
    this.optionCheckArr.forEach(item => {
      if (this.isSelectAll) {
        item.selected = true;
        this.selectedOptionArr.push(item);
      } else {
        item.selected = false;
      }
    });
    this.selectedLabel = this.isSelectAll ? `${this.optionCheckArr.length} ${this.dropdownName} selected` : 'Select';
    // this.showMenu = false;
    const data = this.getSelectedOptions(this.optionCheckArr);
    this.label = data.key;
    this.selectedOptionsKey = data.value;
    this.afterSelected.emit(this.selectedOptionsKey);
  }
  onSearch(value, key) {
    this.optionCheckArr = this.search(value, key);
  }

  // **// Filter the states list and send back to populate the selectedStates**
  search(value: string, key: string) {
    if (value) {
      const filter = value.toLowerCase();
      let arr: any = this.optionArray;
      // return this.options.
      if (key !== 'description') {
        arr = arr.filter(option => (`${option[key]}`).toLowerCase().includes(filter));
      } else {
        arr = arr.filter(option => (`${option[this.valueKey]} - ${option[key]}`).toLowerCase().includes(filter));
      }
      // this.options = arr;
      if (arr.length === 0) {
        this.dataFound = false;
      } else {
        this.dataFound = true;
      }
      return arr;
    } else {
      this.dataFound = true;
      return this.optionArray;
    }
  }
}
