import { Component, OnInit, ViewChild, Input, AfterViewInit, OnDestroy, Output, EventEmitter } from '@angular/core';
import { FormControl } from '@angular/forms';
import { ReplaySubject, Subject, Subscription } from 'rxjs';
import { MatSelect } from '@angular/material';
import { takeUntil, take } from 'rxjs/operators';
import { PioneerFleetService, FleetOperator} from 'api-lib';

@Component({
  selector: 'kpit-paginated-fleet-dropdown',
  templateUrl: './paginated-fleet-dropdown.component.html',
  styleUrls: ['./paginated-fleet-dropdown.component.scss']
})
export class PaginatedFleetDropdownComponent implements OnInit, AfterViewInit, OnDestroy {

  public isLoadingDropdown = false;
  page = 1;
  pageSize = 1000;
  reportProgress = null;
  openedOneTime = false;
  fleetList: FleetOperator[] = [];
  fleetCount;
  fleetListSubscription: Subscription;

  @Input() error;
  @Input() isFormField = false;
  @Input() selectedFleet: any;
  @Input() selectedFleetId: any;
  @Output() public selectionChange = new EventEmitter<any>();
  @Output() public initialValueLoaded = new EventEmitter<any>();


  /** control for the selected fleet */
  public fleetCtrl: FormControl = new FormControl();

  /** control for the MatSelect filter keyword */
  public fleetFilterCtrl: FormControl = new FormControl();


  /** list of fleets filtered by search keyword */
  public filteredFleets: ReplaySubject<FleetOperator[]> = new ReplaySubject<FleetOperator[]>(1);


  @ViewChild('singleSelect', { static: true }) singleSelect: MatSelect;
  matSelectPanel = document.getElementsByClassName('mat-select-panel');

  /** Subject that emits when the component has been destroyed. */
  private _onDestroy = new Subject<void>();

  constructor(private serviceFleetOperator: PioneerFleetService) { }

  ngOnInit() {
    this.getFleetList();
  }


  /**
   * Iterates for fleet list
   */
  iterateForFleetList() {
    if (this.fleetList.length < this.fleetCount) {
      this.page = this.page + 1;
      this.getFleetList();
    } else {
      this.initialValueLoaded.emit(true);
    }
    return;
  }

  /**
   * Gets fleet list
   */
  getFleetList() {
    this.isLoadingDropdown = true;
    this.fleetListSubscription = this.serviceFleetOperator
        .pioneerGetFleetOperator(this.page, this.pageSize, 'body', this.reportProgress).subscribe((responseData) => {
        if (responseData.items) {
          this.fleetList = this.fleetList.concat(responseData.items);
          this.fleetCount = responseData.totalItems;
          if (!this.isFormField && !this.selectedFleet && !this.selectedFleetId && this.page === 1) {
            this.selectedFleet = this.fleetList[0];
            this.onFleetChange(this.selectedFleet);
            // set initial selection
            this.fleetCtrl.setValue(this.selectedFleet);
          } else {
            if (this.selectedFleetId && this.fleetList.filter(fleet => fleet.id === this.selectedFleetId).length > 0) {
              if (!this.selectedFleet) {
                const selectedFleetObject = this.fleetList.filter(fleet => fleet.id === this.selectedFleetId);
                this.selectedFleet = selectedFleetObject[0];
                this.fleetCtrl.setValue(selectedFleetObject[0]);
                this.onFleetChange(this.selectedFleet);
                this.initialValueLoaded.emit(true);
              }
            }
          }
          this.searchDropdown();
          this.filterFleets();
          this.isLoadingDropdown = false;
          this.iterateForFleetList();
        } else {
          this.fleetList = [];
          this.isLoadingDropdown = false;
        }
    }, (error) => {
      console.log(error);
    });
  }

  /**
   * Determines whether fleet change on
   * @param selectedFleet selected fleet Operator
   */
  onFleetChange(selectedFleet) {
    this.selectedFleet = selectedFleet;
    this.selectionChange.emit(selectedFleet);
  }

  /**
   * Initiate all values of dropdown
   */
  searchDropdown() {

  // load the initial fleet list
  this.filteredFleets.next(this.fleetList.slice());

  // listen for search field value changes
  this.fleetFilterCtrl.valueChanges
    .pipe(takeUntil(this._onDestroy))
    .subscribe(() => {
      this.filterFleets();
    });
  }

  ngAfterViewInit() {
     this.setInitialValue();
  }

  ngOnDestroy() {
    if (this.fleetListSubscription) {
      this.fleetListSubscription.unsubscribe();
    }
    this._onDestroy.next();
    this._onDestroy.complete();
  }

  /**
   * Sets the initial value after the filteredfleets are loaded initially
   */
  private setInitialValue() {
    this.filteredFleets
      .pipe(take(1), takeUntil(this._onDestroy))
      .subscribe(() => {
        // setting the compareWith property to a comparison function
        // triggers initializing the selection according to the initial value of the form control (i.e. _initializeSelection())

        this.singleSelect.compareWith = (a: FleetOperator, b: FleetOperator) => a.id === b.id;
      });
  }


  /**
   * Filters fleets as per search text
   * @returns  terminates function
   */
  filterFleets() {

    if (!this.fleetList) {
      return;
    }
    // get the search keyword
    let search = this.fleetFilterCtrl.value;
    if (!search) {
      this.filteredFleets.next(this.fleetList.slice());
      return;
    } else {
      search = search.toLowerCase();
    }
    // filter the fleets
    this.filteredFleets.next(
      this.fleetList.filter(fleet => fleet.companyName.toLowerCase().indexOf(search) > -1)
    );
  }


  /**
   * when drop down opens
   */
  openDropDown() {
   // this.matSelectPanel[0].addEventListener('scroll', this.scroll, true);
  }


  /**
   * On Scroll of paginated fleet dropdown component
   */
  scroll = (event): void => {

    if (this.matSelectPanel[0].scrollTop > this.matSelectPanel[0].scrollHeight - 500) {
      if ((this.fleetList.length < this.fleetCount) && !this.isLoadingDropdown && !this.fleetFilterCtrl.value) {
        console.log('api call', this.fleetCount);
        this.page = this.page + 1;
        this.getFleetList();
      }
    }
  }

}
