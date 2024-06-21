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
  public driverSearchText;
  countries = [
    {
      countryName: 'India'
    },
    {
      countryName: 'UK'
    },
    {
      countryName: 'Germany'
    },
    {
      countryName: 'Japan'
    },
  ];
  allCountry=[];
  selectedCountry="";
  states = [
    {
      stateName: 'Maharashtra'
    },
    {
      stateName: 'Gujrat'
    },
    {
      stateName: 'Andhra Pradesh'
    },
    {
      stateName: 'Karnataka'
    },
  ];
  selectedState: string;
  cities = [
    {
      cityName: 'Mumbai'
    },
    {
      cityName: 'Pune'
    },
    {
      cityName: 'Nagpur'
    },
    {
      cityName: 'Nashik'
    },
  ];
  selectedCity:string;
  countryNam=[];
  selectedCountryName: any;

  constructor(
    private formBuilder: FormBuilder,
    public errorHandlingService: ErrorHandlingService,

  ) { }

  ngOnInit(): void {
    this.allCountry=this.countries
    this.createForm();
    this.dataUploadForm.get('year').valueChanges.subscribe(value => {
      this.updateDays(value);
    })
  }

  createForm() {
    this.dataUploadForm = this.formBuilder.group({
      rootName: ["", [Validators.required,Validators.pattern(/^[a-zA-Z0-9-]+$/),
      Validators.minLength(3), Validators.maxLength(64)]],
      organizationName: ["", [Validators.required,Validators.pattern(/^[a-zA-Z0-9-]+$/),
      Validators.minLength(3), Validators.maxLength(64)]],
      year : [1],
      days: ['365 days'],
      countryName:[''],
      prefixName: ["", [Validators.required,Validators.minLength(3), Validators.maxLength(64), Validators.pattern(/^[a-zA-Z0-9-.]+$/)]],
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
  public onCountrySelect(event) {
    console.log('event',event);
    console.log('this.formGroup',this.dataUploadForm.value)
    this.selectedCountryName=event.value.countryName
  
  }
  public filterDriver(event) {
    this.selectedCountry=event
    if(event !=""){
      this.countryNam = this.countries.filter((ele: any) => ele.countryName.toLowerCase().includes(event.toLowerCase()));
      console.log(' this.countryNam', this.countryNam);
      this.countries= this.countryNam;
    } else {
      this.countries= [
        {
          countryName: 'India'
        },
        {
          countryName: 'UK'
        },
        {
          countryName: 'Germany'
        },
        {
          countryName: 'Japan'
        },]
    }
    
  }
  public getLabelForDriver(row) {
  }
  public onClose() {
    this.selectedCountry = '';
    console.log('on close',this.selectedCountry);
    this.countries= [
      {
        countryName: 'India'
      },
      {
        countryName: 'UK'
      },
      {
        countryName: 'Germany'
      },
      {
        countryName: 'Japan'
      },]
  

  }
  public getValue(row) {
    
  }
}
