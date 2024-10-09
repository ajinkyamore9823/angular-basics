import { Injectable } from '@angular/core';
import { KeycloakService } from 'keycloak-angular';
import { IntercomService } from 'common-lib';

// import { KeycloakInstance } from 'keycloak-js';

export interface Realm {
  issuer: string | null,
  clientId: string,
  name: string
}

@Injectable({
  providedIn: 'root',
})

export class LoginSsoServiceService {
  public _keycloakInstance: KeycloakService;
  private _currentRealm;
  public keycloaksList =
   [ 
    {
      issuer: "https://kampdemokeycloak.azurewebsites.net/auth",
      realm: "kamp_demo_keycloak",
      clientId: "kamp_demo",
      responseType: "code",
      scope: "openid profile email",
      requireHttps: false,
      showDebugInformation: true,
      disableAtHashCheck: true,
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

  private isPageReloaded = false;
  constructor(public keycloakService : KeycloakService,private intercom:IntercomService){ 
    this._keycloakInstance = new KeycloakService();
    this._currentRealm = {
      issuer: "https://kampdemokeycloak.azurewebsites.net/auth",
      realm: "kamp_demo_keycloak",
      clientId: "kamp_demo",
    };
  }

    get currentRealm(): any {
        return this._currentRealm;
    }

    set currentRealm(value: any) {
        this._currentRealm = value;
    }
  
  getKeycloakConfig(realm: any) {
    return this.keycloaksList.find((config) => config.realm === realm);
  }

  public getCurrentInstance() {
    return this.currentRealm;
  }

    
  init(config: any): Promise<boolean> {
    this.intercom.setPersist('currentRealm', config.realm);
    return this.keycloakService.init({
      config: {
        url: config.issuer,
        realm: config.realm,
        clientId: config.clientId,
      },
      initOptions: {
        // onLoad: 'check-sso',
        // silentCheckSsoRedirectUri: window.location.origin + '/auth/login',
      }
    });
  }
  async switchRealm(realm: string) {
    const config = this.getKeycloakConfig(realm);
    await this.init(config);
  }
}
