// The file contents for the current environment will overwrite these during build.
// The build system defaults to the dev environment which uses `environment.ts`, but if you do
// `ng build --env=prod` then `environment.prod.ts` will be used instead.
// The list of which env maps to which file can be found in `.angular-cli.json`.

export const environment = {
  production: true,

  /** base url for service*/
  cumminsUrl: 'https://digitalplatform-backend.azurefd.net/services',

  baseUrl:
    'https://cekpitappdemo.victoriousforest-bcb03736.centralus.azurecontainerapps.io',
  blobAccount: 'sakampdemocentindia01.blob.core.windows.net',
  containerName: 'data-logger-ecu-config',
  textSelection: true,
};
