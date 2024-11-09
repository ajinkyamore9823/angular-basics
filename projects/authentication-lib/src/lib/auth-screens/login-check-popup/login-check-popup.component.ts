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

  setRealmAndIdp(idp,realm){
    this.loginssoservice.switchRealm(realm);
      this.data.submitClicked = true;
      this.dialogRef.close({...this.data,'userName':this.userName,'idp':idp});
  }
  onSignIn() {
    // domain check
    const domain = this.userName.split('@')[1].split('.')[0];
    if (domain?.toLowerCase() === "kpit") 
    {
      this.setRealmAndIdp('azure-ad','kamp_demo_keycloak')
    }
    else 
    {
      this.setRealmAndIdp('google-ad','cummins_poc')
    }
  }

  onClose() {
    this.dialogRef.close({});
  }

}
