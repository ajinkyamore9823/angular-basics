import { Component } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';
import { KpitButtonComponent } from '../../common/kpit-button/kpit-button.component';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-un-authorized-access',
  standalone: true,
  imports: [TranslateModule, KpitButtonComponent],
  templateUrl: './un-authorized-access.component.html',
  styleUrls: ['./un-authorized-access.component.scss'],
})
export class UnAuthorizedAccessComponent {
  constructor(public modal: NgbActiveModal) {}
}
