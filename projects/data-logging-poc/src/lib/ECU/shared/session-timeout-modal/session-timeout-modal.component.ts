import { Component, OnDestroy, OnInit } from '@angular/core';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { KpitButtonComponent } from '../../common/kpit-button/kpit-button.component';
import { CommonService } from '../../services/common.service';

@Component({
  selector: 'app-session-timeout-modal',
  standalone: true,
  imports: [KpitButtonComponent],
  templateUrl: './session-timeout-modal.component.html',
  styleUrls: ['./session-timeout-modal.component.scss'],
})
export class SessionTimeoutModalComponent implements OnInit, OnDestroy {
  countdown: number = 5 * 60; // 5 minutes in seconds
  displayTime: string = '';

  private intervalId: any;

  constructor(
    public activeModal: NgbActiveModal,
    private commonService: CommonService,
  ) {}

  ngOnInit(): void {
    this.updateDisplayTime();
    this.intervalId = setInterval(() => {
      this.countdown--;
      this.updateDisplayTime();

      if (this.countdown <= 0) {
        clearInterval(this.intervalId);
        this.activeModal.dismiss('timeout');
      }
    }, 1000);
  }

  updateDisplayTime() {
    const minutes = Math.floor(this.countdown / 60);
    const seconds = this.countdown % 60;
    this.displayTime = `${this.pad(minutes)}:${this.pad(seconds)}`;
  }

  pad(num: number): string {
    return num < 10 ? '0' + num : num.toString();
  }

  ngOnDestroy(): void {
    if (this.intervalId) {
      clearInterval(this.intervalId);
    }
  }
  continue() {
    this.activeModal.close('continue');
  }

  logout() {
    localStorage.clear();
    this.commonService.navToLogout();
  }
}
