import { Component, OnInit } from '@angular/core';
import { MatTableDataSource } from '@angular/material/table';
import { PackageVersionResourceService } from 'api-lib';

@Component({
  selector: 'lib-packages-details',
  templateUrl: './packages-details.component.html',
  styleUrls: ['./packages-details.component.css']
})
export class PackagesDetailsComponent implements OnInit {
  contentOptions = {
    createBtn: 'New Package',
    cancleBtn: '',
    tab: ['Package Details'],
    onCancleClicked: () => { },
  };
  innerDisplayedColumns = ['Component File Name', 'Version No.'];
  displayedColumns: string[] = ['Name', 'Description', 'Target Device', 'Effective Date', 'Upload Information'];
 innerDataSource = [];
  dataSource = new MatTableDataSource<any>();
  constructor(
        public packageService : PackageVersionResourceService

  ) { }

  ngOnInit(): void {
    this.getPackageData();
        this.dataSource.data = [{ Name: 783, Description: 'asd234sdwe', 'Target Device': 'Target', 'Effective Date': new Date(), 'Upload Information': 'Joe Allen' }]

  }

    getPackageData(){
    
    this.packageService.getPackageVersionBySearchCriteriaUsingPOST({
  "filter_criteria": "{\"content_type\":\"SOFTWARE\"}"
} as any).subscribe((data:any)=>{
      console.log("sw data",data);
      this.dataSource.data = data.content.map(x=>{
        return {Name : x.title, Description : x.description || x.targetType,'Target Device' : x.target, 'Effective Date': x.activationTime, 'Upload Information': x.uploadInformation || x.version}
      });
    }) 
  }

}
