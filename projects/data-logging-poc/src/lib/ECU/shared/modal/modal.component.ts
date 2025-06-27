import { AfterViewInit, Component, ElementRef, EventEmitter, Input, Output, ViewChild } from '@angular/core';
import { ModalService } from '../../services/modal.service';
import { KpitButtonComponent } from '../../common/kpit-button/kpit-button.component';
import { NgFor, NgIf } from '@angular/common';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-modal',
  standalone: true,
  templateUrl: './modal.component.html',
  styleUrls: ['./modal.component.scss'],
  imports: [
    KpitButtonComponent, 
    NgFor,
    NgIf,
    TranslateModule,
  ],

})
export class ModalComponent implements AfterViewInit {

  @Input() titles:any;
  @Output() submitModal = new EventEmitter<void>();
  @ViewChild('modalContent', { static: true }) modalContent!: ElementRef<HTMLDivElement>;
   @Input() closeFn?: () => void; 


  constructor(public modalService: ModalService) {}

 /** emitter on button click*/
  onButtonClick(): void {
   this.submitModal.emit()
  }

   /** method to close modal*/
  closeModal(): void {
   if (this.closeFn) {
      this.closeFn();
    } else {
      this.modalService.toggleModal();
    }
  }

ngAfterViewInit() {
  // Focus the first focusable element in the topmost modal when it opens
  setTimeout(() => {
    const modals = document.querySelectorAll('.modal-content');
    const modal = modals[modals.length - 1]; // Get the last (topmost) modal
    if (modal) {
      const focusable = modal.querySelectorAll<HTMLElement>(
        'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
      );
      if (focusable.length) {
        focusable[0].focus();
      }
    }
  }, 0);
}

trapFocus(event: KeyboardEvent) {
  if (event.key !== 'Tab') return;
  const modals = document.querySelectorAll('.modal-content');
  const modal = modals[modals.length - 1]; // Always trap focus in the topmost modal
  if (!modal) return;
  const focusable = Array.from(
    modal.querySelectorAll<HTMLElement>(
      'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
    )
  ).filter(el => !el.hasAttribute('disabled') && !el.getAttribute('aria-hidden'));
  if (focusable.length === 0) return;
  const first = focusable[0];
  const last = focusable[focusable.length - 1];
  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    first.focus();
  }
}

focusModal() {
  // Focus the modal content or the first focusable element inside
  const modal = this.modalContent?.nativeElement;
  if (modal) {
    const focusable = modal.querySelector<HTMLElement>(
      'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
    );
    if (focusable) {
      focusable.focus();
    } else {
      modal.focus();
    }
  }
}

  onModalKeydown(event: KeyboardEvent) {
    if (event.key === 'Escape' || event.key === 'Esc') {
      event.preventDefault();
      this.closeModal();
    }
  }
}
