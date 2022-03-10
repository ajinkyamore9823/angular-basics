import { Component, OnInit } from '@angular/core';
import { MatTableDataSource } from '@angular/material/table';
import { ActivatedRoute, Router } from '@angular/router';
import { PackageVersionResourceService } from 'api-lib';
import { IntercomService } from 'common-lib';
import { ContentDataMappingResourceService } from 'api-lib';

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
    public intercom: IntercomService,
    public router: Router,
    public packageService: PackageVersionResourceService,
    private contentDataMappingResourceService : ContentDataMappingResourceService,
    private route: ActivatedRoute
  ) { }

  id:any;

  ngOnInit(): void {
        this.id = this.route.snapshot.paramMap.get('id')
this.getContentData();
    //this.getPackageData();
    this.intercom.setSelectedModule('software-mgmt');
  }

  onPackageClicked() {
    this.router.navigateByUrl('/screens/software-management/new');
  }

  getPackageData() {
    const params = {filter_criteria: '{"content_type":"SOFTWARE"}'};
    this.packageService.getPackageVersionBySearchCriteriaUsingPOST(params as any).subscribe((data: any) => {
      console.log('sw data', data);
      this.dataSource.data = data.content.map(x => {
        return {
          Name : x.title,
          Description : x.description || x.targetType,
          'Target Device' : x.target,
          'Effective Date': x.activationTime,
          'Upload Information': x.uploadInformation || x.version,
          children: []
        };
      });
    });
  }

  getContentData(){
    this.contentDataMappingResourceService.getAllContentVersionByPackageVersionIdUsingGET(this.id).subscribe((data:any)=>{
      console.log("contebt data",data);
         this.dataSource.data = data.content.map(x => {
        return {
          Name : x.title,
          Description : x.description || x.targetType,
          'Target Device' : x.target,
          'Effective Date': x.activationTime,
          'Upload Information': x.uploadInformation || x.version,
          children: []
        };
      });
    })
  }

}
