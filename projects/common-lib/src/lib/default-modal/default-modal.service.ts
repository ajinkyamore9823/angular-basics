import { Injectable, OnDestroy } from '@angular/core';
import { BsModalService, BsModalRef } from 'ngx-bootstrap';
import { DefaultModalComponent } from './default-modal.component';
import { IConfigParameters } from '../models/config-parameters.model';
import { Subject, Subscription } from 'rxjs';



@Injectable({
  providedIn: 'root'
})
export class DefaultModalService implements OnDestroy {

  modalRef: BsModalRef;

  // Observable to return the string containing event emitted by button pressed
  closeModalEvent: Subject<any> = new Subject();
  closeModalEventSubscription: Subscription;

  // object of ngx-modal service class has been created in constructor

  constructor(private modalService: BsModalService) { }

  // Below function will be called from our project component to open a modal with configuration parameters as arguement

  public openModal(configParameters: IConfigParameters) {

    // Setting config object to be passed in ngx-modal service
    const config = {
      animated: configParameters.animated === undefined ? true : configParameters.animated,
      backdrop: configParameters.backdrop === undefined ? true : configParameters.backdrop,
      class: configParameters.class === undefined ? 'modal-lg modal-dialog-centered' : configParameters.class,
      ignoreBackdropClick: configParameters.ignoreBackdropClick,
      keyboard: configParameters.keyboard,
      initialState: {
        modalBody: configParameters.content,
        modalTitle: configParameters.title,
        type: configParameters.type,
        defaultButton: configParameters.defaultButton ? configParameters.defaultButton : 'YES',
        icon: configParameters.icon,
        listContent: configParameters.listContent,
        selectedValue: configParameters.selectedValue,
        selectedFleetId: configParameters.selectedFleetId
      },
    };

    // Calling show method of ngx-modal service to open modal popup
    this.modalRef = this.modalService.show(DefaultModalComponent, config);

    // Setting class DefaultModalService to a property of DefaultModalComponent to be used as callback later
    this.modalRef.content.objectOfView = this;

  }

  // This function will be called from DefaultModalComponent class as callback function whenever a button is pressed
  // Event emitted by the button pressed will be passed as arguement while calling this function
  public emitEvent(buttonPressed) {
    this.closeModalEvent.next(buttonPressed);
  }

  // This function will be called from the project component to read the event emitted by button pressed
  public buttonPressEvent() {
    return new Promise<any>(resolve => {
      if (this.closeModalEventSubscription) {
        this.closeModalEventSubscription.unsubscribe();
      }
      this.closeModalEventSubscription = this.closeModalEvent.subscribe(data => {
        resolve(data);
      });
    });
  }

  // Every time this class is closed, we will unsubscribe to the observable created earlier to read the event emitted
  public ngOnDestroy() {
    if (this.closeModalEventSubscription) {
      this.closeModalEventSubscription.unsubscribe();
    }
  }
}
