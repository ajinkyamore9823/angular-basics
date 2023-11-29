import { Component, Input, OnInit } from '@angular/core';
import { MatDialogRef } from '@angular/material/dialog';
import { LoginSsoServiceService } from '../../login-sso-service.service';

@Component({
  selector: 'lib-login-check-popup',
  templateUrl: './login-check-popup.component.html',
  styleUrls: ['./login-check-popup.component.scss']
})
export class LoginCheckPopupComponent implements OnInit {
  @Input() title: string;
  @Input() description: string;
  userName: string = '';

  constructor(public dialogRef: MatDialogRef < LoginCheckPopupComponent>,private loginssoservice : LoginSsoServiceService) { }

  ngOnInit(): void {
  }
  onSignIn() {
    this.loginssoservice.switchRealm('cummins_poc');
  }

  onClose() {
    this.dialogRef.close({});
  }

}
