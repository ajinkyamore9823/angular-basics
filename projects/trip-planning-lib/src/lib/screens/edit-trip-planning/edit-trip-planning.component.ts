import { Component, OnInit } from '@angular/core';
import { ColumnMode } from '@swimlane/ngx-datatable';


interface Option {
  name: string;
  description: string;
}

@Component({
  selector: 'lib-edit-trip-planning',
  templateUrl: './edit-trip-planning.component.html',
  styleUrls: ['./edit-trip-planning.component.scss']
})

export class EditTripPlanningComponent implements OnInit {

  public mainContentOptions = {
    tabs: ['Trip Name']
  };
  public activeSlide = 'Trip Name';
  public ColumnMode = ColumnMode;
  public rows = [
    {
      'makeModel': "K.Car",
      'registrationNo': 'M ZS7299',
      'vin': '1N4AL1D96C260042',
      'driverScore': 8.1,
      'driver': "James"
    },
    {
      'makeModel': "K.Car",
      'registrationNo': 'M ZS7299',
      'vin': '1N4AL1D96C260042',
      'driverScore': 8.1,
      'driver': "James"
    },
    {
      'makeModel': "K.Car",
      'registrationNo': 'M ZS7299',
      'vin': '1N4AL1D96C260042',
      'driverScore': 8.1,
      'driver': "James"
    },
    {
      'makeModel': "K.Car",
      'registrationNo': 'M ZS7299',
      'vin': '1N4AL1D96C260042',
      'driverScore': 8.1,
      'driver': "James"
    },
    {
      'makeModel': "K.Car",
      'registrationNo': 'M ZS7299',
      'vin': '1N4AL1D96C260042',
      'driverScore': 8.1,
      'driver': "James"
    },
    {
      'makeModel': "K.Car",
      'registrationNo': 'M ZS7299',
      'vin': '1N4AL1D96C260042',
      'driverScore': 8.1,
      'driver': "James"
    }];
  public rows1 = [];
  options: Option[] = [
    { name: 'Option 1', description: 'Description 1' },
    { name: 'Option 2', description: 'Description 2' },
    // Add more options as needed
  ];
  filteredOptions: Option[] = [];
  searchText = '';


  // table config
  public CURR_PAGE = 1;
  public PAGES = 10;
  public selectedPageSize = 10;
  public paginatedRows = [];
  public pageSizeOptions = [
    { value: "5" },
    { value: "10" },
    { value: "15" },
    { value: "20" },
    { value: "25" },
  ];

  constructor() { }

  ngOnInit(): void {
    this.filteredOptions = this.options;
  }

  public onCreateTripClick() {}

  filterOptions() {
    this.filteredOptions = this.options.filter(option =>
      option.name.toLowerCase().includes(this.searchText.toLowerCase()) ||
      option.description.toLowerCase().includes(this.searchText.toLowerCase())
    );
  }

}
