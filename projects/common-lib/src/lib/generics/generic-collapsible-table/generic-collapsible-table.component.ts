import { animate, state, style, transition, trigger } from '@angular/animations';
import { Component, Input, OnInit, ViewChildren } from '@angular/core';

@Component({
  selector: 'lib-generic-collapsible-table',
  templateUrl: './generic-collapsible-table.component.html',
  styleUrls: ['./generic-collapsible-table.component.css'],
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
export class GenericCollapsibleTableComponent implements OnInit {
  @ViewChildren('innerTables') innerTables: any;
  @Input() dataSource: any;

  @Input() displayedColumns = ['CAMPAIGN NAME', 'UPDATE STATUS', 'TIMESTAMP', "#"];
  @Input() updateItems = [{ stepName: 'Download accepted', status: 'COMMPLETED' }, { stepName: 'Package Updated', status: 'COMMPLETED' }, { stepName: 'Manifest updated', status: 'COMMPLETED' }]
  public expandedElement: any;
  @Input() tabs = ["Update", "Configuration tables"]
  @Input() activeTab = 'Update';
  toggleRow(element: any) {
    console.log(element);
    this.expandedElement = this.expandedElement === element ? null : element;
  }
  constructor() { }

  ngOnInit(): void {

    if (!this.dataSource) {
      this.dataSource = []
      for (let index = 0; index < 20; index++) {
        this.dataSource.push({
          "CAMPAIGN NAME": "Campaign xyz, Campaign ID " + index,
          "UPDATE STATUS": "Software component update",
          "TIMESTAMP": new Date().toDateString(),
          Update: this.updateItems,
          "Configuration tables": [{ stepName: 'Config table Download accepted', status: 'COMMPLETED' }, { stepName: 'Package Updated', status: 'COMMPLETED' }, { stepName: 'Manifest updated', status: 'COMMPLETED' }]
        })

      }
    }
    console.log(this.dataSource)
  }
  selectedTab(tab) {
    this.activeTab = tab
  }

}
