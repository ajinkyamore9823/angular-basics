import { Inject, Injectable, Optional } from '@angular/core';
import { KeycloakService } from 'keycloak-angular';
import { IntercomService } from 'common-lib';
import { APP_ENVIRONMENT } from 'api-lib';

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
  public keycloaksList =[];

  private isPageReloaded = false;
  constructor(@Optional() @Inject(APP_ENVIRONMENT) environment: any, public keycloakService : KeycloakService,private intercom:IntercomService){ 
    this.keycloaksList = [
      environment.keycloak,
      {
        issuer: 'https://rsmkeycloakapp.azurewebsites.net/auth/',
        realm: 'cummins_poc',
        clientId: 'cummins-client',
        responseType: 'code',
        scope: 'openid profile email',
        requireHttps: false,
        showDebugInformation: true,
        disableAtHashCheck: true
      }];
    
    this._keycloakInstance = new KeycloakService();
    this._currentRealm = {
      issuer: environment.keycloak.issuer,
      realm: environment.keycloak.realm,
      clientId: environment.keycloak.clientId,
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
