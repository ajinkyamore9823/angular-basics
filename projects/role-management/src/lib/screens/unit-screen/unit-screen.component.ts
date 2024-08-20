import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { IntercomService, RouterEventsService, TOASTER_TYPES } from 'common-lib';
import { SettingConfirmationPopupComponent } from '../../components/setting-confirmation-popup/setting-confirmation-popup.component';
import { Location } from '@angular/common';

@Component({
  selector: 'lib-unit-screen',
  templateUrl: './unit-screen.component.html',
  styleUrls: ['./unit-screen.component.scss']
})
export class UnitScreenComponent implements OnInit {

  unitsTabEnum = 'ROLE_MANAGEMENT.UNIT_SCREEN.PREFERENCES';
  mainContentOptions = {
    tabs: [this.unitsTabEnum]
  };
  activeSlide = this.unitsTabEnum;
  originalUserUnitPref;
  unitForm: FormGroup;
  distanceArr = [{ name: 'Kilometer', value: 'KM' }, { name: 'Miles', value: 'MI' }];
  volumeArr = [{ name: 'Litres', value: 'LI' }, { name: 'Gallons', value: 'GL' }];
  temperatureArr = [{ name: 'ºC - Celsius', value: 'CL' }, { name: 'ºF - Fahrenheit', value: 'FNI' }];


  constructor(
    private formBuilder: FormBuilder,
    private routerEventsService: RouterEventsService,
    private router: Router,
    private dialog: MatDialog,
    private intercomService: IntercomService,
    private location: Location
  ) {
    this.createForm();
  }


  ngOnInit(): void {
    this.getAllDropdownValues();
    this.getUserUnitPreference();
  }

  //create form according to screen 
  createForm() {
    this.unitForm = this.formBuilder.group({
      distance: [],
      volume: [],
      temperature: []
    });
  }

  getUserUnitPreference() {
    //api call here

    this.originalUserUnitPref = {
      distance: 'KM',
      volume: 'LI',
      temperature: 'CL',
    };
    this.bindDataToForm();
  }

  //get values for all dropdown
  getAllDropdownValues(){

  }

  //bind data with screen
  bindDataToForm() {
    this.unitForm.setValue(this.originalUserUnitPref);
  }

  //this method checks form values with user preferences from APIs value
  checkValuesWithOriginals() {
    let arr = ['distance', 'volume', 'temperature'];          //add values in array if new control added in future
    let isFormSameWithOriginal = true;
    arr.forEach(ele => {
      if (this.unitForm.get(ele)?.value !== this.originalUserUnitPref[ele]) {
        isFormSameWithOriginal = false;
      }
    });
    return isFormSameWithOriginal;
  }

  afterSelectingDistance($event) { }


  afterSelectingVolume($event) { }

  afterSelectingTemperature($event) { }

  afterTabSelected(e) { }

  //reset btn click - reset data with original
  resetClick() {
    this.unitForm.setValue(this.originalUserUnitPref);
  }

  //submit btn click
  submitClick() {
    //confirmation dialog open
    const confirmationPopup = this.dialog.open(SettingConfirmationPopupComponent);

    //on confirm action
    confirmationPopup.afterClosed().subscribe((d) => {
      if (d?.data === "success") {
        this.updateUserSettings();
      }
    });
  }

  updateUserSettings() {
    //update API call here

    this.originalUserUnitPref = this.unitForm.value;
    //success popup after API success
    this.intercomService.showToaster('ROLE_MANAGEMENT.UNIT_SCREEN.UNIT_PREFERENCE', 'ROLE_MANAGEMENT.UNIT_SCREEN.CHANGE_UPDATED', TOASTER_TYPES.SUCCESS);

  }

  //on cancel click - if we get previous ref then will go there else go to dashboard 
  cancelClick() {
    let previousUrl = this.routerEventsService.getPreviousUrl();
    if (previousUrl && previousUrl !== '/screens/role-mgmt/user-settings') {
      this.location.back();
    } else {
      this.router.navigate(['/screens/dashboard'])
    }
  }
}
