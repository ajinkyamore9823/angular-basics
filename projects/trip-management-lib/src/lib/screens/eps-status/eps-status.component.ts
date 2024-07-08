import { Component, EventEmitter, Input, OnInit, Output, SimpleChanges } from '@angular/core';
import { ColumnMode } from '@swimlane/ngx-datatable';
import { BatteryRangeControllerService } from 'api-lib';
import { PaginationComponent } from 'common-lib';
import { EpsDataService } from '../../service/eps-data.service';
@Component({
  selector: 'lib-eps-status',
  templateUrl: './eps-status.component.html',
  styleUrls: ['./eps-status.component.scss']
})
export class EpsStatusComponent implements OnInit {

  @Input() dataSetList: any;
  @Input() datasetId: any;
  @Input() selectedBatteryTitle: any;
  @Input() selectedAlgorithm: any;
  @Output() datasetChange = new EventEmitter<any>();


  totalRowCount;
  selectedPageSize = 5;
  ColumnMode = ColumnMode;
  paginatedRows: any = []
  rows: any = [];
  CURR_PAGE = 0;
  PAGES

  constructor(private epsDataService: EpsDataService
  ) { }

  ngOnInit(): void {
    this.getData()
  }

  // ngOnChanges(changes: SimpleChanges): void {

  //   if (this.selectedBatteryTitle || this.datasetId ) {
  //     this.getData()
  //   }
  // }


  /*
    // jscpd:ignore-start
  */
  getData() {
    this.rows = [];
    this.paginatedRows = [];
    this.totalRowCount = this.rows.length;

    this.epsDataService.getEpsStatusData(this.datasetId).subscribe((resp) => {
      const tempData = [];
      resp.forEach(element => {
        const data = {};
        data['dateCreated'] = element.createdAt;
        data['endDatetime'] = element.endedAt;
        data['jobType'] = element.category;
        data['status'] = element.status;
        tempData.push(data);
      });
      this.rows = [...tempData];
      this.totalRowCount = this.rows.length;
      this.paginatedRows = PaginationComponent.processPages(this.rows, this.PAGES, this.selectedPageSize)
      this.PAGES = this.paginatedRows.length;
      this.CURR_PAGE = 1;
    });
  }
  /*
    // jscpd:ignore-end
  */

  onDatasetChange(event) {
    this.datasetId = event.dataSetId;
    this.selectedBatteryTitle = event.title;
    localStorage.setItem('selectedDataset_training_eps', this.datasetId);
    this.getData();
    this.datasetChange.emit({ datasetId: event.dataSetId, selectedBatteryTitle: event.title })
  }

  afterPageSelected(page) {
    this.CURR_PAGE = page;
  }

  sort(event) {
    let sortArr = [...this.rows];
    if (event.sorts[0].dir == 'asc') {
      this.sortAscObj(sortArr, event.sorts[0].prop)
    } else {
      this.sortDescObj(sortArr, event.sorts[0].prop)
    }
    this.paginatedRows = PaginationComponent.processPages(sortArr, this.PAGES, this.selectedPageSize)
    this.PAGES = this.paginatedRows.length;
    this.CURR_PAGE = 1;
  }

  sortAscObj(list, key) {
    function compare(a, b) {
      a = a[key];
      b = b[key];
      var type = (typeof (a) === 'string' ||
        typeof (b) === 'string') ? 'string' : 'number';
      var result;
      if (type === 'string') result = a.localeCompare(b);
      else result = a - b;
      return result;
    }
    return list.sort(compare);
  }

  /*
    // jscpd:ignore-start
  */
  sortDescObj(list, key) {
    function compare(a, b) {
      a = a[key];
      b = b[key];
      var type = (typeof (a) === 'string' ||
        typeof (b) === 'string') ? 'string' : 'number';
      var result;
      if (type === 'string') result = b.localeCompare(a);
      else result = b - a;
      return result;
    }
    return list.sort(compare);
  }
   /*
    // jscpd:ignore-end
  */

}
