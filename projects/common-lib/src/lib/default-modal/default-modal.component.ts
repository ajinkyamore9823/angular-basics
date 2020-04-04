import { Component, OnInit, OnDestroy } from '@angular/core';
import { BsModalService, BsModalRef } from 'ngx-bootstrap';
import { ErrorHandlingService } from '../services/error-handling.service';
//import { VehicleListItem, FleetvehicleService } from 'api-lib';
import { Type } from '../models/config-parameters.model';
import { map } from 'rxjs/operators';
import { of, Observable, Subscription } from 'rxjs';


@Component({
  selector: 'kpit-default-modal',
  templateUrl: './default-modal.component.html',
  styleUrls: ['./default-modal.component.scss']
})

/*
A common Web-component wrapper for popups used in all portals.
*/
export class DefaultModalComponent implements OnInit, OnDestroy {
  // TODO: do something about it. where this component is used and why.
  // if it using api-lib service than it should be not in common-lib
  
  modalTitle: string;
  modalBody: string;
  type: string;
  icon: string;
  objectOfView;
  listContent: any[];
  selectedValue: string | any;
  previousSelectedValue: string | any;
  queryString: string;
  selectedFleetId: string;
  defaultButton: string;
  isLoading = false;

  pageSize = 100;
  reportProgress = null;
  vehicleCount = 0;
  vehicleListSubscription: Subscription;


  constructor( public bsModalRef: BsModalRef,
               private errorHandlingService: ErrorHandlingService, private fleetvehicleService: FleetvehicleService) { }

  ngOnInit() {
    if (this.type === Type.AssignVehicleToDevice) {
      this.listContent = [];
      this.isLoading = true;
      this.vehicleListSubscription = this.getVehicleListforPage(this.selectedFleetId, 1).subscribe(() => {
        this.previousSelectedValue = this.selectedValue;
      }, (error) => {
        this.isLoading = false;
        this.errorHandlingService.errorHandling(error.status, '', 'Vechicle List Not Found');
      });
    }
  }

  ngOnDestroy(): void {
    if (this.vehicleListSubscription) {
      this.vehicleListSubscription.unsubscribe();
    }
  }

  // Function to close the opened modal popup
  closeModal() {
    // Method of ngx-modal service to close the modal
    this.bsModalRef.hide();
  }

  // Function to be called on every button press of modal
  onButtonClick(buttonPressed: string | any) {
    this.closeModal();

    // Calling function of DefaultModalService to emit the event on butto pressed
    this.objectOfView.emitEvent(buttonPressed);

  }

  /**
   * Gets vehicle list for page
   * @param fleetId fleetId
   * @param page page number
   * @returns vehicle listfor page
   */
  public getVehicleListforPage(fleetId, page): Observable<any> {
      if (this.listContent.length < this.vehicleCount || page === 1) {
        return this.fleetvehicleService
        .getFleetVehicles(fleetId, page, this.pageSize, 'body', this.reportProgress)
        .pipe(map((responseData) => {
          this.listContent = this.listContent.concat(responseData.items);
          this.vehicleCount = responseData.totalItems;
          this.vehicleListSubscription = this.getVehicleListforPage(fleetId, page + 1).subscribe();
          return responseData;
        }));
      } else {
        this.isLoading = false;
        return of(this.listContent);
      }
  }

}
