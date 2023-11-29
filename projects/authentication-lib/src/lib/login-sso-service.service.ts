import { Injectable } from '@angular/core';
import { KeycloakService } from 'keycloak-angular';
import { KeycloakInstance } from 'keycloak-js';
// import * as Keycloak from 'keycloak-js';
// declare var Keycloak: any;
const Keycloak = require('keycloak-js');
@Injectable({
  providedIn: 'root',
})

export class LoginSsoServiceService {
  private keycloak: KeycloakInstance;
  _Keycloak = new Keycloak();
  public keycloaks =
   [ {
      issuer: 'https://rsmkeycloakapp.azurewebsites.net/auth/',
      realm: 'sso_keycloak',     
      clientId: 'sso-client',
      responseType: 'code',
      scope: 'openid profile email',
      requireHttps: false,
      showDebugInformation: true,
      disableAtHashCheck: true
     
    },
    {
      issuer: 'https://rsmkeycloakapp.azurewebsites.net/auth/',
      realm: 'cummins_poc',
      clientId: 'cummins-client',
      responseType: 'code',
      scope:'openid profile email',
      requireHttps: false,
      showDebugInformation: true,
      disableAtHashCheck: true     
    },
  ]
  
  constructor(private keycloakService : KeycloakService){
  
  }

  getKeycloakConfig(realm: string) {
    return this.keycloaks.find((config) => config.realm === realm);
  }

  // init(config: any): Promise<any> {
  //   const keycloakConfig = {
  //     ...config,
  //     // initOptions: {
  //     //           onLoad: 'check-sso',
  //     //           silentCheckSsoRedirectUri: window.location.origin + '/auth/login',
  //     //         }
  //   };

  //   this.keycloak = Keycloak(keycloakConfig);

  //   return new Promise((resolve, reject) => {
  //     this.keycloak.init({  onLoad: 'check-sso' })
  //       .success(() => {
  //         resolve('true');
  //       })
  //       .error((error: any) => {
  //         reject(error);
  //         console.log('err',err);
          
  //       });
  //   });
  // }
    

  init(config: any,keycloakService : KeycloakService) {
    return () =>
    keycloakService.init({
      config: {
        url: config.issuer,
        realm: config.realm,
        clientId: config.clientId,
      },
      initOptions: {
        onLoad: 'check-sso',
        silentCheckSsoRedirectUri: window.location.origin + '/auth/login',
      }
    });
  }
  switchRealm(realm: string) {
    const config = this.getKeycloakConfig(realm);
    // this.init(config,keycloakService);
  }
}
