import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ErrorHandlingService } from "common-lib";

@Component({
  selector: 'lib-root-certificate',
  templateUrl: './root-certificate.component.html',
  styleUrls: ['./root-certificate.component.scss']
})
export class RootCertificateComponent implements OnInit {

  dataUploadForm: FormGroup;
  year: number;
  countries = [];
  selectedCountry: string;
  states = [];
  selectedState: string;
  cities = [];
  selectedCity:string;

  constructor(
    private formBuilder: FormBuilder,
    public errorHandlingService: ErrorHandlingService,

  ) { }

  ngOnInit(): void {
    this.createForm();
    this.dataUploadForm.get('year').valueChanges.subscribe(value => {
      this.updateDays(value);
    })
  }

  createForm() {
    this.dataUploadForm = this.formBuilder.group({
      rootName: ["", [Validators.required,Validators.pattern(/^(?! )[A-Za-z0-9 ]*$/),
      Validators.minLength(3), Validators.maxLength(20)]],
      organizationName: ["", [Validators.required,Validators.pattern(/^(?! )[A-Za-z0-9 ]*$/),
      Validators.minLength(3), Validators.maxLength(20)]],
      year : [1],
      days: ['365 days'],
      prefixName: ["", [Validators.required,Validators.minLength(3), Validators.maxLength(20)]],
    });
  }

  onIncrement() {
    let currentYear = this.dataUploadForm.get('year').value;
    if (currentYear < 10) {
      this.dataUploadForm.get('year').setValue(currentYear + 1);
    }
  }
   
  onDecrement() {
    let currentYear = this.dataUploadForm.get('year').value;
    if (currentYear > 1) {
      this.dataUploadForm.get('year').setValue(currentYear - 1);
    }
  }

  updateDays(years: number) {
    const days = years * 365;
    this.dataUploadForm.get('days').setValue(`${days} days`);
  }

  afterSelectingCountry(event) {
    console.log(event);
  }

  afterSelectingState(event) {
    console.log(event);
  }
  
  afterSelectingCity(event) {
    console.log(event);
  }

  onGenerateClick() {

  }
}
