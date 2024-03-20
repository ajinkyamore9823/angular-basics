import { Component, OnInit, Input, OnChanges, SimpleChanges, OnDestroy, Output, EventEmitter } from '@angular/core';
import { PaginationComponent } from '../pagination/pagination.component';
import { VehicleResourceService } from 'api-lib';
// import { IntercomService } from 'common-lib';
import { LocalStorageService } from '../services/local-storage.service';
import { IntercomService } from '../services/intercom.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'card-list-sidebar',
  templateUrl: './card-list-sidebar.component.html',
  styleUrls: ['./card-list-sidebar.component.scss']
})
export class CardListSidebarComponent implements OnInit, OnChanges, OnDestroy {
  sortKey = null;
  sortIndex = 0;
  sortOrder = true;
  showFilter: boolean = false;
  showvehicles: boolean = false;
  showtrips: boolean = false;
  // @Input() listOptions;
  @Input() listOptions = {
    sortKeys: [],
    sortLabels: [],
    list: [],
    onSelectItem: (item) => { },
    paginationEnabled: true,
    showDelete: false,
    onDeleteItem: (item) => { }
  };
  paginatedContent = [];
  // Pagination VARIABLES
  CURR_PAGE = 1;
  PER_PAGE = 18;
  PAGES = 1;
  searchModel: string;
  content = [];
  selectedModule;
  selectedVehicle = {};
  high = ['ZDMGAHRWXKB000301', 'ZDMGAHRWXKB000309', 'MAT907086JNL00219'];
  medium = ['ZDMGAHRWXKB000123', 'ZDMGAHRWXKB000310'];
  selectedCustomerSubscription: Subscription;
  selectedCustomerId;
  @Output() onGetVehicle: EventEmitter<any> = new EventEmitter<any>();

  constructor(public vehicleResourceService: VehicleResourceService,
    private localStorage: LocalStorageService,
    private intercom: IntercomService) { }

  ngOnDestroy(): void {
    this.selectedCustomerSubscription.unsubscribe();
  }

  ngOnInit(): void {

    console.log("kkkk", this.listOptions)
    this.selectedModule = JSON.parse(this.localStorage.getItem('selectedModule'));
    console.log("selected model", this.selectedModule)
    if (this.selectedModule === 'trip-mgmt11') {
      this.showtrips = true;

    }
    if (this.selectedModule === 'trip-mgmt') {
      this.getVehicle();
      this.selectedCustomerSubscription = this.intercom.getISub('selectedCustomer').subscribe(data => {
        this.selectedCustomerId = data.customerId
        this.getVehicle();
      });
    }
  }

  getVehicle() {
    this.showvehicles = true;
    this.vehicleResourceService.getVehicleUsingGET(undefined,this.selectedCustomerId).subscribe(response => {
      this.content = response;
      this.paginatedContent = PaginationComponent.processPages(this.content, this.PAGES, this.PER_PAGE);
      this.PAGES = this.paginatedContent.length;
      console.log(response, this);
      this.onGetVehicle.emit()
    })
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes.listOptions) {
      this.content = changes.listOptions.currentValue.list;
      console.log("kkkkk", this.content)
      if (!this.intercom.getPersist('selectedVehicle')) {
        this.selectSidebarItem(this.intercom.getPersist('selectedVehicle'));
        console.log("check", this.intercom.getPersist('selectedVehicle') )
      } else {
        this.selectSidebarItem(this.intercom.getPersist('selectedVehicle'))
      }
    }
  }

  afterPageSelected(page) {
    this.CURR_PAGE = page;
    this.paginatedContent = PaginationComponent.processPages(this.content, this.PAGES, this.PER_PAGE);
    this.PAGES = this.paginatedContent.length;
  }


  selectSidebarItem(item) {
    console.log("iiii", item)
    this.selectedVehicle = item;
    if (this.selectedModule === 'trip-mgmt') {
      // this.intercom.setPersist('selectedVehicle', item)
      this.localStorage.setItem('selectedVehicle', JSON.stringify(item));
    }
    if (this.selectedModule === 'trip-mgmt11') {
      // this.intercom.setPersist('selectedVehicle', item)
      this.localStorage.setItem('selectedVehicle', JSON.stringify(item));
    }
    this.listOptions.onSelectItem(item);
    // console.log('item from bar', item);
    // console.log('item from bar1', this.selectedItem);
  }

  onFilterClicked() {
    this.showFilter = !this.showFilter;
  }

  sortAlphabateically(data, key, sortOrder = true) {
    this.CURR_PAGE = 1;
    try {
      this.sortKey = key;
      if (sortOrder) {
        return data.sort((a, b) => {
          if (parseInt(a[key], 0)) {
            if (a[key] && b[key]) {
              if (parseInt(a[key], 0) < parseInt(b[key], 0)) { return -1; }
              if (parseInt(a[key], 0) > parseInt(b[key], 0)) { return 1; }
            } else { return 0; }
          } else {
            if (a[key] && b[key]) {
              if (a[key].toLowerCase() < b[key].toLowerCase()) { return -1; }
              if (a[key].toLowerCase() > b[key].toLowerCase()) { return 1; }
            } else { return 0; }
          }
        });
      } else {
        return data.sort((a, b) => {
          if (parseInt(a[key], 0)) {
            if (a[key] && b[key]) {
              if (parseInt(a[key], 0) > parseInt(b[key], 0)) { return -1; }
              if (parseInt(a[key], 0) < parseInt(b[key], 0)) { return 1; }
            } else { return 0; }
          } else {
            if (a[key] && b[key]) {
              if (a[key].toLowerCase() > b[key].toLowerCase()) { return -1; }
              if (a[key].toLowerCase() < b[key].toLowerCase()) { return 1; }
            } else { return 0; }
          }
        });
      }
    } catch (error) {

    }
  }


  afterSearch({ search, value }) {
    this.searchModel = search;
    if (this.listOptions.paginationEnabled) {
      this.sortOrder = true;
      if (this.searchModel === '') {
         this.content = this.listOptions.list;
        if (this.listOptions.sortKeys.length > 0) {
          this.content = this.content.filter(vehicle => vehicle["vin"].toLowerCase().indexOf(this.searchModel.toLowerCase()) >= 0)
        } else {
          this.sortAlphabateically(this.content, Object.keys(this.content[0])[this.sortIndex]);
        }
        this.paginatedContent = PaginationComponent.processPages(this.content, this.PAGES, this.PER_PAGE);
      } else {
        if (value.length > 0) {
          this.content = value;
          if (this.listOptions.sortKeys.length > 0) {
            this.sortAlphabateically(this.content, this.listOptions.sortKeys[0]);
          } else {
            this.sortAlphabateically(this.content, Object.keys(value[0])[this.sortIndex]);
          }
        } else {
          this.content = [];
        }
        this.paginatedContent = PaginationComponent.processPages(value, this.PAGES, this.PER_PAGE);
      }
      this.PAGES = this.paginatedContent.length;
    } else {
      if (this.searchModel === '') {
        // this.content = this.listOptions.list;
      } else {
        this.content = value;
      }
      this.sortOrder = true;
      if (this.listOptions.sortKeys.length > 0) {
        this.sortAlphabateically(this.content, this.listOptions.sortKeys[0]);
      } else {
        this.sortAlphabateically(this.content, Object.keys(this.content[0])[this.sortIndex]);
      }

    }

  }

  getConnectionColor(item) {
    if (this.selectedModule === 'trip-mgmt') {
      if (item?.vehicleId === this.selectedVehicle['vehicleId']) {
        return 'selected-card'
      } else {
        return '';
      }
    }else if (this.selectedModule === 'trip-mgmt11') {
      if (item?.tripId === this.selectedVehicle['tripId']) {
        return 'selected-card'
      } else {
        return '';
      }
    }
  }

  getBorderColor(vin) {
    if (this.high.includes(vin)) {
      return '5px solid #df1e16'
    } else if (this.medium.includes(vin)) {
      return '5px solid #ffa400'
    } else {
      return '5px solid #239237'
    }
  }
}
