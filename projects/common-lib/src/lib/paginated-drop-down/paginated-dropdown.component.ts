import {
  Component, OnInit, ViewChild, Input, AfterViewInit, OnDestroy, Output, EventEmitter,
} from '@angular/core';
import { UntypedFormControl } from '@angular/forms';
import { ReplaySubject, Subject } from 'rxjs';
import { MatSelect } from '@angular/material/select';
import { takeUntil } from 'rxjs/operators';

@Component({
  selector: 'paginated-dropdown',
  templateUrl: './paginated-dropdown.component.html',
  styleUrls: ['./paginated-dropdown.component.scss']
})
export class PaginatedDropdownComponent implements OnInit, AfterViewInit, OnDestroy {

  @Input() isLoadingDropdown = true;
  openedOneTime = false;
  isFirstPage = true;
  listItems: any[] = [];
  @Input() set listitems(value) {
    if (value !== this.listItems && value.length !== 0) {
      this.listItems = value;
      this.parseResponse(value);
    }
  }

  get listitems() {
    return this.listItems;
  }

  @Input() listCount;

  @Input() error;
  @Input() isFormField = false;
  selectedItem: any;
  @Input() placeHolder: any;
  @Input() idOfItem;
  @Input() nameOfItem;
  @Input() selectedItemId: any;
  @Input() isDisabled = false;
  @Output() public selectionChange = new EventEmitter<any>();
  @Output() public initialValueLoaded = new EventEmitter<any>();


  /** control for the selected item */
  public dropdownCtrl: UntypedFormControl = new UntypedFormControl();

  /** control for the MatSelect filter keyword */
  public filterCtrl: UntypedFormControl = new UntypedFormControl();


  /** list of items filtered by search keyword */
  public filteredItems: ReplaySubject<any[]> = new ReplaySubject<any[]>(1);


  @ViewChild('singleSelect', { static: true }) singleSelect: MatSelect;
  matSelectPanel = document.getElementsByClassName('mat-select-panel');

  /** Subject that emits when the component has been destroyed. */
  private _onDestroy = new Subject<void>();

  constructor() { }

  ngOnInit() {
    this.dropdownCtrl.valueChanges.subscribe((value) => this.onItemChange(value));
    // listen for search field value changes
    this.filterCtrl.valueChanges
      .pipe(takeUntil(this._onDestroy))
      .subscribe(() => {
        this.filterItems();
      });
  }

  parseResponse(responseData) {
    if (responseData) {
      if (!this.isFormField && !this.selectedItem && !this.selectedItemId && this.isFirstPage) {
        this.selectedItem = responseData[0];
        this.dropdownCtrl.setValue(this.selectedItem);
        this.isFirstPage = false;
      } else {
        if (this.selectedItemId && responseData.filter(item => item[this.idOfItem] === this.selectedItemId).length > 0) {
          if (!this.selectedItem) {
            const selectedItemObject = responseData.filter(item => item[this.idOfItem] === this.selectedItemId);
            this.selectedItem = selectedItemObject[0];
            this.dropdownCtrl.setValue(this.selectedItem);
            this.initialValueLoaded.emit(true);
          }
        }
      }
      this.searchDropdown();
      this.filterItems();
    } else {
      this.listitems = [];
      this.isLoadingDropdown = false;
    }
  }

  /**
   * Determines whether item change on
   * @param selectedItem selected item
   */
  onItemChange(selectedItem) {
    this.selectedItem = selectedItem;
    this.selectionChange.emit(selectedItem);
  }

  /**
   * Initiate all values of dropdown
   */
  searchDropdown() {

    // load the initial fleet list
    this.filteredItems.next(this.listitems.slice());
  }

  ngAfterViewInit() {
  }

  ngOnDestroy() {
    this._onDestroy.next();
    this._onDestroy.complete();
  }


  // setting the compareWith property to a comparison function
  // triggers initializing the selection according to the initial value of the form control (i.e. _initializeSelection())
  compareWith = (a, b) => {
    return a && b && this.idOfItem && a[this.idOfItem] === b[this.idOfItem];
  }


  /**
   * Filters fleets as per search text
   * @returns  terminates function
   */
  filterItems() {

    if (!this.listitems) {
      return;
    }
    // get the search keyword
    let search = this.filterCtrl.value;
    if (!search) {
      this.filteredItems.next(this.listitems.slice());
      return;
    } else {
      search = search.toLowerCase();
    }
    // filter the items
    this.filteredItems.next(
      this.listitems.filter(item => {
        return item[this.nameOfItem].toLowerCase().indexOf(search) > -1;
      }));
  }
}
