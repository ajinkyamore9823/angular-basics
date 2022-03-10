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
      if (this.files[0].type === "application/json") {
        let reader = new FileReader();
        reader.readAsText(this.files[0], "UTF-8");
        return Observable.create(observer => {
          reader.onloadend = () => {
            console.log(JSON.parse(reader.result.toString()));
            try {
              let parsedJson = JSON.parse(reader.result.toString())
              observer.next(parsedJson);
            } catch {
              observer.error("error parsing file");
            }
            observer.complete();
          };
        });
      } else if (this.files[0].type === "text/csv" || this.files[0].type === 'application/vnd.ms-excel') {
        let reader = new FileReader();
        reader.readAsText(this.files[0], "UTF-8");
        return Observable.create(observer => {
          reader.onloadend = () => {
            let csvjson: any = CSVJSON;

            try {
              console.log();
              let parsedJson = csvjson(reader.result, {
                parseNumbers: true,
                parseJSON: true
              });
              observer.next(parsedJson);
            } catch {
              observer.error("error parsing file");
            }
            observer.complete();
          };
        });
      } else {
        let zipFile: JSZip = new JSZip();
        return Observable.create(observer => {
          zipFile.loadAsync(this.files[0]).then((zip) => {
            let parsedFiles: any = []
            Object.keys(zip.files).forEach((filename) => {
              if (filename.includes(".xml")) {
                zip.files[filename].async('string').then((fileData) => {
                  var x2js = new X2JS();
                  try {
                    let parsedFileData = x2js.xml2js(fileData) as any;

                    console.log("SW Manifest JSON : ", parsedFileData);
                    parsedFiles.push(parsedFileData);
                    if (!skipFileCheck)
                      if (!parsedFileData || !parsedFileData.OpSoftwareManifestCollection) {
                        this.intercom.showToaster('Invalid file uploaded', 'please select valid zip file', TOASTER_TYPES.ERROR)
                        return;
                      }
                    observer.next(parsedFiles);
                  } catch {
                    observer.error("error parsing file");
                  }
                  observer.complete();
                });
              }
            });
            if (!parsedFiles.length) {
              observer.next(null);
            }
          });
        });
      }
    }
  }
}
