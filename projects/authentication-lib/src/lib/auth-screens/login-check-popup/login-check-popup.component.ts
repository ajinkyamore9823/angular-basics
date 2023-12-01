import { Component, Inject, Input, OnInit } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { LoginSsoServiceService } from '../../authentication/login-sso-service.service';

@Component({
  selector: 'lib-login-check-popup',
  templateUrl: './login-check-popup.component.html',
  styleUrls: ['./login-check-popup.component.scss']
})
export class LoginCheckPopupComponent implements OnInit {
  @Input() title: string;
  @Input() description: string;
  userName: string = '';

  constructor(public dialogRef: MatDialogRef < LoginCheckPopupComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private loginssoservice : LoginSsoServiceService) { }

  ngOnInit(): void {
  }
  onSignIn() {
    // domain check
    const domain = this.userName.split('.')[0].split('@')[1];
    if (domain.toLocaleLowerCase() === "kpit") this.loginssoservice.switchRealm("sso_keycloak");
    else this.loginssoservice.switchRealm("cummins_poc");

    this.data.submitClicked = true;
    this.dialogRef.close(this.data);
  }

  onClose() {
    this.dialogRef.close({});
  }

}
