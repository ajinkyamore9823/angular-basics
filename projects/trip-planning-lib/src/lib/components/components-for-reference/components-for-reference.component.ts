import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'lib-components-for-reference',
  templateUrl: './components-for-reference.component.html',
  styleUrls: ['./components-for-reference.component.scss']
})
export class ComponentsForReferenceComponent implements OnInit {


  mainContentOptions = {
    tabs: ['sample 1','sample 2']
  };
  activeSlide: string = 'sample 1';



  constructor() { }

  ngOnInit(): void {
  }

}
