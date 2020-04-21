import { Injectable, OnDestroy } from '@angular/core';
import { BsModalService, BsModalRef } from 'ngx-bootstrap/modal';
import { BulkUploadComponent } from './bulk-upload.component';
import { IConfigParameters } from '../models/config-parameters.model';
import { Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class BulkUploadService implements OnDestroy {
  modalRef: BsModalRef;
  configParameters: IConfigParameters;
  // Observable to return the string containing event emitted by button pressed
  closeModalEvent: Subject<any> = new Subject();

  // object of ngx-modal service class has been created in constructor

  constructor(private modalService: BsModalService) { }

  // Below function will be called from our project component to open a modal with configuration parameters as arguement

  /**
   * Opens modal
   * @param configParameters set for open model
   */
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
          icon: configParameters.icon,
          listContent: configParameters.listContent,
          selectedValue: configParameters.selectedValue
        },
      };

      // Calling show method of ngx-modal service to open modal popup
      this.modalRef = this.modalService.show(BulkUploadComponent, config);

      // Setting class DefaultModalService to a property of DefaultModalComponent to be used as callback later
      this.modalRef.content.objectOfView = this;
  }

  // This function will be called from DefaultModalComponent class as callback function whenever a button is pressed
  // Event emitted by the button pressed will be passed as arguement while calling this function

  /**
   * Emits event
   * @param buttonPressed event is emit after button pressed
   */
  public emitEvent(buttonPressed) {
    if (buttonPressed === 'wrong_file_format') {
      this.configParameters = {
        title: 'wrong_file_format',
        content: '',
        ignoreBackdropClick: true,
        class: 'modal-sm modal-dialog-centered',
      };
      this.openModal(this.configParameters);
    } else if (buttonPressed === 'referBulkUpload') {
      this.configParameters = {
        title: 'bulkUpload',
        content: '',
        ignoreBackdropClick: true,
        class: 'modal-sm modal-dialog-centered',
      };
      this.openModal(this.configParameters);
    } else {
      this.closeModalEvent.next(buttonPressed);
    }

  }

  // This function will be called from the project component to read the event emitted by button pressed

  /**
   * Buttons press event
   * @returns  
   */
  public buttonPressEvent() {
    return new Promise<any>(resolve => {
      this.closeModalEvent.subscribe(data => {
        resolve(data);
      });
    });
  }


  // Every time this class is closed, we will unsubscribe to the observable created earlier to read the event emitted

  /**
   * on destroy
   */
  public ngOnDestroy() {
    this.closeModalEvent.unsubscribe();
  }
}
