import { Component, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges } from '@angular/core';
import { COUNTRY_LIST } from '../models/countryMasterData';
import { FormBuilder, FormGroup } from '@angular/forms';

@Component({
  selector: 'lib-mobile-code-dropdown',
  templateUrl: './mobile-code-dropdown.component.html',
  styleUrls: ['./mobile-code-dropdown.component.scss']
})
export class MobileCodeDropdownComponent implements OnInit, OnChanges {

  countryListArray = COUNTRY_LIST;
  countryListArrayOriginal = this.countryListArray;
  @Input() userSavedCountryCode;
  countryForm: FormGroup;
  @Output() onCountrySelectionChange: EventEmitter<any> = new EventEmitter<any>();


  constructor(private formBuilder: FormBuilder) {
    this.countryForm = this.formBuilder.group({
      country: [''],
      searchText:['']
    });

  }

  ngOnChanges(changes: SimpleChanges): void {
    if (this.userSavedCountryCode) {
      let ind = this.countryListArray.findIndex(ele => ele.dialCode === this.userSavedCountryCode.dialCode && ele.countryCode === this.userSavedCountryCode.countryCode);
      this.countryForm.controls['country'].setValue(this.countryListArray[ind]);
      this.onCountrySelectionChange.emit(this.countryForm.controls['country']?.value);
    }
  }

  ngOnInit(): void {
  }

  filterCountry(e) {
    if (e) {
      this.countryListArray = this.countryListArrayOriginal.filter(ele => ele.name.toLowerCase().includes(e.toLowerCase()) ||
        ele.dialCode.includes(e));
    } else {
      this.countryListArray = this.countryListArrayOriginal;
    }
  }

  afterSelectingCountry(e) {
    this.onCountrySelectionChange.emit(this.countryForm.controls['country']?.value);
  }

  getCountryUrl() {
    if (this.countryForm.controls['country']?.value.countryCode) {
      return `https://flagcdn.com/w40/${this.countryForm.controls['country']?.value.countryCode?.toLowerCase()}.webp`
    }
  }

  onCountryDropdownClose(){
    this.countryForm.controls['searchText'].reset();
    this.filterCountry('');
  }

}
