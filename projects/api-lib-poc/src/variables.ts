import { InjectionToken } from '@angular/core';

export const BASE_PATH_POC = new InjectionToken<string>('basePath');
export const APP_ENVIRONMENT_POC = new InjectionToken<string>('environment');

export const COLLECTION_FORMATS = {
    'csv': ',',
    'tsv': '   ',
    'ssv': ' ',
    'pipes': '|'
}
