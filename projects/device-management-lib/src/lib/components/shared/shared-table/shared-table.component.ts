import { animate, state, style, transition, trigger } from '@angular/animations';
import { Component, Input, OnInit, ViewChildren } from '@angular/core';

@Component({
  selector: 'lib-shared-table',
  templateUrl: './shared-table.component.html',
  styleUrls: ['./shared-table.component.css'],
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
  @ViewChildren('innerTables') innerTables: any;
  @Input() dataSource: any;

  public displayedColumns = ['CAMPAIGN NAME', 'UPDATE STATUS', 'TIMESTAMP', "#"];
  updateItems = [{ stepName: 'Download accepted', status: 'COMMPLETED' }, { stepName: 'Package Updated', status: 'COMMPLETED' }, { stepName: 'Manifest updated', status: 'COMMPLETED' }]
  public expandedElement: any;
  tabs = ["Update", "Configuration tables"]
  activeTab = 'Update';
  toggleRow(element: any) {
    console.log(element);
    this.expandedElement = this.expandedElement === element ? null : element;
  }
  constructor() { }

  ngOnInit(): void {
    this.dataSource = [];
    for (let index = 0; index < 20; index++) {
      this.dataSource.push({
        "CAMPAIGN NAME": "OpSoftwareManifest " + index,
        "UPDATE STATUS": "47",
        "TIMESTAMP": new Date(),

        "Software components file name": "C3E-UpgradeSet.zip",
        Update: this.updateItems,
        "Configuration tables": [{ stepName: 'Config table Download accepted', status: 'COMMPLETED' }, { stepName: 'Package Updated', status: 'COMMPLETED' }, { stepName: 'Manifest updated', status: 'COMMPLETED' }]

      })

    }
  }
  selectedTab(tab) {
    this.activeTab = tab
  }

}
