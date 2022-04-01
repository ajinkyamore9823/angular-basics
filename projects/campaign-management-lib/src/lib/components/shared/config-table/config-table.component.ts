import { animate, state, style, transition, trigger } from '@angular/animations';
import { Component, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges, ViewChildren } from '@angular/core';

@Component({
  selector: 'lib-config-table',
  templateUrl: './config-table.component.html',
  styleUrls: ['./config-table.component.scss'],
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
export class ConfigTableComponent implements OnInit, OnChanges {
  @ViewChildren('innerTables') innerTables: any;
  @Input() dataSource: any;
  @Input() forSoftware = true;
  @Input() forNewCampaign = true;

  @Output() rowClicked = new EventEmitter<any>();

  public displayedColumns = ['Software components file name', 'Version No.', 'Collection Name', 'Device Type', '#'];
  public innerDisplayedColumns = ['Component File Name', 'Version No.', 'Activation Time'];
  public expandedElement: any;
  public selectedRow : any;

  toggleRow(element: any, index: number) {
    if (this.forSoftware) {
      element.submanifest && (element.submanifest as any).length ? (this.expandedElement = this.expandedElement === element ? null : element) : null;
    }
    this.rowClicked.emit({element, index});
    if (element && element?.children?.length > 0) {
      if (this.expandedElement == index) {
        this.expandedElement = null;
      } else {
        this.expandedElement = index;
      }
    }
    // element.children && (element.children as any).length ? (this.expandedElement = this.expandedElement === element ? null : element) : null;
  }

  constructor() { }

  ngOnInit(): void {
    if (this.forSoftware) {
      this.dataSource = this.processSW(this.dataSource);
    } else {
      this.process(this.dataSource);
    }
  }

  ngOnChanges(changes: SimpleChanges) {
    if (this.forSoftware) {
      this.dataSource = this.processSW(this.dataSource);
    } else {
      this.process(this.dataSource);
    }
  }

  processSW(data) {
    const z = [];
    if (!data || !data.length) {
      return;
    }
    data.forEach(element => {
      const labels = Object.keys(element.OpSoftwareManifestCollection);
      labels.forEach(label => {
        const subs = [];
        const submanifests: Array<object> = element.OpSoftwareManifestCollection[label].submanifest.OpSoftwareSubmanifest;
        submanifests.forEach(sub => {
          const d = {};
          d['Activation Time'] = '';
          d['Version No.'] = sub['version-number'];
          d['Component File Name'] = sub['component-file-name'];
          subs.push(d);
        });
        const c = {
          'Collection Name': label,
          'Device Type': element.OpSoftwareManifestCollection.OpSoftwareManifest['device-type'],
          'Version No.': element.OpSoftwareManifestCollection.OpSoftwareManifest['version-num'],
          'Software components file name': element.OpSoftwareManifestCollection.OpSoftwareManifest['component-file-name'],
          submanifest: subs
        };
        z.push(c);
      });
    //  console.log('Z: ', z);
    });
    return z;
  }

  process(data) {
    if (!data || !data.length) { return; }
    const labels = Object.keys(data[0]);
    //console.log("labels>>>>>>>",labels,labels.indexOf('data'))
      if (labels.indexOf('data') > -1) {
        labels.splice(labels.indexOf('data'), 1);
      }
    if (labels.indexOf('children') > -1) {
      labels.splice(labels.indexOf('children'), 1);
      if (labels.indexOf('data') > -1) {
        labels.splice(labels.indexOf('data'), 1);
      }
      this.displayedColumns = [...labels, '#'];
      if (data[0].children.length > 0) {
        this.innerDisplayedColumns = Object.keys(data[0].children[0]);
      }
          //  console.log(this.displayedColumns,this.innerDisplayedColumns);

    } else {
      this.displayedColumns = labels;
    }
    return data;
  }

  mouseEnter(row) {
    if(this.forNewCampaign){
    this.selectedRow = row;

    }
  }

  mouseLeave(row) {
  if(this.forNewCampaign){
    this.selectedRow = null;

    }  }
}

