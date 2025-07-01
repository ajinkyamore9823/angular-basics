import { Component, EventEmitter, Input, OnInit, Output, ViewChild, ViewChildren, OnChanges } from '@angular/core';

@Component({
  selector: 'app-select-search-poc',
  templateUrl: './select-search.component.html',
  styleUrls: ['./select-search.component.scss']
})
export class SelectSearchPocComponent implements OnInit, OnChanges {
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
  @Input() public valueBadge: string;
  @Input() public showBadge: false;
  selectedLabel: any //= 'Select';
  optionArray: any;
  @Output() public afterSelected: EventEmitter<any> = new EventEmitter();
  @Output() public afterSaving: EventEmitter<any> = new EventEmitter();
  @Output() public afterClosing: EventEmitter<any> = new EventEmitter();
  optionCheckArr: any = [];
  selectedOptionArr: any = [];
  @Input() public isSelectAll: boolean;
  selectedOptionsKey = '';
  @Input() public searchPlaceholder: string;
  @Input() public dropdownName: string;
  dataFound = false;
  @Input() maxSelection: any;
  @Input() showSelectAll = true;
  @Input() getObjectAfterSelection: boolean = false;
  @Input() saveCancelBtn:boolean = false;
  @Input() showLabel:boolean = false;
  filteredArray=[]
  constructor() {
    // this.isSelectAll = false;
  }

  ngOnInit(): void {
    console.log(this)
    this.options = this.options ? this.options : [];
    this.dataFound = this.options.length > 0 ? true : false;
    this.optionArray = this.options ? this.options : [];
    this.optionCheckArr = []
    this.searchPlaceholder = this.searchPlaceholder ? this.searchPlaceholder : 'Search';
    if (this.selectedOptionArr.length > 0) {
      this.options.forEach((item) => {
        const isAvailable = this.selectedOptionArr.find(el => el[this.key] === item[this.key])
        this.optionCheckArr.push({
          [this.key]: item[this.key],
          [this.valueKey]: item[this.valueKey],
          [this.valueBadge]:item[this.valueBadge],
          selected: isAvailable && isAvailable.selected ? true : false
        });
      });
    } else {
      this.options.forEach((item) => {
        this.optionCheckArr.push({
          [this.key]: item[this.key],
          [this.valueKey]: item[this.valueKey],
          [this.valueBadge]:item[this.valueBadge],
          selected: item.selected ? true : false
        });
      });
    }

    const data = this.getSelectedOptions(this.optionCheckArr);
    this.selectedOptionsKey = data.value;

    console.log("KAN 2- ", this.optionCheckArr);
    document.addEventListener('click', (e) => {
      if (this.menu && !this.menu.nativeElement.contains(e.target)) {
        this.showMenu = false;
      } else {
        // this.showMenu = true;
      }
      if (document.getElementsByClassName("menu-option-wrapper").length === 0) {
        this.optionCheckArr = this.optionArray;
      }
    });
    console.log(55555555, this.value, this.selectedLabel)
    if (this.selectedLabel == undefined || this.selectedLabel == null) {
      if (this.value) {
        this.selectedLabel = this.value;
      }
      else {
        this.selectedLabel = 'Select';
      }
    }
  }

  checkIfAllSelected() {
    if (this.optionArray.length === this.selectedOptionArr.length) {
      this.isSelectAll = true;
    } else {
      this.isSelectAll = false;
    }
  }

  ngOnChanges(changes) {
    console.log("Selected Label:", this.selectedLabel);
    if (changes.options && changes.options.currentValue) {
      this.options = changes.options.currentValue;
      this.optionArray = changes.options.currentValue;

      this.onSearch('', this.key);
      if (this.optionArray.length === 0) {
        this.selectedLabel = 'Select';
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
        let selectedObject = {}
        if(this.showLabel){
          this.optionArray.forEach((item) => {
            if(item.selected){
              selectedObject = item;
              this.selectedOptionArr.push(item);
            }
          })
          this.selectedLabel = this.selectedOptionArr.length > 1 ? `${this.selectedOptionArr.length} ${this.dropdownName} selected` :
          this.selectedOptionArr.length == 1 ? `${selectedObject[this.key]}`:
          `${this.dropdownName}`;
        }else{
          this.selectedLabel = this.selectedOptionArr.length > 0 ? `${this.selectedOptionArr.length} ${this.dropdownName} selected` : 'Select';
        }
       
      }
      if (this.getObjectAfterSelection) {
        this.selectedLabel = null;
      }
      this.checkIfAllSelected();
      if (this.getObjectAfterSelection) {
        this.initialize();
        return;
      }
      this.ngOnInit();

    }
  }

  initialize() {
    this.optionCheckArr = []
    this.searchPlaceholder = this.searchPlaceholder ? this.searchPlaceholder : 'Search';
    if (this.selectedOptionArr.length > 0) {
      this.options.forEach((item) => {
        const isAvailable = this.selectedOptionArr.find(el => el[this.key] === item[this.key])
        this.optionCheckArr.push({
          [this.key]: item[this.key],
          [this.valueKey]: item[this.valueKey],
          selected: isAvailable && isAvailable.selected ? true : false
        });
      });
    } else {
      this.optionCheckArr = this.optionArray;
    }
    document.addEventListener('click', (e) => {
      if (this.menu && !this.menu.nativeElement.contains(e.target)) {
        this.showMenu = false;
      } else {
        // this.showMenu = true;
      }
      if (document.getElementsByClassName("menu-option-wrapper").length === 0) {
        this.optionCheckArr = this.optionArray;
      }
    });
    console.log(55555555, this.value, this.selectedLabel)
    if (this.selectedLabel == undefined || this.selectedLabel == null) {
      if (this.value) {
        this.selectedLabel = this.value;
      } else {
        this.selectedLabel = 'Select';
      }
    }
  }


  getSelectedOptions(arr) {
    let str1 = '';
    let str2 = '';
    let count = 0;
    const obj = {
      key: '',
      value: ''
    };
    let selectedObject = {};
    arr.forEach(item => {
      if (item.selected) {
        selectedObject = item;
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
    if(this.showLabel){
      this.selectedLabel = count>1 ? `${count} ${this.dropdownName} selected` : count == 1? selectedObject[this.key] :`${this.dropdownName}`;
    }
    else{
      this.selectedLabel = count ? `${count} ${this.dropdownName} selected` : 'Select';
    }
    obj.key = str2;
    obj.value = str1;
    this.isSelectAll = count === this.options.length ? true : false;
    return obj;
  }

  public onClick(label, event) {
    const selected = this.getSelectedOptions(this.optionCheckArr);
    const currentlySelected = selected && selected.key && selected.key !== 'Select' ? (`${selected.key}`).split(',') : [];
    const selectedOption = this.optionCheckArr.find(item => item[this.key] === label[this.key]);
    if ((currentlySelected.length === this.maxSelection && !selectedOption.selected) || (currentlySelected.length === this.maxSelection - 1 && selectedOption.selected)) {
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
    if (this.getObjectAfterSelection) {
      this.afterSelected.emit(label);
      return;
    }
    this.afterSelected.emit(label[this.valueKey]);
  }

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
    this.filteredArray=this.search(value, key);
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

  onCancelClicked(){
    this.showMenu = false;
    this.afterClosing.emit({});
  }

  onSaveClicked(){ 
    this.afterSaving.emit((this.selectedOptionsKey+'').split(','));
    this.showMenu = false;
  }

  toggleMenu() {
    this.showMenu = !this.showMenu;
  
    if (this.showMenu) {
      this.filteredArray = null; 
      this.optionCheckArr = [...this.options]; 
      this.dataFound = true;
    }
    if (this.showBadge) {
      this.afterClosing.emit({});
    }
  }

  clearSelection(event: Event): void {
    event.stopPropagation();
    this.selectedLabel = this.dropdownName;
    this.afterSelected.emit(null);
 }
  
}
