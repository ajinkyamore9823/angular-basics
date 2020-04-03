import { enableProdMode } from '@angular/core';
import { platformBrowserDynamic } from '@angular/platform-browser-dynamic';

import { AppModule } from './app/app.module';
import { environment } from './environments/environment';

// TODO: proper intilaisation for azure thing
// import Amplify from '@aws-amplify/core';
// import * as config from './aws-exports';
// import Auth from '@aws-amplify/auth';
// import { AWSStorage } from 'authentication-lib';


// Amplify.configure(config.default);

// Auth.configure({
//   storage: AWSStorage,
// });

if (environment.production) {
  enableProdMode();
}

platformBrowserDynamic().bootstrapModule(AppModule)
  .catch(err => console.error(err));
