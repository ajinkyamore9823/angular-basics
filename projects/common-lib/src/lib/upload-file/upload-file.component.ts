import { Component, OnInit, Input, ViewChild, ElementRef,
         EventEmitter, Output, OnChanges, SimpleChange, OnDestroy, HostListener } from '@angular/core';
import { FileType } from '../kpit-component/models/upload-file.model';
import { FileHandle } from '../kpit-component/custom-directives/drag-drop.directive';
import { HttpClient } from '@angular/common/http';
import { UploadFileService } from './upload-file.service';
import { SnackBarService } from '../services/snack-bar.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'kpit-upload-file',
  templateUrl: './upload-file.component.html',
  styleUrls: ['./upload-file.component.scss']
})
export class UploadFileComponent implements OnInit, OnChanges, OnDestroy {

  url: string;
  fileData: any;
  fileToUpload: any;
  subscribeObject: Subscription;
  @Input() set apiUrl(value) {
    this.submitFile(value);
    this.url = value;
  }

  get apiUrl() {
    return this.url;
  }

  /*
  // jscpd:ignore-start
*/
  @Input() fileType: FileType;
  @Input() succesMessage = '<strong>File Ready to Upload!<strong>';

  @Output() discardPressed = new EventEmitter<any>();
  @Output() savePressed = new EventEmitter<any>();
  @Output() submitSuccessEvent = new EventEmitter<any>();
  @Output() submitErrorEvent = new EventEmitter<any>();


  uploadingInProgress = false;
  /*
    // jscpd:ignore-end
*/

  files: FileHandle[] = [];
  isInvalidFormat = false;
  @ViewChild('upload', { static: false }) upload: ElementRef<HTMLElement>;


  constructor(private uploadFileService: UploadFileService, private snackBarService: SnackBarService) { }

  ngOnInit() {
  }

  ngOnChanges(changes: { [propName: string]: SimpleChange }) {
    if ( changes['fileType'] && changes['fileType'].previousValue !== changes['fileType'].currentValue ) {
      console.log('fileType changed', this.fileType);
      this.refresh();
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
    this.files = files;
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
      this.files = event.target.files;
      this.fileToUpload = this.files[0];
    }

    if (this.files.length === 0) {
      this.uploadingInProgress = false;
      return;
    }

    // Checking file extension
    const fileName = file.name.split('.');
    const extension = fileName[fileName.length - 1];
    if (extension !== this.fileType) {
      this.isInvalidFormat = true;
      this.files = [];
      this.uploadingInProgress = false;
      return;
    }

    // Checking file size
    const mb = 1000000;
    if (this.fileType === 'md' && file.size >= 2 * mb) {
      this.refresh();
      this.snackBarService.openSnackBar('Error! File size can not exceed 2 MB.', 'error');
      return;
    } else if (this.fileType === 'json' && file.size >= 1 * mb) {
      this.refresh();
      this.snackBarService.openSnackBar('Error! File size can not exceed 1 MB.', 'error');
      return;
    } else if (this.fileType === 'pdf' && file.size >= 30 * mb) {
      this.refresh();
      this.snackBarService.openSnackBar('Error! File size can not exceed 30 MB.', 'error');
      return;
    } else if (this.fileType === 'apk' && file.size >= 500 * mb) {
      this.refresh();
      this.snackBarService.openSnackBar('Error! File size can not exceed 500 MB.', 'error');
      return;
    } else if (this.fileType === 'zip' && file.size >= 2000 * mb) {
      this.refresh();
      this.snackBarService.openSnackBar('Error! File size can not exceed 2 GB.', 'error');
      return;
    }

    // Checking Empty File
    if (file.size === 0) {
      this.files = [];
      const errorMsg = 'Error! Uploaded file is empty.';
      this.snackBarService.openSnackBar(errorMsg, 'error');
      this.refresh();
      return;
    }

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
  submitFile(value) {
    if (value === 'error') {
      this.refresh();
      return;
    }
    if (value) {
      this.subscribeObject = this.uploadFileService.uploadFile(value, this.fileToUpload).subscribe(res => {
        console.log('response', res);
        this.submitSuccessEvent.emit({response: res, fileType: this.fileType});
      },
        err => {
          console.log('EERR', err);
          this.submitErrorEvent.emit({error: err, fileType: this.fileType});
        });
    }
    this.refresh();

  }


  /**
   * on destroy
   * When page navigates to another page, if there is any ongoing upload
   * in progress it will cancel it by unsubscribing to service
   */

  /*
  // jscpd:ignore-start
*/
  ngOnDestroy() {
    if (this.subscribeObject) {
      console.log('subscribe object', this.subscribeObject.closed);
      if (this.subscribeObject.closed === false) {
        this.subscribeObject.unsubscribe();
        this.submitErrorEvent.emit({error: 'cancelled by user', fileType: this.fileType});
      }
    }

  }

}
/*
    // jscpd:ignore-end
*/
