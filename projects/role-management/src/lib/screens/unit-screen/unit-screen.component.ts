import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { IntercomService, RouterEventsService, TOASTER_TYPES } from 'common-lib';
import { SettingConfirmationPopupComponent } from '../../components/setting-confirmation-popup/setting-confirmation-popup.component';
import { Location } from '@angular/common';
import { Observable } from 'rxjs';

@Component({
  selector: 'lib-unit-screen',
  templateUrl: './unit-screen.component.html',
  styleUrls: ['./unit-screen.component.scss']
})
export class UnitScreenComponent implements OnInit {

  unitsTabEnum = 'ROLE_MANAGEMENT.UNIT_SCREEN.UNIT_PREFERENCE';
  mainContentOptions = {
    tabs: [this.unitsTabEnum]
  };
  activeSlide = this.unitsTabEnum;
  originalUserUnitPref = {
    distance: '',
    volume: '',
    temperature: ''
  };
  unitForm: FormGroup;
  apiResponse: any = [];
  distanceArr = [];
  volumeArr = [];
  temperatureArr = [];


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
    this.getUserAndDropdownData();
  }

  //create form according to screen 
  createForm() {
    this.unitForm = this.formBuilder.group({
      distance: [''],
      volume: [''],
      temperature: ['']
    });
  }

  //get values for all dropdown
  getUserAndDropdownData() {

    this.apiResponse = {
      "user_id": 3925,
      "user_prefs": [
        {
          "unit_type": "DISTANCE",
          "unit": "km",
          "display_unit": "Kilometres"
        },
        {
          "unit_type": "VOLUME",
          "unit": "litres",
          "display_unit": "Litres"
        },
        {
          "unit_type": "TEMPERATURE",
          "unit": "celsius",
          "display_unit": "ºC - Celsius"
        }
      ],
      "system_prefs": [{
        "ms_type": "I",
        "unit_type": "DISTANCE",
        "unit": "mi",
        "display_unit": "Miles",
        "is_system_default": true
      },
      {
        "ms_type": "I",
        "unit_type": "VOLUME",
        "unit": "gallons",
        "display_unit": "Gallons",
        "is_system_default": true
      },
      {
        "ms_type": "I",
        "unit_type": "TEMPERATURE",
        "unit": "fahrenheit",
        "display_unit": "ºF - Fahrenheit",
        "is_system_default": true
      }, {
        "ms_type": "M",
        "unit_type": "DISTANCE",
        "unit": "km",
        "display_unit": "Kilometres",
        "is_system_default": false
      },
      {
        "ms_type": "M",
        "unit_type": "VOLUME",
        "unit": "litres",
        "display_unit": "Litres",
        "is_system_default": false
      },
      {
        "ms_type": "M",
        "unit_type": "TEMPERATURE",
        "unit": "celsius",
        "display_unit": "ºC - Celsius",
        "is_system_default": false
      }
      ]
    };

    this.createDropdownOptions();
    this.createUserUnitPref();


  }

  //manipulate response object as required for dropdown array.
  createDropdownOptions() {
    this.distanceArr = this.apiResponse.system_prefs?.filter(ele => ele.unit_type === 'DISTANCE');
    this.volumeArr = this.apiResponse.system_prefs?.filter(ele => ele.unit_type === 'VOLUME');
    this.temperatureArr = this.apiResponse.system_prefs?.filter(ele => ele.unit_type === 'TEMPERATURE');
  }

  //manipulate response object as required for bind values to screen and bind data.
  createUserUnitPref() {

    //if there data for user -> manipulate user_prefs.
    if (this.apiResponse.user_prefs?.length) {
      this.originalUserUnitPref = {
        distance: this.apiResponse.user_prefs?.find(ele => ele.unit_type === "DISTANCE").unit,
        volume: this.apiResponse.user_prefs?.find(ele => ele.unit_type === "VOLUME").unit,
        temperature: this.apiResponse.user_prefs?.find(ele => ele.unit_type === "TEMPERATURE").unit,
      };
      this.unitForm.setValue(this.originalUserUnitPref);

    } else {
      //if there is no data for user -> manipulate system_prefs i.e system_prefs saved in local arrays.
      this.originalUserUnitPref = {
        distance: this.distanceArr?.find(ele => ele.is_system_default === true).unit,
        volume: this.volumeArr?.find(ele => ele.is_system_default === true).unit,
        temperature: this.temperatureArr?.find(ele => ele.is_system_default === true).unit,
      };
      this.unitForm.setValue(this.originalUserUnitPref);
    }

  }

  //this method checks form values with user preferences from APIs value.
  checkValuesWithOriginals() {
    //add values in array if new control added in future.
    let arr = ['distance', 'volume', 'temperature'];
    let isFormSameWithOriginal = true;
    arr.forEach(ele => {
      if (this.unitForm.get(ele).value !== this.originalUserUnitPref[ele]) {
        isFormSameWithOriginal = false;
      }
    });
    return isFormSameWithOriginal;
  }

  //reset btn click - reset data with original.
  resetClick() {
    this.unitForm.setValue(this.originalUserUnitPref);
  }

  //reset btn click - restore data with system defaults value.
  restoreClick() {
    const restoreConfirmPopup = this.dialog.open(SettingConfirmationPopupComponent, {
      data: {
        title: 'ROLE_MANAGEMENT.UNIT_SCREEN.RESTORE_POPUP_TITLE',
        description: 'ROLE_MANAGEMENT.UNIT_SCREEN.RESTORE_POPUP_DESCRIPTION',
        confirmationMsg: 'ROLE_MANAGEMENT.UNIT_SCREEN.RESTORE_POPUP_CONFIRM_MSG',
        confirmButtonText: 'COMMON.CONFIRM'
      }
    });

    restoreConfirmPopup.afterClosed().subscribe((d) => {
      if (d.data === "success") {
        let obj = {
          distance: this.distanceArr?.find(ele => ele.is_system_default === true).unit,
          volume: this.volumeArr?.find(ele => ele.is_system_default === true).unit,
          temperature: this.temperatureArr?.find(ele => ele.is_system_default === true).unit,
        };
        this.unitForm.setValue(obj);
        this.intercomService.showToaster('ROLE_MANAGEMENT.UNIT_SCREEN.RESTORE_POPUP_TITLE', 'ROLE_MANAGEMENT.UNIT_SCREEN.CHANGE_UPDATED', TOASTER_TYPES.SUCCESS);
      }
    });
  }

  //submit btn click.
  submitClick() {
    //confirmation dialog open.
    const confirmationPopup = this.dialog.open(SettingConfirmationPopupComponent, {
      data: {
        title: 'ROLE_MANAGEMENT.UNIT_SCREEN.CONFIRMATION_TITLE_MSG',
        description: 'ROLE_MANAGEMENT.UNIT_SCREEN.CONFIRMATION_DESCRIPTION_MSG',
        confirmationMsg: 'ROLE_MANAGEMENT.UNIT_SCREEN.CONFIRMATION_CONTINUE_MSG',
        confirmButtonText: 'COMMON.CONTINUE'
      }
    });

    //on confirm action.
    confirmationPopup.afterClosed().subscribe((d) => {
      if (d.data === "success") {
        this.updateUserSettings();
      }
    });
  }

  updateUserSettings() {
    //update API call here.

    this.originalUserUnitPref = this.unitForm.value;
    //success popup after API success.
    this.intercomService.showToaster('ROLE_MANAGEMENT.UNIT_SCREEN.UNIT_PREFERENCE', 'ROLE_MANAGEMENT.UNIT_SCREEN.CHANGE_UPDATED', TOASTER_TYPES.SUCCESS);

  }

  //on cancel click.
  cancelClick() {
    const confirmationPopupForCancel = this.dialog.open(SettingConfirmationPopupComponent, {
      data: {
        title: 'ROLE_MANAGEMENT.UNIT_SCREEN.CANCEL_TITLE',
        description: 'ROLE_MANAGEMENT.UNIT_SCREEN.CANCEL_DESCRIPTION',
        confirmationMsg: 'ROLE_MANAGEMENT.UNIT_SCREEN.CONFIRMATION_CONTINUE_MSG',
        confirmButtonText: 'COMMON.CONTINUE'
      }
    });

    confirmationPopupForCancel.afterClosed().subscribe((d) => {
      if (d.data === "success") {
        this.manageRedirection();
      }
    });
  }

  // if we get previous ref then will go there else go to dashboard.
  manageRedirection() {
    let previousUrl = this.routerEventsService.getPreviousUrl();
    if (previousUrl && previousUrl !== '/screens/role-mgmt/user-settings') {
      this.location.back();
    } else {
      this.router.navigate(['/screens/dashboard'])
    }
  }
}
function canDeactivate() {
  throw new Error('Function not implemented.');
}

