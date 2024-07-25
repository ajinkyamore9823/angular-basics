import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'lib-vehicle-component-graph',
  templateUrl: './vehicle-component-graph.component.html',
  styleUrls: ['./vehicle-component-graph.component.scss']
})
export class VehicleComponentGraphComponent implements OnInit {

  compGraphInfo: any = {};
  mainContentOptions = {
    tabs: [this.compGraphInfo.name]
  };
  activeSlide: string = this.compGraphInfo.name;

  constructor(private router:Router, private activatedRoute:ActivatedRoute) { }

  ngOnInit(): void {
    this.activatedRoute.queryParams.subscribe( resp => {
      this.compGraphInfo=JSON.parse(resp.info);
      this.activeSlide=this.compGraphInfo.name;
    });
  }

}
