import { Component, OnInit, OnChanges, Input, Output, EventEmitter } from '@angular/core';
import { BsModalService, BsModalRef } from 'ngx-bootstrap/modal';


@Component({
  selector: 'kpit-default-modal-directive',
  templateUrl: './default-modal-directive.component.html',
  styleUrls: ['./default-modal-directive.component.scss']
})

/*
* Template Component for Modal Pop-up
*/
export class DefaultModalDirectiveComponent {

  modalTitle: string;
  modalBody: string;
  type: string;
  icon: string;
  objectOfView;

  constructor( public bsModalRef: BsModalRef) { }

  // Function to close the opened modal popup
  closeModal() {
    // Method of ngx-modal service to close the modal
    this.bsModalRef.hide();
  }

  // Function to be called on every button press of modal
  onButtonClick(buttonPressed: string) {
    this.closeModal();

    // Calling function of DefaultModalSelectorComponent class to emit the event on button pressed
    this.objectOfView.emitEvent(buttonPressed);

  }

}



/*
An angular web-component for popup , so that popups can be used just like other html tags.
*/

@Component({
  selector: 'kpit-default-modal-selector',
  template: ''
})
export class DefaultModalSelectorComponent implements OnChanges {

  @Input() toggle;
  @Input() animated = true;
  @Input() backdrop = true;
  @Input() class = 'modal-lg modal-dialog-centered';
  @Input() ignoreBackdropClick = true;
  @Input() title = '';
  @Input() content = '';
  @Input() keyboard = false;
  @Input() type = 'alert';
  @Input() icon = '';
  @Input() eventParams;

  @Output() okButtonPressed = new EventEmitter<string>();
  @Output() yesButtonPressed = new EventEmitter<string>();
  @Output() cancelButtonPressed = new EventEmitter<string>();


  modalRef: BsModalRef;
  firstTimeCheck = true;

  constructor(private modalService: BsModalService) {

  }

  // To be initiated on value change of any property
  ngOnChanges() {
    // To not open modal while page initiate
    if (!this.firstTimeCheck) {
      this.openModal();
    }
    this.firstTimeCheck = false;

  }

  // To open modal popup
  openModal() {
    // Setting configuration object to be passed in ngx-modal service
    const config = {
      animated: this.animated,
      backdrop: this.backdrop,
      class: this.class,
      ignoreBackdropClick: this.ignoreBackdropClick,
      keyboard: this.keyboard,
      initialState: {
        modalBody: this.content,
        modalTitle: this.title,
        type: this.type,
        icon: this.icon
      },

    };

    // Calling show method of ngx-modal service to open modal
    this.modalRef = this.modalService.show(DefaultModalDirectiveComponent, config);

    // Setting reference of this class to a property of template class for callback functionality
    this.modalRef.content.objectOfView = this;
  }

  // Method will be used emitting events in project component to read which button has been pressed
  emitEvent(event) {
    if (event === 'Ok Pressed') {
      this.okButtonPressed.emit(this.eventParams);
    } else if (event === 'Yes Pressed') {
      this.yesButtonPressed.emit(this.eventParams);
    } else if (event === 'Cancel Pressed') {
      this.cancelButtonPressed.emit(event);
    }
  }

}
