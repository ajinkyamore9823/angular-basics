import { animate, state, style, transition, trigger } from '@angular/animations';
import { Component, EventEmitter, Input, OnChanges, OnInit, Output, Renderer2, SimpleChanges, ViewChildren } from '@angular/core';
import { DeviceControllerService } from 'api-lib';


@Component({
  selector: 'app-nested-collapsible-table',
  templateUrl: './nested-collapsible-table.component.html',
  styleUrls: ['./nested-collapsible-table.component.scss'],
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
export class NestedCollapsibleTableComponent implements OnInit, OnChanges {
  @ViewChildren('innerTables') innerTables: any;
  @Input() dataSource: any;
  @Input() isdownload: any;
  @Input() forSoftware = true;
  @Input() openedElement: any = false;
  @Output() rowClicked = new EventEmitter<any>();
  @Output() download = new EventEmitter<string>();

  callParent(data:any): void {
    this.download.next(data);
  }
  // @Output() innerDisplayColumns = new EventEmitter<any>();

  fontStyleBold = 'font-weight: normal';

  public displayedColumns = ['Software components file name', 'Version No.', 'Collection Name', 'Device Type', '#'];
  public innerDisplayedColumns = ['Component File Name', 'Version No.', 'Activation Time'];
  public expandedElement: any;
  selectionCustomer;
  
  

  toggleRow(element: any, index: number) {
    if (this.forSoftware) {
      element.submanifest && (element.submanifest as any).length ? (this.expandedElement = this.expandedElement === element ? null : element) : null;
    }
    this.rowClicked.emit({element, index});
    if (element && element.children.length > 0) {
      if (this.expandedElement === index) {
        this.expandedElement = null;
      } else {
        this.expandedElement = index;
      }
    }
    else if(element && element.children.length == 0){
      if (this.expandedElement === index) {
        this.expandedElement = null;
      } else {
        this.expandedElement = 0;
      }}
  }

  constructor(
    private deviceControllerService:DeviceControllerService,
    private renderer:Renderer2
  ) { }

  ngOnInit(): void {
    console.log(this.isdownload)
    if (this.forSoftware) {
      this.dataSource = this.processSW(this.dataSource);
    } else {
      this.process(this.dataSource);
    }
    if (typeof this.openedElement === 'number') {
      this.expandedElement =  0; // this.openedElement; // parseInt(this.openedElement, 0);
      this.fontStyleBold = 'font-weight: bold';
    }
    console.log('Opened Element: ', typeof this.openedElement);
  }

  ngOnChanges(changes: SimpleChanges) {
    if (this.forSoftware) {
      this.dataSource = this.processSW(this.dataSource);
    } else {
      this.process(this.dataSource);
    }
    if (typeof this.openedElement === 'number') {
      this.expandedElement =  0; // this.openedElement; // parseInt(this.openedElement, 0);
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
      console.log('Z: ', z);
    });
    return z;
  }

  process(data) {
    if (!data || !data.length) { return; }
    const labels = Object.keys(data[0]);
    if (labels.indexOf('children') > -1) {
      labels.splice(labels.indexOf('children'), 1);
      if (labels.indexOf('data') > -1) {
        labels.splice(labels.indexOf('data'), 1);
      }
      if (typeof this.openedElement === 'number') {
        this.displayedColumns = [...labels];
      } else {
        this.displayedColumns = [...labels, '#'];
      }
      if (data[0].children.length > 0) {
        this.innerDisplayedColumns = Object.keys(data[0].children[0]);
      }
    } else {
      this.displayedColumns = labels;
    }
    return data;
  }

  snakeToHypen = str => str.toLowerCase().replace(/([-_ ][a-z])/g, group =>
    group
      .toUpperCase()
      .replace(' ', '-')
  )
  // downloadFile(event:any){
  //   console.log(event);
  //   if(event?.fileId){
  //     this.deviceControllerService.downloadFileUsingGET(this.selectionCustomer.customerId,event?.fileId,this.snakeToHypen(localStorage.getItem('upload title')),'DEVICE_TYPE').subscribe(data =>{
  //     //  console.log(data);
      
  //     },error =>{
  //       if(error?.url){
  //         const link = this.renderer.createElement('a');
  //     link.setAttribute('target', '_blank');
  //     link.setAttribute('href', error['error']['text']);
  //     window.open(error['error']['text'], "_blank");
  //     console.log('File download completed');
  //       }
  //     })
      
  //   }
    
  // }
  

 
}
