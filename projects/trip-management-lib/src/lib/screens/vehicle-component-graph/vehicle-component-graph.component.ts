import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'lib-vehicle-component-graph',
  templateUrl: './vehicle-component-graph.component.html',
  styleUrls: ['./vehicle-component-graph.component.scss']
})
export class VehicleComponentGraphComponent implements OnInit {

  mainContentOptions = {
    tabs: ['Engine Oil']
  };
  activeSlide: string = 'Engine Oil';

  constructor() { }

  ngOnInit(): void {
  }

}
