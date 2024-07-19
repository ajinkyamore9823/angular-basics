import { animate, state, style, transition, trigger } from '@angular/animations';
import { Component, EventEmitter, Input, OnInit, Output, SimpleChanges } from '@angular/core';

@Component({
  selector: 'lib-nested-tab-table',
  templateUrl: './nested-tab-table.component.html',
   /*
    // jscpd:ignore-start
  */
  styleUrls: ['./nested-tab-table.component.scss'],
  animations: [
    trigger('detailExpand', [
      state('collapsed', style({
        height: '0px',
        minHeight: '0',
        visibility: 'hidden'
      })),
      state('expanded', style({
        height: '*',
        visibility: 'visible'
      })),
      transition('expanded <=> collapsed', animate('225ms cubic-bezier(0.4, 0.0, 0.2, 1)')),
    ]),
  ],
})
export class NestedTabTableComponent implements OnInit {
  UPDATE = 'DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.UPDATE';
  CONFIGURATION_TABLES = 'DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.CONFIGURATION_TABLES';
  /*
    // jscpd:ignore-end
  */
  @Input() dataSource: any;
  @Input() forSoftware = true;
  @Output() rowClicked = new EventEmitter<any>();
  @Input() activeTab = this.UPDATE;
  @Input() tabs = [this.UPDATE, this.CONFIGURATION_TABLES];

  public displayedColumns = ['DEVICE_MANAEMENT.DEVICE_MONITORING.STATUS.SOFTWARE_COMPONENTS_FILE_NAME', 'DEVICE_MANAEMENT.DEVICE_MONITORING.STATUS.VERSION_NO', 'DEVICE_MANAEMENT.DEVICE_MONITORING.STATUS.COLLECTION_NAME', 'DEVICE_MANAEMENT.DEVICE_MONITORING.STATUS.DEVICE_TYPE', '#'];
  public expandedElement: any;

  toggleRow(element: any, index: number) {
    this.rowClicked.emit({element, index});
    if (element && element.children) {
      if (this.expandedElement === index) {
        this.expandedElement = null;
      } else {
        this.expandedElement = index;
      }
    }
  }

  constructor() { }

  ngOnInit(): void {
    this.process(this.dataSource);
  }

  ngOnChanges(changes: SimpleChanges) {
    this.process(this.dataSource);
  }

  process(data) {
    if (!data || !data.length) { return; }
    const labels = Object.keys(data[0]);
    if (labels.indexOf('children') > -1) {
      labels.splice(labels.indexOf('children'), 1);
      if (labels.indexOf('data') > -1) {
        labels.splice(labels.indexOf('data'), 1);
      }
      this.displayedColumns = [...labels, '#'];
      if (data[0].children.length > 0) {
        this.tabs = Object.keys(data[0].children);
      }
    } else {
      this.displayedColumns = labels;
    }
    return data;
  }

  selectedTab(tab) {
    this.activeTab = tab;
  }

}
