import {
  animate,
  state,
  style,
  transition,
  trigger,
} from "@angular/animations";
import {
  Component,
  EventEmitter,
  Input,
  OnInit,
  Output,
  SimpleChanges,
  ViewChildren,
} from "@angular/core";
import { Sort } from "@angular/material/sort";

@Component({
  selector: "lib-accordian-table",
  templateUrl: "./accordian-table.component.html",
  styleUrls: ["./accordian-table.component.scss"],
  animations: [
    trigger("detailExpand", [
      state("collapsed", style({ height: "0px", minHeight: "0" })),
      state("expanded", style({ height: "*" })),
      transition(
        "expanded <=> collapsed",
        animate("225ms cubic-bezier(0.4, 0.0, 0.2, 1)")
      ),
    ]),
  ],
})
export class AccordianTableComponent implements OnInit {
  @Input() dataSource: any;
  @Input() forSoftware = true;
  @Input() forDetails = true;
  @Input() forNewCampaign = false;
  @Input() openedElement: any = false;
  @Input() componentName: string;
  @Input() cols = [];
  @Output() batchRowClicked = new EventEmitter<any>();
  @Output() statusClicked = new EventEmitter<any>();
  @Output() onSortTrigger = new EventEmitter<any>();
  @Input() childTableData: any;
  public childDisplayedColumns = [
    "Device Sr No.",
    "Device Type",
    "OTA Status",
    "Timestamp",
  ];
  public displayedColumns = [
    "Software components file name",
    "Version No.",
    "Collection Name",
    "Device Type",
    "#",
  ];
  public expandedElement: any = null;
  fontStyleBold = "font-weight: normal";
  closedToggle = "img/closed.png";
  openedToggle = "img/opened.png";
  isDesc: boolean = false;
  
  constructor() {}

  ngOnChanges(changes: SimpleChanges) {
    this.process(this.dataSource);
    if (changes?.childTableData?.currentValue) {
      this.childTableData = changes.childTableData.currentValue;
      this.process(this.childTableData, "child");
    }
  }

  ngOnInit(): void {
    this.process(this.dataSource);
    if (this.cols.length > 0) {
      this.displayedColumns = this.cols;
    }

    this.expandedElement = null;
  }

  toggleSecondChildTable(element: any) {
    element.data.isExpanded = !element.data.isExpanded;
    if(element.data.isExpanded) {
      this.batchRowClicked.emit(element);
    }
    
    this.dataSource.forEach(vehicle=>{
      if(vehicle.data.vehicleId != element.data.vehicleId) {
        vehicle.data.isExpanded = false;
      }
    })
  }

  process(data, table = "parent") {
    if (!data || !data?.length) {
      console.error("Data is empty or undefined");
      return;
    }
    const labels = Object.keys(data[0]);
    if (labels.indexOf("data") > -1) {
      labels.splice(labels.indexOf("data"), 1);
    }
    if (table == "parent") {
      this.displayedColumns = labels;
    } else {
      this.childDisplayedColumns = labels;
    }
    return data;
  }

  toggleExpand(element: any) {
    this.childTableData = [];
    this.expandedElement = this.expandedElement === element ? null : element;
  }

  showStatusHistory(element,childElement){
    this.statusClicked.emit({...element?.data,...childElement?.data});
  }


  sort(property) {
    this.dataSource.forEach(vehicle=>{
      vehicle.data.isExpanded = false;
    });
    
    this.isDesc = !this.isDesc;
    // this.column = property;
    let direction = this.isDesc ? 1 : -1;
    this.dataSource.sort(function (a, b) {
      if (a[property] < b[property]) {
        return -1 * direction;
      } else if (a[property] > b[property]) {
        return 1 * direction;
      } else {
        return 0;
      }
    });

    this.dataSource = JSON.parse(JSON.stringify(this.dataSource));
  }

  sortData(sort: Sort) {
      this.onSortTrigger.emit(sort);
    }
}
