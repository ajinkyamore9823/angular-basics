## Custom Error Page using Routing ##
***************************************
## Author: Prashant Tikone
***************************************

## Components:
   # error.component.html [Template File]
   # error.component.scss [Style File]
   # error.component.ts [Angular Component File]
   # error.component.spec.ts [Angular Test File]

## Requirements:
   # Make sure Bootstrap and Ngx-Bootstrap are installed and working properly in your project.

## Integration and Usage:

   # Add 'CommonLibModule' in 'imports' array of your module file.
     $ import { CommonLibModule } from 'common-lib';
    
   # Add the following code in your routing file to enable an route to error page.
     
    {
        path: 'error',
        component: ErrorComponent
    }

   # Use the following code to navigation to an error page.

     **** Component.ts ****
        
        import { IErrorConfig, ErrorType } from 'common-lib';

        private errorConfig: IErrorConfig;

        goToErrorPage() {
            this.errorConfig = {
                type: ErrorType.UNKNOWN_ERROR,
                title: 'Error Title',
                description: 'Error description goes here'
            };

            this.router.navigate(['screens/error'],
            {
                queryParams: this.errorConfig
            });
        } 

## IErrorConfig Interface Properties:

   # [type] : ErrorType
    ~ Description: It is used for specifying the error type. This is a required property.
                   This property can take one of the four options from ErrorType enum given below.

   # [title] : string
    ~ Description: It is used for specifying the error title. This is an optional property.
                   Set this property to the desired error title message
                   Default Value: 'Looks like there is some error'
    
   # [description] : string
    ~ Description: It is used for specifying the error description. This is an optional                      property. Set this property to the desired error description message.
                   Default Value: 'Looks like there is some error. Please try again later'

## ErrorType Enum Properties:

    ACCESS_DENIED = 'access-denied',
    UNABLE_TO_CONNECT = 'unable-to-connect',
    DATA_NOT_AVAILABLE = 'data-not-available',
    UNKNOWN_ERROR = 'unknown-error',
    PAGE_NOT_FOUND = 'page-not-found',
    NO_DRIVERS = 'no-drivers',
    NO_FLEET_MANAGERS = 'no-fleet-managers',
    NO_FLEET_ADMIN = 'no-fleet-admin',
    NO_MANUALS = 'no-manuals',
    NO_FAQS = 'no-faqs',
    NO_VEHICLES = 'no-vehicles',
    NO_DEVICES = 'no-devices'
