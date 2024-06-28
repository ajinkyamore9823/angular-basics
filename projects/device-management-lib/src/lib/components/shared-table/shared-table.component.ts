import { animate, state, style, transition, trigger } from '@angular/animations';
import { Component, EventEmitter, Input, OnInit, Output, ViewChildren } from '@angular/core';

@Component({
  selector: 'lib-shared-table',
  templateUrl: './shared-table.component.html',
  styleUrls: ['./shared-table.component.css'],
  /*
    // jscpd:ignore-start
  */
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
export class SharedTableComponent implements OnInit {
/*
    // jscpd:ignore-end
  */
  @ViewChildren('innerTables') innerTables: any;
  @Input() dataSource: any;

  @Input() displayedColumns = ['CAMPAIGN NAME', 'UPDATE STATUS', 'TIMESTAMP', '#'];
  @Input() updateItems = [
    { stepName: 'Download accepted', status: 'COMMPLETED' },
    { stepName: 'Package Updated', status: 'COMMPLETED' },
    { stepName: 'Manifest updated', status: 'COMMPLETED' }
  ];

  public expandedElement: any;
   /*
    // jscpd:ignore-start
  */
  @Input() tabs = ['Update', 'Configuration tables'];
  @Input() activeTab = 'Update';
  @Output() rowClicked = new EventEmitter<any>();

  constructor() {}

  dummyData = {
    'CAMPAIGN NAME AND ID': 'Campaign xyz, Campaign ID',
    'UPDATE STATUS': 'In Progress',
    TIMESTAMP: new Date().toDateString(),
    Update: this.updateItems,
    'Configuration tables': [
      { stepName: 'Config table Download accepted', status: 'COMMPLETED' },
      { stepName: 'Package Updated', status: 'COMMPLETED' },
      { stepName: 'Manifest updated', status: 'COMMPLETED' }
    ]
  };
  /*
      // jscpd:ignore-end
  */

  toggleRow(element: any, index) {
    this.rowClicked.emit({element, index});
    this.expandedElement = this.expandedElement === element ? null : element;
  }

  ngOnInit(): void {
    if (!this.dataSource) {
      this.dataSource = [];
      for (let index = 0; index < 20; index++) {
        this.dataSource.push({ ...this.dummyData, 'CAMPAIGN NAME AND ID': 'Campaign xyz, Campaign ID ' + index });
      }
    }
  }

  selectedTab(tab) {
    console.log('Tab: ', tab);
    this.activeTab = tab;
  }



}
