import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ErrorHandlingService } from "common-lib";
import { CertificateControllerService } from 'api-lib';

@Component({
  selector: 'lib-root-certificate',
  templateUrl: './root-certificate.component.html',
  styleUrls: ['./root-certificate.component.scss']
})
export class RootCertificateComponent implements OnInit {

  dataUploadForm: FormGroup;
  year: number;
  countries = [];
  states = [];
  cities = [];
  filterCountries = [];
  filterStates = [];
  filterCities = [];
  countrySearchText;
  stateSearchText;
  citySearchText;
  selectedCityName: any;
  selectedCountryName: any;
  selectedStateName: any;

  constructor(
    private formBuilder: FormBuilder,
    public errorHandlingService: ErrorHandlingService,
    private certificateService: CertificateControllerService,
  ) { }

  ngOnInit(): void {
    this.getCountries();
    this.createForm();
    this.dataUploadForm.get('year').valueChanges.subscribe(value => {
      this.updateDays(value);
    })
  }

  createForm() {
    this.dataUploadForm = this.formBuilder.group({
      rootName: ["", [Validators.required, Validators.pattern(/^[a-zA-Z0-9-]+$/),
      Validators.minLength(3), Validators.maxLength(64)]],
      organizationName: ["", [Validators.required, Validators.pattern(/^[a-zA-Z0-9-]+$/),
      Validators.minLength(3), Validators.maxLength(64)]],
      year: [1],
      days: ['365 days'],
      countryName: ['', [Validators.required]],
      stateName: ['', [Validators.required]],
      cityName: ['', [Validators.required]],
      prefixName: ["", [Validators.required, Validators.minLength(3), Validators.maxLength(64), Validators.pattern(/^[a-zA-Z0-9-.]+$/)]],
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

  getCountries() {
    this.certificateService.getAllCountriesUsingGET().subscribe((resp) => {
      this.countries = resp;
      this.filterCountries = resp;
    });
  }

  getStatesOfSelectedCountry() {
    this.certificateService.getAllStatesInCountryUsingGET(this.selectedCountryName).subscribe((resp) => {
      this.states = resp;
      this.filterStates = resp;
    });
  }

  getCitiesOfSelectedState() {
    this.certificateService.getAllCitiesInStateUsingGET(this.selectedCountryName, this.selectedStateName).subscribe((resp) => {
      this.cities = resp;
      this.filterCities = resp;
    });
  }

  filterAllCountries(event) {
    this.countries = this.filterCountries.filter((ele: any) => ele.countryName.toLowerCase().includes(event.toLowerCase()));
  }

  filterAllStates(event) {
    this.states = this.filterStates.filter((ele: any) => ele.stateName.toLowerCase().includes(event.toLowerCase()));
  }

  filterAllCities(event) {
    this.cities = this.filterCities.filter((ele: any) => ele.toLowerCase().includes(event.toLowerCase()));
  }

  onClose() {
    this.countries = this.filterCountries;
    this.countrySearchText = '';
    this.states = this.filterStates;
    this.stateSearchText = '';
    this.cities = this.filterCities;
    this.citySearchText = '';
  }

  afterSelectingCountry(event) {
    this.selectedCountryName = event.value;
    this.getStatesOfSelectedCountry();
  }

  afterSelectingState(event) {
    this.selectedStateName = event.value;
    this.getCitiesOfSelectedState();
  }

  afterSelectingCity(event) {
    this.selectedCityName = event.value;
  }

  onGenerateClick() {

  }
}
