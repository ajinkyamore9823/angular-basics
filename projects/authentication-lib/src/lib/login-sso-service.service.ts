import { Injectable } from '@angular/core';
import {  KeycloakService } from 'keycloak-angular';

@Injectable({
  providedIn: 'root',
})
export class LoginSsoServiceService {
  keycloak: [
    {
      issuer: 'https://rsmkeycloakapp.azurewebsites.net/auth/',
      realm: 'sso_keycloak',
      clientId: 'sso-client',
     
    },
    {
      issuer: 'https://rsmkeycloakapp.azurewebsites.net/auth/',
      realm: 'cummins_poc',
      clientId: 'cummins-client',
     
    },
  ];
  

  getKeycloakConfig(realm: string) {
    return this.keycloak.find((config) => config.realm === realm);
  }
    
}
