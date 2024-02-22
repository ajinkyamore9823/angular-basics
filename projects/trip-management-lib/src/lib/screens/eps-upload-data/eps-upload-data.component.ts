import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'lib-eps-upload-data',
  templateUrl: './eps-upload-data.component.html',
  styleUrls: ['./eps-upload-data.component.scss']
})
export class EpsUploadDataComponent implements OnInit {

  dataTypeOptions = [
    {
      dataType: 'Test Data'
    },
    {
      dataType: 'Train Data'
    }
  ]
  selectedDataType: string;
  activeSlide = 'Upload Data';
  mainContentOptions = {
    tabs: ['Upload Data']
  };
  constructor(
    private router: Router,
  ) { }

  ngOnInit(): void {
  }


  afterTabSelected(label) {
    this.activeSlide = label;
  }

  submitCall() {
  }

  onCancelClick() {
    this.router.navigateByUrl(`/screens/trip-mgmt/electric-power-steering/Data Management`);
  }

  afterDataTypeSelect(event) {
  }
}
