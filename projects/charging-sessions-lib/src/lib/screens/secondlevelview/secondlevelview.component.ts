import { Component } from '@angular/core';
import {  ChargingSessionsDatasRow } from '../../models/ChargingSessionsDataRow';
import { CommonserviceService } from '../../services/commonservice.service';
import { Router } from '@angular/router';
@Component({
  selector: 'app-secondlevelview',
  templateUrl: './secondlevelview.component.html',
  styleUrls: ['./secondlevelview.component.scss']
})
export class SecondlevelviewComponent {
  selectedRow: ChargingSessionsDatasRow | null = null;
  chargingSessionsData: ChargingSessionsDatasRow[] = [];
  constructor(private selectedRowService: CommonserviceService, private router: Router) {}

   /*
    // jscpd:ignore-start
  */
  displayedColumns: string[] = [
    'checkbox', // New column for checkbox
    'sessionId',
    'vehicleId',
    'chargingStationId',
     'EvseId',
    'locationId',
    
  ];
  isChecked(row: any): boolean {
    // Add your logic here to determine whether the checkbox should be checked for the given row
    return row.selected; // Assuming the row object has a 'selected' property indicating whether it's selected
  }
  toggleCheckbox(row: ChargingSessionsDatasRow): void {
    row.selected = !row.selected;
    // if (row.selected) {
    //   this.selectedRowService.selectedRowData = row;
    // } else {
    //   this.selectedRowService.selectedRowData = null;
    // }
  }
   setPointerCursor(): void {
    // Set the CSS cursor property to pointer on hover
    document.body.style.cursor = 'pointer';
  }
  ngOnInit(): void {
    //this.selectedRow = this.selectedRowService.selectedRowData;
    // Example data - replace this with your actual data
    this.chargingSessionsData = [
      {
        Slnumber: '1',
        sessionId: '1F9F0FFF1CFB01',
        vehicleId: '12',
        chargingStationId: '23',
        EvseId: '33',
        locationId: '45',
        startTime: '11/10/2023 17:46',
        endTime: '11/10/2023 17:47',
        startSoc: '44',
        endSoc: '45',
        selected:true,
        user:'Not Reported'
      },
      {
        Slnumber: '2',
        sessionId: '1F9F0FFF1CFB01',
        vehicleId: '12',
        chargingStationId: '21',
        EvseId: '15',
        locationId: '52',
        startTime: '11/10/2023 17:24',
        endTime: '11/10/2023 17:45',
        startSoc: '50',
        endSoc: '55',
        selected:true,
        user:'Not Reported'
      },
      {
        Slnumber: '3',
        sessionId: '1F9F0FFF1CFB01',
        vehicleId: '15',
        chargingStationId: '12',
        EvseId: '13',
        locationId: '25',
        startTime: '11/10/2023 16:54',
        endTime: '11/10/2023 16:54',
        startSoc: '20',
        endSoc: '25',
        selected:true,
        user:'Not Reported'
      },
      {
        Slnumber: '4',
        sessionId: '1F9F0FFF1CFB01',
        vehicleId: '12',
        chargingStationId: '14',
        EvseId: '13',
        locationId: '34',
        startTime: '11/10/2023 16:54',
        endTime: '11/10/2023 16:54',
        startSoc: '30',
        endSoc: '60',
        selected:true,
        user:'Not Reported'
      },
      {
        Slnumber: '5',
        sessionId: '1F9F0FFF1CFB01',
        vehicleId: '12',
        chargingStationId: '15',
        EvseId: '14',
        locationId: '53',
        startTime: '11/10/2023 14:50',
        endTime: '11/10/2023 14:51',
        startSoc: '40',
        endSoc: '60',
        selected:true,
        user:'Not Reported',
      },
     
    ];

    // Set the data source with your array
    
  }
  /*
    // jscpd:ignore-end
  */
  navigateToDetailsPage(row: ChargingSessionsDatasRow): void {
    // Use the router to navigate to the details page with the row information
    this.router.navigate(['/detail']); // Replace 'details' with your actual route
  }


  goToSelectedTable()
  {
    this.router.navigateByUrl("/screens/charging-sessions/first-level-analysis")
  }
}
