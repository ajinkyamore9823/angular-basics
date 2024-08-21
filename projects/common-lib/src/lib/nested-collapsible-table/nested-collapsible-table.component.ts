import { animate, state, style, transition, trigger } from '@angular/animations';
import { Component, EventEmitter, Input, OnChanges, OnInit, Output, Renderer2, SimpleChanges, ViewChildren } from '@angular/core';
import { MatTableDataSource } from '@angular/material/table';
import { DeviceControllerService } from 'api-lib';


@Component({
  selector: 'app-nested-collapsible-table',
  templateUrl: './nested-collapsible-table.component.html',
   /*
    // jscpd:ignore-start
 */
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
      transition('expanded <=> collapsed', animate('400ms cubic-bezier(0.4, 0.0, 0.2, 1)')),
    ]),
  ],
})
export class NestedCollapsibleTableComponent implements OnInit, OnChanges {

  SOFTWARE_COMPONENTS_FILE_NAME = 'DEVICE_MANAEMENT.DEVICE_MONITORING.DEVICE_MANIFEST.SOFTWARE_COMPONENTS_FILE_NAME';
  VERSION_NO = 'DEVICE_MANAEMENT.DEVICE_MONITORING.DEVICE_MANIFEST.VERSION_NO';
  DDVERSION = 'DEVICE_MANAEMENT.DEVICE_MONITORING.DEVICE_MANIFEST.DDVERSION';
  DEVICE_TYPE = 'DEVICE_MANAEMENT.DEVICE_MONITORING.DEVICE_MANIFEST.DEVICE_TYPE';
   /*
    // jscpd:ignore-end
 */
  @ViewChildren('innerTables') innerTables: any;
  @Input() dataSource: any;
  @Input() isdownload: any;
  @Input() forSoftware = true;
  @Input() openedElement: any = false;
  @Output() rowClicked = new EventEmitter<any>();
  @Output() download = new EventEmitter<string>();
  @Input() isTableCollapsable = true;

  callParent(data:any): void {
    this.download.next(data);
  }
  // @Output() innerDisplayColumns = new EventEmitter<any>();

  fontStyleBold = 'font-weight: normal';

  public displayedColumns = [this.SOFTWARE_COMPONENTS_FILE_NAME, this.VERSION_NO, this.DDVERSION, this.DEVICE_TYPE, '#'];
  public innerDisplayedColumns = ['Component File Name', 'Version No.', 'Activation Time'];
  public expandedElement: any;
  selectionCustomer;
  
  

  toggleRow(element: any, index) {
    this.rowClicked.emit({element, index});
    if(this.expandedElement == index){
      this.expandedElement = -1;
    }else{
      this.expandedElement = index;
    }
  }

  constructor(
    private deviceControllerService:DeviceControllerService,
    private renderer:Renderer2
  ) { }

  
  ngOnInit(): void {
    this.debugOutput(); 
    // console.log("datasource>>>>>>>>>>.", this.dataSource);
    if (this.forSoftware) {
      this.dataSource = this.processSW(this.dataSource);
    } else {
      this.process(this.dataSource);
    }
    
    if (typeof this.openedElement === 'number') {
      this.expandedElement = this.openedElement;
      this.fontStyleBold = 'font-weight: bold';
    }
    this.expandedElement = -1;
    
    // console.log('Opened Element: ', typeof this.openedElement);
    // console.log('Data source:', this.dataSource);
  }
  
  
  ngOnChanges(changes: SimpleChanges) {
    this.debugOutput(); 
    if (this.forSoftware) {
      this.dataSource = this.processSW(this.dataSource);
    } else {
      if(this.dataSource){
        this.process(this.dataSource);
      }
    }
    if (typeof this.openedElement === 'number') {
      // this.expandedElement = this.openedElement;
    }
    if (changes.dataSource && changes.dataSource.currentValue) {
      this.dataSource = changes.dataSource.currentValue;
    }
  }
   private debugOutput() {
    // console.log("Data Source:", this.dataSource);
    // console.log("Displayed Columns:", this.displayedColumns);
    // console.log("Expanded Element:", this.expandedElement);
  }
  processSW(data: any[]): any[] {
    const processedData = [];
    
    if (Array.isArray(data)) {
      data.forEach(element => {
        const subs = [];
  
        // Handle multiple submanifests
        if (Array.isArray(element.ModuleDownloadDescriptor)) {
          element.ModuleDownloadDescriptor.forEach(sub => {
            const d = {
              'VERSION NUMBER': sub.UpdateVersion,
              'COMPONENT FILE NAME': sub['File-name']
            };
  
            subs.push(d);
          });
        } else if (typeof element.ModuleDownloadDescriptor === 'object') {
          // Handle single submanifest
          const sub = element.ModuleDownloadDescriptor;
          const d = {
            'VERSION NUMBER': sub.UpdateVersion,
            'COMPONENT FILE NAME': sub['File-name']
          };
  
          subs.push(d);
        }
  
        const c = {
          'DDVERSION': 'VehicleDownloadDescriptor',
          'DEVICE TYPE': element.ModuleDownloadDescriptor['device-type'],
          'VERSION NUMBER': element.ModuleDownloadDescriptor.UpdateVersion,
          'FILE NAME': element.ModuleDownloadDescriptor['File-name'],
          submanifest: subs
        };
  
        processedData.push(c);
      });
    }
  
    return processedData;
  }

  /*
    // jscpd:ignore-start
  */
  process(data: any[]): any[] {
    if (!data || !data.length) {
      return [];
    }
  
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
  /*
    // jscpd:ignore-end
  */
  
  snakeToHypen = (str: string): string => str.toLowerCase().replace(/([-_ ][a-z])/g, group =>
    group
      .toUpperCase()
      .replace(' ', '-')
  );
  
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