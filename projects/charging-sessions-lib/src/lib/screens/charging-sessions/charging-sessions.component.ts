import { Component, ViewChild } from '@angular/core';
import { MatTableDataSource } from '@angular/material/table';
import { MatTableModule } from '@angular/material/table';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { Router } from '@angular/router';
import { ChargingSessionsDataRow } from '../../models/ChargingSessionsDataRow';
import { DatePipe } from '@angular/common';
import { MatSnackBar } from '@angular/material/snack-bar';
import { FileUploadServiceService } from '../../services/file-upload-service.service';
import { CommonserviceService } from '../../services/commonservice.service';

@Component({
  selector: 'app-charging-sessions',
  templateUrl: './charging-sessions.component.html',
  styleUrls: ['./charging-sessions.component.scss'],
})
export class ChargingSessionsComponent {
  // upload files
  showFiles = false;
  fileUploaded: string = '';
  files: any[] = [];
  selectedFileIndex: number = -1;
  fileUploadSuccessful = false;
  receivedFileName: any = '';
  apiResponse: any;
  transformedData: any;
  uploadWarning : string = "Please Select the file to upload."
  showWarning: boolean = false;

  // get txtFiles response
  textFiles = [
    {
      name: 'tablenamelist.txt',
      size: 1357,
    },
    {
      name: 'CurrentDemand.txt',
      size: 1329,
    },
    {
      name: 'sample_2.txt',
      size: 2700786142,
    },
    {
      name: 'sample_1.txt',
      size: 762530374,
    },
    {
      name: 'output.txt',
      size: 81,
    },
    {
      name: 'currentDemand.txt',
      size: 1303,
    },
  ];

  displayedColumns: string[] = [
    'checkbox',
    'sessionId',
    'vehicleId',
    'EVCCID',
    'EvseId',
    'locationId',
    'startTime',
    'endTime',
    'startSoc',
    'endSoc',
    'duration',
  ];
  isChecked(row: any): boolean {
    // Add your logic here to determine whether the checkbox should be checked for the given row
    return row.selected; // Assuming the row object has a 'selected' property indicating whether it's selected
  }

  toggleCheckbox(row: ChargingSessionsDataRow): void {
    row.selected = !row.selected;
    if (row.selected) {
      this.commonservice.selectedRowData = row;
    } else {
      this.commonservice.selectedRowData = null;
    }
  }

  @ViewChild(MatPaginator) paginator!: MatPaginator;

  totalRecords: number = 0;
  pageSize: number = 5;
  pageNumber: any;
  chargingSessionsData: any[] = [];

  dataSource: MatTableDataSource<any> = new MatTableDataSource<any>();

  constructor(
    private router: Router,
    private _snackBar: MatSnackBar,
    private fileUploadService: FileUploadServiceService,
    private commonservice: CommonserviceService
  ) {}

  ngOnInit(): void {
    // Example data - replace this with your actual data
    // this.chargingSessionsData = [
    //   {
    //     Slnumber: '1',
    //     sessionId: '1F9F0FFF1CFB01A0',
    //     vehicleId: '3BV-AA0004',
    //     chargingStationId: 'AX10054963_01',
    //     EvseId: 'AX10054963_01',
    //     locationId: 'DL0240B1GN8C00005R',
    //     startTime: '2024-03-14 13:04:58',
    //     endTime: '2024-03-14 13:12:20.53',
    //     startSoc: '44',
    //     endSoc: '45',
    //   },
    //   {
    //     Slnumber: '2',
    //     sessionId: '1F9F0FFF1CFB01A1',
    //     vehicleId: '3BV-AA0004',
    //     chargingStationId: 'EVB-P22080373',
    //     EvseId: 'EVB-P22080373',
    //     locationId: 'DL0240B1GN8C00005R',
    //     startTime: '11/10/2023 17:24',
    //     endTime: '11/10/2023 17:45',
    //     startSoc: '50',
    //     endSoc: '55',
    //   },
    //   {
    //     Slnumber: '3',
    //     sessionId: '1F9F0FFF1CFB01A2',
    //     vehicleId: '3BV-AA0004',
    //     chargingStationId: 'EVB-P22080373',
    //     EvseId: 'EVB-P22080373',
    //     locationId: 'EVB-P22080373',
    //     startTime: '11/10/2023 16:54',
    //     endTime: '11/10/2023 16:54',
    //     startSoc: '20',
    //     endSoc: '25',
    //   },
    //   {
    //     Slnumber: '4',
    //     sessionId: '1F9F0FFF1CFB01A3',
    //     vehicleId: '3BV-AA0004',
    //     chargingStationId: 'AX10054963_02',
    //     EvseId: 'AX10054963_02',
    //     locationId: 'EVB-P22080373',
    //     startTime: '11/10/2023 16:54',
    //     endTime: '11/10/2023 16:54',
    //     startSoc: '30',
    //     endSoc: '60',
    //   },
    //   {
    //     Slnumber: '5',
    //     sessionId: '1F9F0FFF1CFB01A4',
    //     vehicleId: '3BV-AA0004',
    //     chargingStationId: 'EVB-P22080373',
    //     EvseId: 'EVB-P22080373',
    //     locationId: 'EVB-P22080373',
    //     startTime: '11/10/2023 14:50',
    //     endTime: '11/10/2023 14:51',
    //     startSoc: '40',
    //     endSoc: '60',
    //   },
    //   {
    //     Slnumber: '6',
    //     sessionId: '1F9F0FFF1CFB01A5',
    //     vehicleId: '3BV-AA0004',
    //     chargingStationId: 'EVB-P22080373',
    //     EvseId: 'EVB-P22080373',
    //     locationId: 'DL0240B1GN8C00005R',
    //     startTime: '11/10/2023 14:45',
    //     endTime: '11/10/2023 14:46',
    //     startSoc: '70',
    //     endSoc: '80',
    //   },
    //   {
    //     Slnumber: '7',
    //     sessionId: '1F9F0FFF1CFB01A6',
    //     vehicleId: '3BV-AA0005',
    //     chargingStationId: 'AX10054963_03',
    //     EvseId: 'AX10054963_03',
    //     locationId: 'DL0240B1GN8C00005R',
    //     startTime: '11/10/2023 14:40',
    //     endTime: '11/10/2023 14:41',
    //     startSoc: '40',
    //     endSoc: '50',
    //   },
    //   {
    //     Slnumber: '8',
    //     sessionId: '1F9F0FFF1CFB01A7',
    //     vehicleId: '3BV-AA0005',
    //     chargingStationId: 'EVB-P22080373',
    //     EvseId: 'EVB-P22080373',
    //     locationId: 'AL0012A1GNCV00427E',
    //     startTime: '11/10/2023 14:38',
    //     endTime: '11/10/2023 14:42',
    //     startSoc: '20',
    //     endSoc: '70',
    //   },
    //   {
    //     Slnumber: '9',
    //     sessionId: '1F9F0FFF1CFB01A8',
    //     vehicleId: '3BV-AA0005',
    //     chargingStationId: 'EVB-P22080373',
    //     EvseId: 'EVB-P22080373',
    //     locationId: 'AL0012A1GNCV00427E',
    //     startTime: '11/10/2023 14:33',
    //     endTime: '11/10/2023 14:35',
    //     startSoc: '65',
    //     endSoc: '90',
    //   },
    //   {
    //     Slnumber: '10',
    //     sessionId: '1F9F0FFF1CFB01A9',
    //     vehicleId: '3BV-AA0005',
    //     chargingStationId: 'AX10054963_04',
    //     EvseId: 'AX10054963_04',
    //     locationId: 'AL0012A1GNCV00427E',
    //     startTime: '11/10/2023 13:13',
    //     endTime: '11/10/2023 13:54',
    //     startSoc: '40',
    //     endSoc: '60',
    //   },
    //   {
    //     Slnumber: '11',
    //     sessionId: '1F9F0FFF1CFB01A10',
    //     vehicleId: '3BV-AA0005',
    //     chargingStationId: 'EVB-P22080373',
    //     EvseId: 'EVB-P22080373',
    //     locationId: 'AL0012A1GNCV00427E',
    //     startTime: '11/10/2023 13:11',
    //     endTime: '11/10/2023 13:11',
    //     startSoc: '10',
    //     endSoc: '15',
    //   },
    // ];

    const storedData = sessionStorage.getItem('chargingSessionsData');
    if (storedData) {
      this.chargingSessionsData = JSON.parse(storedData);
    } else {
      this.chargingSessionsData = [];
    }
    this.dataSource = new MatTableDataSource(this.chargingSessionsData);
    this.dataSource.paginator = this.paginator;
  }

  ngAfterViewInit() {
    this.dataSource.paginator = this.paginator;
  }

  navigateToDetailsPage(row: any): void {
    // Use the router to navigate to the details page with the row information
    this.router.navigate(['/detail']); // Replace 'details' with your actual route
  }

  setPointerCursor(): void {
    // Set the CSS cursor property to pointer on hover
    document.body.style.cursor = 'pointer';
  }

  uploadClick() {
    // invoked when user clicks on upload file text on UI. Will load a popup displaying available txt files
    this.showFiles = true;
    this.fileUploaded = '';
    this.fileUploadService.getTxtFiles().subscribe({
      next: (res) => {
        if (res?.success) {
          this.files = res?.data;
          //console.log('files names data:::', this.files);
        } else {
          this.openSnackBar('Internal server error !', 'close');
        }
      },
      error: (err) => {
        this.openSnackBar('Internal server error !', 'close');
      },
    });
  }

  openSnackBar(message: string, action: string) {
    //Opens a snack bar with given message
    this._snackBar.open(message, action);
  }

  highlight_row(index: number) {
    // highlights selected file on popup
    this.selectedFileIndex = index;
  }

  Upload_File() {
    // selects a file from popup

    this.fileUploaded = this.files[this.selectedFileIndex].name;
    this.showFiles = false;
    //console.log("this is the selected file:::", this.fileUploaded );

    this.fileUploadSuccessful = true;

    this.fileUploadService.parseFile(this.fileUploaded).subscribe({
      next: (res) => {
        if (res?.success) {
          //success logif goes here
          this.receivedFileName = res.fileName;
          console.log('received file name is:::', this.receivedFileName);
          this.apiResponse = res.data;
          console.log('received raw data is:::: ', this.apiResponse);

          console.log('static data is:::: ', this.chargingSessionsData);

          if (this.apiResponse && this.apiResponse.length > 0) {
            // Update local storage
            this.chargingSessionsData.push(...this.apiResponse);
            sessionStorage.setItem(
              'chargingSessionsData',
              JSON.stringify(this.chargingSessionsData)
            );

            // Update data source
            this.dataSource.data = this.chargingSessionsData;
          }
          // this.chargingSessionsData.push(this.transformedData)
          console.log('static data new is:::: ', this.chargingSessionsData);
        } else {
          this.openSnackBar('Error in uploading file !', 'close');
        }
      },
      error: (err) => {
        this.openSnackBar('Internal server error !', 'close');
      },
    });
  }

  clearsessionStorage() {
    sessionStorage.removeItem(' ');
    this.chargingSessionsData = [];
    this.dataSource.data = [];

  }

  navigateToAnalyticView () 
  {
    this.router.navigateByUrl('/screens/charging-sessions/first-level-analysis');
  }

}
