import { Injectable } from '@angular/core';
import { KeycloakService } from 'keycloak-angular';
import { KeycloakInstance } from 'keycloak-js';
import * as Keycloak from 'keycloak-js';
// declare var Keycloak: any;

@Injectable({
  providedIn: 'root',
})

export class LoginSsoServiceService {
  private keycloak: KeycloakInstance;
  public keycloaks =
    {
      issuer: 'https://rsmkeycloakapp.azurewebsites.net/auth/',
      realm: 'sso_keycloak',
      // realm2: 'cummins_poc',
      clientId: 'sso-client',
      // clientId2: 'cummins-client',
      responseType: 'code',
      scope: 'openid profile email',
      requireHttps: false,
      showDebugInformation: true,
      disableAtHashCheck: true
     
    };
    // {
    //   issuer: 'https://rsmkeycloakapp.azurewebsites.net/auth/',
    //   realm: 'cummins_poc',
    //   clientId: 'cummins-client',
    //   responseType: 'code',
    //   scope:'openid profile email',
    //   requireHttps: false,
    //   showDebugInformation: true,
    //   disableAtHashCheck: true
     
    // },
  
  
  constructor(){
  
  }

  // getKeycloakConfig(realm: string) {
  //   return this.keycloaks.find((config) => config.realm === realm);
  // }

  init(config: any): Promise<any> {
    const keycloakConfig = {
      ...config,
      initOptions: {
                onLoad: 'check-sso',
                silentCheckSsoRedirectUri: window.location.origin + '/auth/login',
              }
    };

    this.keycloak = Keycloak(keycloakConfig);

    return new Promise((resolve, reject) => {
      this.keycloak.init({ onLoad: 'login-required' })
        .success(() => {
          resolve('true');
        })
        .error((error: any) => {
          reject(error);
        });
    });
  }
    
  // switchRealm(realm: string) {
  //   const config = this.getKeycloakConfig(realm);
  //   this.init(config);
  // }
}
