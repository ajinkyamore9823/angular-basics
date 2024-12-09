import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { UnitPreferencesResourceService, UserResourceService } from 'api-lib';
import { IntercomService, TOASTER_TYPES } from 'common-lib';
import { NgxSpinnerService } from 'ngx-spinner';

@Component({
  selector: 'lib-account-settings',
  templateUrl: './account-settings.component.html',
  styleUrls: ['./account-settings.component.scss']
})
export class AccountSettingsComponent implements OnInit {

  unitsTabEnum = 'ROLE_MANAGEMENT.ACCOUNT_SETTINGS.ACCOUNT_SETTINGS';
  mainContentOptions = {
    tabs: [this.unitsTabEnum]
  };
  activeSlide = this.unitsTabEnum;
  userDetails;
  userPrefDistance;
  userPrefVolume;
  userPrefTemp;


  constructor(private router: Router,
    private userResourceService: UserResourceService,
    private intercomService:IntercomService,
    private unitPreferencesResourceService: UnitPreferencesResourceService,
    private ngxSpinnerService: NgxSpinnerService,
  ) {
    ngxSpinnerService.show();
   }

  ngOnInit(): void {
    this.getUserDetails();
    this.getUnitDetails();
  }

  navigateToEditAccount() {
    this.router.navigate(['/screens/identity-and-governance/user-settings']);
  }

  getUserDetails() {
    let userData = this.intercomService.getPersist('userData');
    this.userResourceService.getUserDetailsByIdUsingGET(userData.id).subscribe(res => {
      this.userDetails = res;
    });
  }


  getUnitDetails() {
    let userId = this.intercomService.getPersist('userData').id;
    this.unitPreferencesResourceService.getAllSystemUnitPreferencesUsingGET(userId).subscribe(res => {      
      this.userPrefDistance = res.userPrefs?.find(ele => ele.unitType === "DISTANCE") || res.systemUnitConfig?.find(ele => ele.unitType === "DISTANCE" && ele.isSystemDefault);
      this.userPrefVolume = res.userPrefs?.find(ele => ele.unitType === "VOLUME") || res.systemUnitConfig?.find(ele => ele.unitType === "VOLUME" && ele.isSystemDefault);
      this.userPrefTemp = res.userPrefs?.find(ele => ele.unitType === "TEMPERATURE") || res.systemUnitConfig?.find(ele => ele.unitType === "TEMPERATURE" && ele.isSystemDefault) ;
      this.ngxSpinnerService.hide();

    }, (error) => {
      if(error.error.title){
        this.intercomService.showToaster('COMMON.ERROR_TITLE', error.error.title, TOASTER_TYPES.ERROR);
      }
      this.ngxSpinnerService.hide();

    });
  }

  displaySelectedLanguage(lang) {
    switch (lang) {
      case 'en':
        return 'English';
      case 'es':
        return 'Spanish';
      case 'fr':
        return 'French';
      default :
        return 'English';
    }
  }

}
