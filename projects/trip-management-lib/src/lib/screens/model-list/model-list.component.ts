import { Component, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import * as utils from '../../utility'
import { PaginationComponent } from 'common-lib';
import { ColumnMode } from '@swimlane/ngx-datatable';
import { BatteryRangeControllerService } from 'api-lib';
@Component({
  selector: 'lib-model-list',
  templateUrl: './model-list.component.html',
  styleUrls: ['./model-list.component.scss']
})
export class ModelListComponent implements OnInit,OnChanges {

  rows = [];
  totalRowCount: number;

  CURR_PAGE: 1;
  PAGES = 0;
  pageSizeOptions = [];
  selectedPageSize = 5;
  paginatedRows: any[] = [];
  ColumnMode = ColumnMode;
  @ViewChild('ndgFPg') elPagination: any

  @Input() selectedAlgorithm;
  @Input() dataSetList: any = [];
  @Input() datasetId: any;
  @Input() selectedBatteryTitle: any;
  @ViewChild('selectedBattery') selectedBattery: any;

  @Output() datasetChange: EventEmitter<any> = new EventEmitter<any>();

  constructor(private router:Router,
    private batteryRangeControllerService:BatteryRangeControllerService) { }

  ngOnChanges(changes: SimpleChanges): void {
    console.log(this.selectedAlgorithm,this.datasetId,this.selectedBatteryTitle);

    if(this.selectedBatteryTitle && this.selectedBattery){
      this.selectedBattery.setValue(this.selectedBatteryTitle);
    }
    
    if(this.datasetId){
      this.getModelsList();
    } 
  }

  ngOnInit(): void {
    
  }

  navigateToTrainingResults(row) {
    this.router.navigate(['/screens/trip-mgmt/model-training-results'],
      { queryParams: { selectedAlgorithm: this.selectedAlgorithm, dataSetId: this.datasetId, selectedBatteryTitle: this.selectedBatteryTitle, modelId: row.modelId } });
  }

  afterPageSelected(page) {
    this.CURR_PAGE = page;
  }

  sort(event) {
    let sortArr = [...this.rows];
    if(event.sorts[0].dir == 'asc'){
      utils.sortAscTable(sortArr, event.sorts[0].prop)
    }else{
      utils.sortDescTable(sortArr, event.sorts[0].prop)
    }
    this.paginatedRows = PaginationComponent.processPages(sortArr, this.PAGES, this.selectedPageSize)
    this.PAGES = this.paginatedRows.length;
    this.CURR_PAGE = 1;    
  }

  onDatasetChange(event) {
    this.datasetId = event.dataSetId;
    this.selectedBatteryTitle = event.title
    localStorage.setItem('selectedDataset_training', this.datasetId);
    this.datasetChange.emit({datasetId:this.datasetId , selectedBatteryTitle:this.selectedBatteryTitle})
    this.getModelsList();
    
  }



  getModelsList() {

    this.rows = [];
    this.paginatedRows = [];
    this.totalRowCount = this.rows.length;

    this.batteryRangeControllerService.getModelsByAlgorithmIdAndDatSetIdUsingGET(this.datasetId, this.selectedAlgorithm).subscribe((response) => {
      this.rows = response.content;
      this.rows = [...this.rows];
      this.totalRowCount = this.rows.length;
      const parsedObjects = this.rows.map(str => { return {  modelId: str.modelId, dateCreated: str.dateCreated }; });
      this.rows = parsedObjects
      this.paginatedRows = PaginationComponent.processPages(this.rows, this.PAGES, this.selectedPageSize)
      this.PAGES = this.paginatedRows.length;
      this.CURR_PAGE = 1;

      window.dispatchEvent(new Event('resize'));
    });
  }

}
