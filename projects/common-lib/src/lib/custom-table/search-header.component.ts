import { Component } from '@angular/core';
import { IHeaderParams } from 'ag-grid-community';
import { AssetUrlPipe } from '../kpit-component/pipes/asseturl.pipe';
// import { AssetUrlPipe } from '../pipes/asseturl.pipe';

@Component({
 template: `<img  (click)="onButtonClick()" [src]="transformedUrl" alt="img" />`,
 styles: [
   `
     button {
       background-color: #4caf50;
       color: white;
       border: none;
       padding: 5px 10px;
       cursor: pointer;
       border-radius: 4px;
     }
     button:hover {
       background-color: #45a049;
     }
   `,
 ],
 providers:[AssetUrlPipe]
})

// <img [src]="'img/search-icon.svg' | assetUrl" alt="">
export class SearchHeaderComponent {
  private params: IHeaderParams;

  transformedUrl = '';
  
  constructor(private assetUrlPipe: AssetUrlPipe) {
    this.transformedUrl = this.assetUrlPipe.transform('img/search-icon.svg');
  }
  
  agInit(params: IHeaderParams): void {
    this.params = params;
  }
  
  onButtonClick() {
    // Access the parent component's method to toggle the row
    const parentComponent = this.params.context.componentParent;
    parentComponent.toggleRow();
  }
  

}
