import { Component, OnInit } from '@angular/core';
import { UntypedFormBuilder, UntypedFormGroup, Validators } from '@angular/forms';
import { ErrorHandlingService, IntercomService, TOASTER_TYPES } from "common-lib";
import { CertificateControllerService } from 'api-lib';
import { Subscription } from 'rxjs';
import { MatDialog } from '@angular/material/dialog';
import { SuccessPopupComponent } from '../../popups/success-popup/success-popup.component';
import { NgxSpinnerService } from 'ngx-spinner';
import { ErrorPopupComponent } from '../../popups/error-popup/error-popup.component';
import { TranslateService } from '@ngx-translate/core';

@Component({
  selector: 'lib-root-certificate',
  templateUrl: './root-certificate.component.html',
  styleUrls: ['./root-certificate.component.scss']
})
export class RootCertificateComponent implements OnInit {

  dataUploadForm: UntypedFormGroup;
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
  selectedCountryCode:any;
  selectedStateCode: any;
  public selectedCustomerId;
  public selectedCustomerSubscription: Subscription;
  showIcon: boolean=false;
  showMinusIcon:boolean=false
  currValue: number;
  constructor(
    private formBuilder: UntypedFormBuilder,
    public errorHandlingService: ErrorHandlingService,
    private certificateService: CertificateControllerService,
    private intercom: IntercomService,
    private dialog: MatDialog,
    private spinnerService: NgxSpinnerService,
    private translateService : TranslateService

  ) { }

  ngOnInit(): void {
    this.getCountries();
    this.createForm();
    this.dataUploadForm.get('year').valueChanges.subscribe(value => {
      this.currValue=value
      this.updateDays(value);
    })
    this.selectedCustomerSubscription = this.intercom.getISub('selectedCustomer').subscribe(data => {
      if (data && data?.customerId) {
        this.selectedCustomerId = data.customerId;
      }
    });
  }

  createForm() {

    let daysStr = this.translateService.instant('CERTIFICATE_MANAGEMENT.ROOT_CERTIFICATE.DAYS');

    this.dataUploadForm = this.formBuilder.group({
      rootName: ["", [Validators.required, Validators.pattern(/^[a-zA-Z0-9-]+$/),
      Validators.minLength(3), Validators.maxLength(64)]],
      organizationName: ["", [Validators.required, Validators.pattern(/^[a-zA-Z0-9-]+$/),
      Validators.minLength(3), Validators.maxLength(64)]],
      year: [1],
      days: [`365 ${daysStr}`],
      countryName: ['', [Validators.required]],
      stateName: [''],
      cityName: [''],
      prefixName: ["", [Validators.required, Validators.minLength(3), Validators.maxLength(64), Validators.pattern(/^[a-zA-Z0-9-.]+$/)]],
    });
  }

  onIncrement() {
    let currentYear = this.dataUploadForm.get('year').value;
    if (currentYear < 10) {
      this.dataUploadForm.get('year').setValue(currentYear + 1);
      this.showMinusIcon=true;
    }
    if(this.currValue ==10){
      this.showIcon=true
    } else{
      this.showIcon=false
    }
  }

  onDecrement() {
    let currentYear = this.dataUploadForm.get('year').value;
    if (currentYear > 1) {
      this.dataUploadForm.get('year').setValue(currentYear - 1);
    }
    if(this.currValue < 10){
      this.showIcon=false;
    } else{
      this.showIcon=true;
    }
    if(currentYear ==2 ){
      this.showMinusIcon=false;
    }
  }

  updateDays(years: number) {
    const days = years * 365;
    const daysStr = this.translateService.instant('CERTIFICATE_MANAGEMENT.ROOT_CERTIFICATE.DAYS');
    this.dataUploadForm.get('days').setValue(`${days} ${daysStr}`);
  }

  getCountries() {
    this.certificateService.getAllCountriesUsingGET().subscribe((resp) => {
      this.countries = resp;
      this.filterCountries = resp;
    });
  }

  getStatesOfSelectedCountry() {
    this.selectedStateCode = '';
    this.selectedStateName = '';
    this.dataUploadForm.get('stateName').reset();
    this.certificateService.getAllStatesInCountryUsingGET(this.selectedCountryName).subscribe((resp) => {
      this.states = resp;
      this.filterStates = resp;
    //   this.filterStates.sort(function(a, b){
    //     if(a.stateName < b.stateName) { return -1; }
    //     if(a.stateName > b.stateName) { return 1; }
    //     return 0;
    // })
    });
  }

  getCitiesOfSelectedState() {
    this.selectedCityName = '';
    this.dataUploadForm.get('cityName').reset();
    this.certificateService.getAllCitiesInStateUsingGET(this.selectedCountryName, this.selectedStateName).subscribe((resp) => {
      if(resp){
        this.cities = resp;
        this.filterCities = resp;
      } else {
        this.cities = [];
        this.filterCities = [];
      }
    
      
    });
    
  }

  filterAllCountries(event) {
    this.countries = this.filterCountries.filter((ele: any) => ele?.countryName.toLowerCase().includes(event.toLowerCase()));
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
    const selectedCountry = this.countries.find(ct => ct.countryName === event.value);
    this.selectedCountryName = selectedCountry.countryName;
    this.selectedCountryCode = selectedCountry.iso2Code;
    this.states = [];
    this.filterStates = [];
    this.getStatesOfSelectedCountry();
    this.selectedCityName = '';
    this.selectedStateName = '';
    this.cities = [];
    this.filterCities = [];
  }

  afterSelectingState(event) {
    const selectedState = this.states.find(st => st.stateName === event.value);
    this.selectedStateName = selectedState.stateName;
    this.selectedStateCode = selectedState.stateCode;
    this.getCitiesOfSelectedState();
  }

  afterSelectingCity(event) {
    this.selectedCityName = event.value;
  }

  onGenerateClick() {
    if (this.dataUploadForm.valid) {
      const formValues = this.dataUploadForm.value;
      const payload = {
        rootCnName: formValues.rootName,
        country: this.selectedCountryCode,
        state: this.selectedStateCode,
        locality: this.selectedCityName,
        orgName: formValues.organizationName,
        daysTillExpire: formValues.days.slice(0, -5),
        rootCaPrefix: formValues.prefixName,
        customerId: this.selectedCustomerId,
      };
      this.spinnerService.show();
      this.certificateService.generateRootCertificateUsingPOST(payload).subscribe((resp) => {
        if (resp) {
          const dialogRef = this.dialog.open(SuccessPopupComponent, {
            data: {
              action: 'root'
            },
            backdropClass: "blur-background"
          });
          this.resetFormValues();
          this.spinnerService.hide();
        }
      }, (err) => {
        this.spinnerService.hide();
        const errorMsg = this.translateService.instant('CERTIFICATE_MANAGEMENT.FAILED_TO_GENERATE_CERTIFICATE');
        const dialogRef = this.dialog.open(ErrorPopupComponent, {
          data: {
            title: errorMsg,
            desc : err.error.detail
          },
          backdropClass: "blur-background"
        });
      });
    }
  }

  resetFormValues(){
    
    let daysStr = this.translateService.instant('CERTIFICATE_MANAGEMENT.ROOT_CERTIFICATE.DAYS');
    this.dataUploadForm.reset({
      rootName:'',
      organizationName:'',
      year: 1,
      days: `365 ${daysStr}`,
      prefixName:''
    });
    this.states = [];
    this.filterStates = [];
    this.cities = [];
    this.filterCities = [];
    this.selectedCountryName = null;
    this.selectedStateName = null;
    this.selectedCityName = null;
    this.selectedCountryCode = null;
    this.selectedStateCode = null;
  }
}
