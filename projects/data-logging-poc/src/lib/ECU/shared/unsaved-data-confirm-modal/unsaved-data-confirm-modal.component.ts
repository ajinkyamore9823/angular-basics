import { Component } from '@angular/core';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { TranslateModule } from '@ngx-translate/core';
import { KpitButtonComponent } from '../../common/kpit-button/kpit-button.component';


@Component({
  selector: 'app-unsaved-data-confirm-modal',
  standalone: true,
  imports: [TranslateModule,KpitButtonComponent],
  templateUrl: './unsaved-data-confirm-modal.component.html',
  styleUrls: ['./unsaved-data-confirm-modal.component.scss']
})
export class UnsavedDataConfirmModalComponent {
  constructor(public modal: NgbActiveModal) {}

}
