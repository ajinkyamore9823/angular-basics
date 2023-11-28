// This file can be replaced during build by using the `fileReplacements` array.
// `ng build --prod` replaces `environment.ts` with `environment.prod.ts`.
// The list of file replacements can be found in `angular.json`.

export const environment = {
  production: false,
  /* ************************************************** */
  envName: 'local',
  keycloak: [
    {
    issuer: 'https://rsmkeycloakapp.azurewebsites.net/auth/',
    realm: 'sso_keycloak',
    clientId: 'sso-client',
    responseType: 'code',
    scope:'openid profile email',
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
  ],
  
  /* ********************** */
  // TODO: proper base path and other variable below and in all environment files
  baseUrl: 'https://backend-dev.azurefd.net/services/profileservice'// 'https://api.dev.pioneertelematics.com',
  // aws_project_region: 'eu-west-1',
  // aws_cognito_region: 'eu-west-1',
  // aws_user_pools_id: 'eu-west-1_BohVY32wg',
  // aws_user_pools_web_client_id: '4e01i1gc9un2pop25j09ggmec9'
};
// http://52.172.229.43:8080/services/profileservice/api/v1/profile/account/user/login
// http://52.172.229.43:8080/api/v1/profile/account/user/login
/*
 * For easier debugging in development mode, you can import the following file
 * to ignore zone related error stack frames such as `zone.run`, `zoneDelegate.invokeTask`.
 *
 * This import should be commented out in production mode because it will have a negative impact
 * on performance if an error is thrown.
 */
// import 'zone.js/dist/zone-error';  // Included with Angular CLI.
