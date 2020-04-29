import { Component, OnInit, OnDestroy, Input } from '@angular/core';
import { ErrorType, ErrorTypeMessages } from '../models/error-config.model';
import { ActivatedRoute, Params, Router } from '@angular/router';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-error',
  templateUrl: './error.component.html',
  styleUrls: ['./error.component.scss']
})
/*
A common error screen component for all types of error screens
*/
export class ErrorComponent implements OnInit, OnDestroy {

  errorType: ErrorType = ErrorType.ACCESS_DENIED;
  @Input() errorTitle = ErrorTypeMessages.ACCESS_DENIED_TITLE;
  @Input() errorDescription = ErrorTypeMessages.ACCESS_DENIED_DESCRIPTION;
  @Input() errorDescription1 = '';
  @Input() errorIconUrl = 'assets/img/errors/access_denied.svg';
  @Input() navigateUrl = null;
  @Input() forwardNavigationUrl = null;
  @Input() forwardNavigationQueryParams = null;
  @Input() attributes = false;
  @Input() backButtonHide = false;
  @Input() backgroundColor = 'white';
  @Input() isOccupyingFullPage = true;
  private subscription: Subscription;

  constructor(public route: ActivatedRoute, public router: Router) { }

  ngOnInit() {
    if (!this.attributes) {
      // registering listener for route query parameters
      this.subscription = this.route.queryParams.subscribe((queryParams: Params) => {

        if (Object.keys(queryParams).length > 0) {
          // checking the 'type' parameter is indeed one of the 'ErrorType'
          if (Object.values(ErrorType).includes(queryParams.type)) {
            this.errorType = queryParams.type;
            this.navigateUrl = queryParams.navigateUrl;
            this.forwardNavigationUrl = queryParams.forwardNavigationUrl;
            this.errorDescription1 = '';
            // setting default values for error icon url, title and description according to errorType
            if (this.errorType === ErrorType.ACCESS_DENIED) {
              this.errorIconUrl = 'assets/img/errors/access_denied.svg';
              this.errorTitle = ErrorTypeMessages.ACCESS_DENIED_TITLE;
              this.errorDescription = ErrorTypeMessages.ACCESS_DENIED_DESCRIPTION;
            } else if (this.errorType === ErrorType.UNABLE_TO_CONNECT) {
              this.errorIconUrl = 'assets/img/errors/connection_lost.svg';
              this.errorTitle = ErrorTypeMessages.UNABLE_TO_CONNECT_TITLE;
              this.errorDescription = ErrorTypeMessages.UNABLE_TO_CONNECT_DESCRIPTION;
              this.errorDescription1 = ErrorTypeMessages.UNABLE_TO_CONNECT_DESCRIPTION_1;
            } else if (this.errorType === ErrorType.DATA_NOT_AVAILABLE) {
              this.errorIconUrl = 'assets/img/errors/data_not_available.svg';
              this.errorTitle = ErrorTypeMessages.DATA_NOT_AVAILABLE_TITLE;
              this.errorDescription = ErrorTypeMessages.DATA_NOT_AVAILABLE_DESCRIPTION;
            } else if (this.errorType === ErrorType.UNKNOWN_ERROR) {
              this.errorIconUrl = 'assets/img/errors/common_error.svg';
              this.errorTitle = ErrorTypeMessages.UNKNOWN_ERROR_TITLE;
              this.errorDescription = ErrorTypeMessages.UNKNOWN_ERROR_DESCRIPTION;
              this.errorDescription1 = ErrorTypeMessages.UNKNOWN_ERROR_DESCRIPTION_1;
            } else if (this.errorType === ErrorType.PAGE_NOT_FOUND) {
              this.errorIconUrl = 'assets/img/errors/404_error.svg';
              this.errorTitle = ErrorTypeMessages.PAGE_NOT_FOUND_TITLE;
              this.errorDescription = ErrorTypeMessages.PAGE_NOT_FOUND_DESCRIPTION;
              this.errorDescription1 = ErrorTypeMessages.PAGE_NOT_FOUND_DESCRIPTION_1;
            } else if (this.errorType === ErrorType.NO_DRIVERS) {
              this.errorIconUrl = 'assets/img/errors/add_driver.svg';
              this.errorTitle = ErrorTypeMessages.NO_DRIVERS_TITLE;
              this.errorDescription = ErrorTypeMessages.NO_DRIVERS_DESCRIPTION;
              this.errorDescription1 = ErrorTypeMessages.NO_DRIVERS_DESCRIPTION_1;
            } else if (this.errorType === ErrorType.NO_FLEET_MANAGERS) {
              this.errorIconUrl = 'assets/img/errors/fleet_manager.svg';
              this.errorTitle = ErrorTypeMessages.NO_FLEET_MANAGERS_TITLE;
              this.errorDescription = ErrorTypeMessages.NO_FLEET_MANAGERS_DESCRIPTION;
              this.errorDescription1 = ErrorTypeMessages.NO_FLEET_MANAGERS_DESCRIPTION_1;
            } else if (this.errorType === ErrorType.NO_FLEET_ADMIN) {
              this.errorIconUrl = 'assets/img/errors/fleet_admin.svg';
              this.errorTitle = ErrorTypeMessages.NO_FLEET_ADMIN_TITLE;
              this.errorDescription = ErrorTypeMessages.NO_FLEET_ADMIN_DESCRIPTION;
              this.errorDescription1 = ErrorTypeMessages.NO_FLEET_ADMIN_DESCRIPTION_1;
            } else if (this.errorType === ErrorType.NO_MANUALS) {
              this.errorIconUrl = 'assets/img/errors/user_manual.svg';
              this.errorTitle = ErrorTypeMessages.NO_MANUALS_TITLE;
              this.errorDescription = ErrorTypeMessages.NO_MANUALS_DESCRIPTION;
            } else if (this.errorType === ErrorType.NO_FAQS) {
              this.errorIconUrl = 'assets/img/errors/no_FAQs.svg';
              this.errorTitle = ErrorTypeMessages.NO_FAQS_TITLE;
              this.errorDescription = ErrorTypeMessages.NO_FAQS_DESCRIPTION;
            } else if (this.errorType === ErrorType.NO_VEHICLES) {
              this.errorIconUrl = 'assets/img/errors/no_vehicles.svg';
              this.errorTitle = ErrorTypeMessages.NO_VEHICLES_TITLE;
              this.errorDescription = ErrorTypeMessages.NO_VEHICLES_DESCRIPTION;
              this.errorDescription1 = ErrorTypeMessages.NO_VEHICLES_DESCRIPTION_1;
            } else if (this.errorType === ErrorType.NO_DEVICES) {
              this.errorIconUrl = 'assets/img/errors/no_devices.svg';
              this.errorTitle = ErrorTypeMessages.NO_DEVICES_TITLE;
              this.errorDescription = ErrorTypeMessages.NO_DEVICES_DESCRIPTION;
              this.errorDescription1 = ErrorTypeMessages.NO_DEVICES_DESCRIPTION_1;
            } else if (this.errorType === ErrorType.NO_APPLICATIONS) {
              this.errorIconUrl = 'assets/img/errors/documents_not_uploaded.svg';
              this.errorTitle = ErrorTypeMessages.NO_APPLICATIONS_TITLE;
              this.errorDescription = ErrorTypeMessages.NO_APPLICATIONS_DESCRIPTION;
            } else if (this.errorType === ErrorType.NO_FIRMWARES) {
              this.errorIconUrl = 'assets/img/errors/documents_not_uploaded.svg';
              this.errorTitle = ErrorTypeMessages.NO_FIRMWARES_TITLE;
              this.errorDescription = ErrorTypeMessages.NO_FIRMWARES_DESCRIPTION;
            } else if (this.errorType === ErrorType.NO_DOCUMENTS) {
              this.errorIconUrl = 'assets/img/errors/documents_not_uploaded.svg';
              this.errorTitle = ErrorTypeMessages.NO_DOCUMENTS_TITLE;
              this.errorDescription = ErrorTypeMessages.NO_DOCUMENTS_DESCRIPTION;
            }
          }
          // overwriting default error title
          if (queryParams.title !== undefined && queryParams.title !== '') {
            this.errorTitle = queryParams.title;
          }
          // overwriting default error description
          if (queryParams.description !== undefined && queryParams.description !== '') {
            this.errorDescription = queryParams.description;
          }
        }
      });
    }
  }
  // method called on Back button click
  goBack() {
    if (this.navigateUrl) {
      this.router.navigate([this.navigateUrl]);
    } else {
      if (this.errorType === ErrorType.ACCESS_DENIED) {
        window.history.go(-2);
      } else {
        window.history.back();
      }
    }
  }

  // method called on ADD button click
  goForward() {
    if (this.forwardNavigationUrl) {
      this.router.navigate([this.forwardNavigationUrl], { queryParams: this.forwardNavigationQueryParams });
    }
  }

  // unsubscribing the router queryParams subscription
  ngOnDestroy() {
    if (this.subscription) {
      this.subscription.unsubscribe();
    }
  }
}
