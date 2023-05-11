import { Injectable } from '@angular/core';
import * as JSZip from 'jszip';
import * as X2JS from 'x2js';
import * as CSVJSON from 'csvjson-csv2json';
import { Observable } from 'rxjs';
import { IntercomService } from './intercom.service';
import { TOASTER_TYPES } from '../kpit-component/models/all.enum';

@Injectable({
  providedIn: 'root'
})
export class FileParserService {

  files: any[];

  constructor(private intercom: IntercomService) { }

  public parseFileData(inputFile: any[], skipFileCheck = false): any {
    this.files = [];
    this.files = inputFile;
    if (this.files != undefined && this.files[0] != undefined) {
      if (this.files[0].type === 'application/json') {
        const reader = new FileReader();
        reader.readAsText(this.files[0], 'UTF-8');
        return Observable.create(observer => {
          reader.onloadend = () => {
            console.log(JSON.parse(reader.result.toString()));
            try {
              const parsedJson = JSON.parse(reader.result.toString());
              observer.next(parsedJson);
            } catch {
              observer.error('error parsing file');
            }
            observer.complete();
          };
        });
      } else if (this.files[0].type === 'text/csv' || this.files[0].type === 'application/vnd.ms-excel') {
        const reader = new FileReader();
        reader.readAsText(this.files[0], 'UTF-8');
        return Observable.create(observer => {
          reader.onloadend = () => {
            const csvjson: any = CSVJSON;

            try {
              console.log();
              const parsedJson = csvjson(reader.result, {
                parseNumbers: true,
                parseJSON: true
              });
              observer.next(parsedJson);
            } catch {
              observer.error('error parsing file');
            }
            observer.complete();
          };
        });
      } else {
        const zipFile: JSZip = new JSZip();
        return Observable.create(observer => {
          zipFile.loadAsync(this.files[0]).then((zip) => {
            const parsedFiles: any = [];
            let xmlFound = false;
            Object.keys(zip.files).forEach((filename) => {
              if ((filename.includes('ConfigurationManifest') || filename.includes('download_descriptor') || filename.includes('SoftwareManifest')) &&  filename.includes('.xml')) {
                xmlFound = true;
                zip.files[filename].async('string').then((fileData) => {
                  let x2js = new X2JS();
                  try {
                    let parsedFileData = x2js.xml2js(fileData) as any;

                    console.log("SW Manifest JSON : ", parsedFileData);
                    parsedFiles.push(parsedFileData);
                    if (!skipFileCheck)
                      if (!parsedFileData || !parsedFileData.download_descriptor) {
                        this.intercom.showToaster('Invalid file uploaded', 'please select valid zip file', TOASTER_TYPES.ERROR)
                        return;
                      }
                    observer.next(parsedFiles);
                  } catch {
                    observer.error('error parsing file');
                  }
                  observer.complete();
                });
              }
            }                        
            );
            if (!parsedFiles.length) {
              observer.next(null);
            }
            if(xmlFound === false){
              this.intercom.showToaster('Invalid File', 'Please select valid zip file with OpSoftwareManifest or OpConfigurationManifest XML file', TOASTER_TYPES.ERROR);            
              observer.error('error parsing file');
            }
          });
        });
      }
    }
  }
}
