import { Component } from '@angular/core';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { CommonService } from '../../services/common.service';
import { KpitButtonComponent } from '../../common/kpit-button/kpit-button.component';

@Component({
  selector: 'app-session-expire-modal',
  standalone: true,
  imports: [KpitButtonComponent],
  templateUrl: './session-expire-modal.component.html',
  styleUrls: ['./session-expire-modal.component.scss'],
})
export class SessionExpireModalComponent {
  constructor(
    public activeModal: NgbActiveModal,
    private commonService: CommonService,
  ) {}

  logout() {
    localStorage.clear();
    this.commonService.navToLogout();
  }
}
