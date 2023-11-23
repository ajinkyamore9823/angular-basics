import { Component, Input, OnInit } from '@angular/core';
import { MatTableDataSource } from '@angular/material/table';

@Component({
  selector: 'lib-vehicles-used-screen',
  templateUrl: './vehicles-used-screen.component.html',
  styleUrls: ['./vehicles-used-screen.component.scss']
})
export class VehiclesUsedScreenComponent implements OnInit {

  @Input() driverId : number;

  constructor() { }

  vehiclesDisplayedColumns: string[] = ['VEHICLE REGISTRATION', '# TRIPS', 'TOTAL DISTANCE', 'FAULTS', 'ALERTS',' '];

  vehiclestDataSource = new MatTableDataSource<any>([
    { 'VEHICLE REGISTRATION': 'CHA-DU-01-100010', '# TRIPS': 1, 'TOTAL DISTANCE': 123.25, 'FAULTS': 'POAO8','ALERTS':'Geofence in triggered','FAULTS_CNT':'+3','ALERTS_CNT':'+3' },
    { 'VEHICLE REGISTRATION': 'CHA-1AC-169', '# TRIPS': 1, 'TOTAL DISTANCE': 4.41, 'FAULTS': 'POAO8','ALERTS':'Overspeeding, ','FAULTS_CNT':'+3','ALERTS_CNT':'+3' },
    { 'VEHICLE REGISTRATION': 'CHA-1AA-041', '# TRIPS': 1, 'TOTAL DISTANCE': 123.57, 'FAULTS': 'POAO8','ALERTS':'Overspeeding, ','FAULTS_CNT':'+3','ALERTS_CNT':'+3' },
    { 'VEHICLE REGISTRATION': 'CHA-1AC-199', '# TRIPS': 4, 'TOTAL DISTANCE': 11.10, 'FAULTS': 'POAO8','ALERTS':'Geofence in triggered','FAULTS_CNT':'+3','ALERTS_CNT':'+3' },
  ]);

  ngOnInit(): void {
  }

}
