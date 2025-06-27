import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { UnsavedDataConfirmModalComponent } from '../shared/unsaved-data-confirm-modal/unsaved-data-confirm-modal.component';
import { DirtyComponent } from '../interfaces/dirty-component-enum';

/**
 *
 * hasUnsavedChangesGuard
 *  */
export const hasUnsavedChangesGuard = async (component: DirtyComponent) => {
  const isDirty = component.isDirty();
  let shouldNavigate = true;

  const modalOptions = {
    backdropClass: 'bgModal',
    windowClass: 'modalShadow',
  };
  if (isDirty) {
    const modalService = new NgbModal();
    const modalRef = modalService.open(
      UnsavedDataConfirmModalComponent,
      modalOptions,
    );

    try {
      shouldNavigate = await modalRef.result;
    } catch (reason) {
      console.warn('Modal dismissed with reason:', reason);
      shouldNavigate = false;
    }
  }
  return shouldNavigate;
};
