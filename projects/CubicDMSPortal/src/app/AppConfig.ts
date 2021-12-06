export function InitConfig(config: AppConfig) { return () => config.load(); }

import { Injectable } from '@angular/core';
import { LocalStorageService, CryptoServiceService } from 'common-lib';

@Injectable({
    providedIn: 'root'
})
export class AppConfig {
    public Settings: any;

    constructor(private localStorageService: LocalStorageService, private cryptoService: CryptoServiceService) { }

    load() {
        return new Promise((resolve) => {
            this.Settings = this.httpGet('assets/data/config.json?_cache_buster=' + new Date().getTime());
            console.log(this.Settings)
            resolve(true);
        });
    }

    httpGet(theUrl): any {
        const xmlHttp = new XMLHttpRequest();
        xmlHttp.open('GET', theUrl, false); // false for synchronous request
        xmlHttp.send(null);
        this.localStorageService.setItem('config', this.cryptoService.encryptData(JSON.parse(xmlHttp.responseText)));
        return JSON.parse(xmlHttp.responseText);
    }
}