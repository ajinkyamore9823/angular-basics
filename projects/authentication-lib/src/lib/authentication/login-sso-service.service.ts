import { Injectable } from '@angular/core';
import { KeycloakService } from 'keycloak-angular';
// import { KeycloakInstance } from 'keycloak-js';
@Injectable({
  providedIn: 'root',
})

export class LoginSsoServiceService {
  public _keycloakInstance: KeycloakService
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

  constructor(public keycloakService : KeycloakService){ 
    this._keycloakInstance = new KeycloakService()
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
    

  init(config: any): Promise<boolean> {
    return this.keycloakService.init({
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
    this.init(config);
  }
}
