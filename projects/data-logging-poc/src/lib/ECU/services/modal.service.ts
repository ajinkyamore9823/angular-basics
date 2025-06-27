import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ModalService {
  modalState = new BehaviorSubject<boolean>(false);
  modalState$ = this.modalState.asObservable();

  modalHeader = new BehaviorSubject<boolean>(false);
  modalHeader$ = this.modalHeader.asObservable();

  deleteState = new BehaviorSubject<boolean>(false);
  deleteState$ = this.deleteState.asObservable();

  discardState = new BehaviorSubject<boolean>(false);
  discardState$ = this.discardState.asObservable();

  addDefState = new BehaviorSubject<boolean>(false);
  addDefState$ = this.addDefState.asObservable();

  helpState = new BehaviorSubject<boolean>(false);
  helpState$ = this.helpState.asObservable();

  /**
   *
   * toggleModal
   *  */
  toggleModal(): void {
    this.modalState.next(!this.modalState.value);
  }
  /**
   *
   * toggleHeaderModal
   *  */
  toggleHeaderModal(): void {
    this.modalHeader.next(!this.modalHeader.value);
  }
  /**
   *
   * toggleDeleteConfirmModal
   *  */
  toggleDeleteConfirmModal(): void {
    this.deleteState.next(!this.deleteState.value);
  }
  /**
   *
   * toggleDiscardConfirmModal
   *  */
  toggleDiscardConfirmModal(): void {
    this.discardState.next(!this.discardState.value);
  }
  /**
   *
   * toggleAddDefModal
   *  */
  toggleAddDefModal(): void {
    this.addDefState.next(!this.addDefState.value);
  }
  /**
   *
   * toggleHelpModal
   *  */
  toggleHelpModal(): void {
    this.helpState.next(!this.helpState.value);
  }

  closeAddModal() {
    this.modalState.next(false);
  }
  closeDeleteModal() {
    this.deleteState.next(false);
  }
}
