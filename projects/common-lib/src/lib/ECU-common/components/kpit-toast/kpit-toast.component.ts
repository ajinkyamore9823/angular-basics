import { Component, OnDestroy } from '@angular/core';
import { Subscription } from 'rxjs';
import { ToastMessage, ToastService } from '../../services/toast.service';
import { NgClass, NgIf } from '@angular/common';
import { TranslateModule } from '@ngx-translate/core';
import { AssetUrlPipeStandaloneForToast } from '../../pipe/asset-url-toast.pipe';


@Component({
  selector: 'app-kpit-toast',
  standalone: true,
  templateUrl: './kpit-toast.component.html',
  styleUrls: ['./kpit-toast.component.scss'],
  imports: [NgIf, NgClass, TranslateModule, AssetUrlPipeStandaloneForToast ],
})
export class KpitToastComponent implements OnDestroy {
  toast: ToastMessage | null = null;
  public subscription: Subscription;
  constructor(private toastService: ToastService) {
    this.subscription = this.toastService.toast$.subscribe((toast) => {
      this.toast = toast;
      if (toast) {
        setTimeout(() => this.hideToast(), 5000);
      }
    });
  }

  /** This is ngOnDestroy */

  ngOnDestroy() {
    if (
      this.subscription &&
      typeof this.subscription.unsubscribe === 'function'
    ) {
      this.subscription.unsubscribe();
    }
  }
  /** This is hideToast */

  hideToast() {
    this.toastService.hideToast();
  }
}
