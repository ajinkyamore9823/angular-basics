// This file can be replaced during build by using the `fileReplacements` array.
// `ng build --prod` replaces `environment.ts` with `environment.prod.ts`.
// The list of file replacements can be found in `angular.json`.

export const environment = {
    production: true,
    baseUrl: 'https://dms-staging-api-bwg3ddccgqakavas.z01.azurefd.net',// 'https://api.stg.pioneertelematics.com',
    keycloak: {
      issuer: "https://https://kampdemokeycloak.azurewebsites.net/auth/realms/kamp_demo_keycloak",
      realm: "kamp_demo_keycloak",
      clientId: "kamp_demo",
      responseType: "code",
      scope: "openid profile email",
      requireHttps: false,
      showDebugInformation: true,
      disableAtHashCheck: true,
    },
    // aws_project_region: 'eu-west-1',
    // aws_cognito_region: 'eu-west-1',
    // aws_user_pools_id: 'eu-west-1_EhoedHTg9',
    // aws_user_pools_web_client_id: '7suijv9lbb9055tf6phikajv0v'
  };
  
  /*
   * For easier debugging in development mode, you can import the following file
   * to ignore zone related error stack frames such as `zone.run`, `zoneDelegate.invokeTask`.
   *
   * This import should be commented out in production mode because it will have a negative impact
   * on performance if an error is thrown.
   */
  // import 'zone.js/dist/zone-error';  // Included with Angular CLI.
  
