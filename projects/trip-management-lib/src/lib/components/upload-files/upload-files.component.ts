import {
  Component, OnInit, Input, ViewChild, ElementRef,
  EventEmitter, Output, OnChanges, SimpleChange, OnDestroy, HostListener
} from '@angular/core';
import { SnackBarService } from 'common-lib';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Subscription } from 'rxjs';
import { SafeUrl } from '@angular/platform-browser';
import * as JSZip from 'jszip';

export interface FileHandle {
  file: File;
  url: SafeUrl;
}

@Component({
  selector: 'lib-upload-file',
  templateUrl: './upload-files.component.html',
  styleUrls: ['./upload-files.component.scss']
})
export class UploadFilesComponent implements OnInit, OnChanges, OnDestroy {

  url: any;
  fileData: any;
  fileToUpload: any;
  subscribeObject: Subscription;
  @Input() set apiUrl(value) {
    this.submitFile(value);
    this.url = value;
  }
  @Input() selectedAlgorithm;

  get apiUrl() {
    return this.url;
  }

  @Input() fileType = 'zip';
  @Input() succesMessage = '<strong>File Ready to Upload!<strong>';

  @Output() discardPressed = new EventEmitter<any>();
  @Output() savePressed = new EventEmitter<any>();
  @Output() submitSuccessEvent = new EventEmitter<any>();
  @Output() submitErrorEvent = new EventEmitter<any>();
  @Output() filesAdded = new EventEmitter<any>();
  modelName: any;
  uploadingInProgress = false;
  files = [];
  isInvalidFormat = false;
  @ViewChild('upload', { static: false }) upload: ElementRef<HTMLElement>;


  constructor(private snackBarService: SnackBarService, private http: HttpClient) { }
  filetypeString: 'fileType';
  ngOnInit() {
    this.modelName = localStorage.getItem('selectedAlgorithmname');
    if(this.selectedAlgorithm){
      this.modelName = this.selectedAlgorithm;
    }

  }

  ngOnChanges(changes: { [propName: string]: SimpleChange }) {
    if (changes[this.filetypeString] && changes[this.filetypeString].previousValue !== changes[this.filetypeString].currentValue) {
      console.log('fileType changed', this.fileType);
      this.refresh();
    }

    if(this.selectedAlgorithm){
      this.modelName = this.selectedAlgorithm;
    }
  }

  /**
   * Opens file explorer on click on 'browse'
   */
  onLinkClick() {
    const el: HTMLElement = this.upload.nativeElement;
    el.click();
  }


  /**
   * Files dropped using drag'n'drop method
   * @param files containing file which is dropped
   */
  filesDropped(files) {
    // this.files = files;
    files.forEach(element => {
      this.files.push(element.file);
    });
    this.fileToUpload = files[0];
    this.onFileChange(files[0].file, 'drag');
  }


  /**
   * Determines whether file to be uploaded changed
   * @param event containing file
   * @param type tells how file is uploaded drag or browse
   */
  onFileChange(event, type) {
    console.log('on File change');
    const file = type === 'drag' ? event : event.target.files[0];
    this.uploadingInProgress = true;
    if (type !== 'drag') {
      const files = event.target.files;
      let i;
      for (i = 0; i < event.target.files.length; i++) {
        this.files.push(event.target.files[i]);
      }
      /* files.forEach(element => {
        this.files.push(element);
      }); */
      this.fileToUpload = this.files[0];
    }
    console.log('files', this.files);

    if (this.files.length === 0) {
      this.uploadingInProgress = false;
      return;

    }
    const extentions = [];
    // Checking file extension
    this.files.forEach((fileInLoop) => {

      const fileName = fileInLoop.name.split('.');
      const extension = fileName[fileName.length - 1];
      extentions.push(extension);
      if (extension !== this.fileType) {
        this.isInvalidFormat = true;
        this.files = [];
        this.uploadingInProgress = false;
        return;
      }
      // console.log('files ex ', extentions);
    });
    this.filesAdded.emit({ noOfFiles: this.files.length, fileExtensions: extentions, file: this.files });
    this.uploadingInProgress = false;


  }


  /**
   * Discards upload file component emits event regarding same
   */
  discard() {
    this.discardPressed.emit({ request: 'discard', file: this.files });
    this.refresh();
  }


  /**
   * Saves upload file component and emits event regarding same
   */
  save() {
    this.savePressed.emit({ request: 'save', file: this.files, fileType: this.fileType });
    // this.refresh();
  }


  /**
   * Refreshs upload file component
   */
  /*
  // jscpd:ignore-start
*/
  refresh() {
    const fileInputElement = document.getElementById('upload') as HTMLInputElement;
    if (fileInputElement !== null) {
      fileInputElement.value = null;
    }

    this.uploadingInProgress = false;
    this.files = [];
    this.isInvalidFormat = false;
  }


  /**
   * Submits file, calls API and uploads it to server
   * @param value contains url to which file is to be uploaded
   * @returns  terminates in case of any error
   */
/*
    // jscpd:ignore-end
*/
  submitFile(value) {
    if (value === 'error') {
      this.refresh();
      return;
    }

    if (value && this.files.length > 0) {
      console.log('put api call', this.files);

      for (let i = 0; i < this.files.length; i++) {
        console.log('file uploading>>>>>', this.files[i]);

        let model ;
        if (this.modelName === 'EV_RANGE_PREDICTION') {
          model = 'model:evrange';
        } else if (this.modelName === 'Driver Score') {
          model = 'model:driverscore';
        } else if (this.modelName === 'Image RUL') {
          model = 'model:imagerul';
        } else if (this.modelName === 'LI_ION_BATTERY') {
          model = 'model:liion';
        }
        const file = this.files[i];
        // Add meta data to zip file to process in common data pipeline
        const zip = new JSZip();
        JSZip.loadAsync(file)
          .then((loadedZip) => {
            loadedZip.file('__metadata__.txt', model);

        // Generate the modified file
            loadedZip.generateAsync({ type: 'blob' })
          .then((modifiedContent) => {
            // send the file to upload
            this.subscribeObject = this.uploadFile(value[i], modifiedContent).subscribe(
              (res) => {
                // console.log('response file upload', res);
                this.submitSuccessEvent.emit({ response: res, fileType: this.fileType });
              },
              (err) => {
                // console.log('EERR', err);
                this.submitErrorEvent.emit({ error: err, fileType: this.fileType });
              }
            );
          });
        });
      }
    }

    this.refresh();
  }

  /**
   * Uploads file
   * @param uploadUrl parameter containin url and other data for file uploading
   * @param file file that needs to be upload
   * @returns observable with response of api
   */
  uploadFile(uploadUrl, file) {
    // const url = uploadUrl.url;
    // let formData = new FormData();
    // formData.append('key', uploadUrl.fields.key);
    // formData.append('x-amz-algorithm', uploadUrl.fields['x-amz-algorithm']);
    // formData.append('x-amz-credential', uploadUrl.fields['x-amz-credential']);
    // formData.append('x-amz-date', uploadUrl.fields['x-amz-date']);
    // formData.append('policy', uploadUrl.fields.policy);
    // formData.append('x-amz-signature', uploadUrl.fields['x-amz-signature']);
    // formData.append('x-amz-security-token', uploadUrl.fields['x-amz-security-token']);
    // formData.append('file', file);

    // let headers = new HttpHeaders();
    // // headers = headers.set('Content-Type', 'application/octet-stream');
    // headers = headers.set('Content-Type', 'application/zip');

    // return this.http.post(url, formData);

    const url = uploadUrl;
    const formData = new FormData();
    formData.append('file', file);
    let headers = new HttpHeaders();
    headers = headers.set('Content-Type', 'application/zip');
    return this.http.put(url, formData);
  }


  /**
   * on destroy
   * When page navigates to another page, if there is any ongoing upload
   * in progress it will cancel it by unsubscribing to service
   */
  ngOnDestroy() {
    if (this.subscribeObject) {
      console.log('subscribe object', this.subscribeObject.closed);
      if (this.subscribeObject.closed === false) {
        this.subscribeObject.unsubscribe();
        this.submitErrorEvent.emit({ error: 'cancelled by user', fileType: this.fileType });
      }
    }

  }

}
