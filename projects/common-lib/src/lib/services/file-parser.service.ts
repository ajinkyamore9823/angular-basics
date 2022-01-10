import { Injectable } from '@angular/core';
import * as JSZip from 'jszip';
import * as X2JS from 'x2js';

@Injectable({
  providedIn: 'root'
})
export class FileParserService {

  files: any[];

  constructor() { }

  public parseFileData(inputFile: any[]): any {
    this.files = [];
    this.files = inputFile;
    if(this.files != undefined && this.files[0] != undefined){
      if(this.files[0].type === "application/json"){
        let reader = new FileReader();
        reader.readAsText(this.files[0], "UTF-8");
        reader.onload = function (evt:any) {
            console.log(JSON.parse(evt.target.result));
            try{
              let parsedJson = JSON.parse(evt.target.result)
              return parsedJson;
            }catch{
              console.log("error parsing file");
            }            
        }
        reader.onerror = function (evt: any) {
            console.log('error reading file');
        }
      }else{
        let zipFile: JSZip = new JSZip();    
      zipFile.loadAsync(this.files[0]).then((zip) => {
        let parsedFiles:any = []
        Object.keys(zip.files).forEach((filename) => {
          if(filename.includes(".xml")){
            zip.files[filename].async('string').then((fileData) => {
              var x2js = new X2JS();
              try{
                let parsedFileData = x2js.xml2js(fileData);
              console.log("SW Manifest JSON : " + parsedFileData);
              parsedFiles.push(parsedFileData);
              return parsedFiles;
           
              }catch{
                console.log("Unable to convert xml to json")
              }            
            });
          }         
        });
     });
      }
    } 
  }
}
