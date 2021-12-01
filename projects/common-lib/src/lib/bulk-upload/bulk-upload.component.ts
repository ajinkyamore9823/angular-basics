import { Component, ViewChild, ElementRef } from '@angular/core';
import { BsModalRef } from 'ngx-bootstrap/modal';
import { FileHandle } from '../custom-directives/drag-drop.directive';

@Component({
  selector: 'kpit-bulk-upload',
  templateUrl: './bulk-upload.component.html',
  styleUrls: ['./bulk-upload.component.scss']
})
export class BulkUploadComponent {

  modalBody;
  modalTitle;
  objectOfView;
  jsontoCSV;
  files: FileHandle[] = [];
  @ViewChild('upload', { static: false }) upload: ElementRef<HTMLElement>;

  constructor(public bsModalRef: BsModalRef) { }
  /**
   * Closes modal
   */
  closeModal() {
    // Method of ngx-modal service to close the modal
    this.bsModalRef.hide();
  }

  /**
   * Determines whether button click on
   * @param buttonPressed msg
   * @param way upload or dragdrop
   */
  onButtonClick(buttonPressed, way) {
    this.modalTitle = 'bulkUpload';
    // Calling function of DefaultModalService to emit the event on buttom pressed
    if (way === 'openBulkUpload' && buttonPressed === 'wrong_file_format') {
      this.modalTitle = 'bulkUpload';
    } else if (way === 'close' && (buttonPressed === 'bulkUpload' || buttonPressed === 'wrong_file_format')) {
      this.closeModal();
    } else {
      if (buttonPressed === 'wrong_file_format' && way === 'file_handling') {
        this.modalTitle = 'wrong_file_format';
      } else {
        this.closeModal();
        this.objectOfView.emitEvent(buttonPressed);
      }
    }
  }

  /**
   * Determines whether link click on
   */
  onLinkClick() {
    const el: HTMLElement = this.upload.nativeElement;
    el.click();
  }


  /**
   * Determines whether file change on
   * @param ev file
   * @param type drag drop or upload
   */
  onFileChange(ev, type) {
    const file = type === 'drag' ? ev : ev.target.files[0];
    const reader = new FileReader();
    reader.onload = (event) => {
      const fileName = file.name.split('.');
      const extension = fileName[fileName.length - 1];
      if (extension !== 'json') {
        this.onButtonClick('wrong_file_format', 'file_handling');
        this.files = [];
        return;
      } else {
        const data: any = reader.result;
        if (this.isJSON(data)) {
          const dataParse = JSON.parse(data);
          if (dataParse[0] !== undefined) {
            if (dataParse[0].SOLDTO !== undefined && dataParse[0].CONTRACTNUMBER !== undefined && dataParse[0].DEVICES !== undefined) {
              this.onButtonClick(data, 'file_handling');
            } else {
              this.modalTitle = 'wrong_file_format1';
            }
          } else {
            this.modalTitle = 'wrong_file_format1';
          }
        } else {
          this.modalTitle = 'wrong_file_format1';
        }
      }
    };
    reader.readAsText(file);
  }

  /**
   * Determines whether data string is json or not
   * @param data string to be determined
   * @returns true if valid json else false
   */
  isJSON(data) {
    try {
      JSON.parse(data);
    } catch (e) {
      return false;
    }
    return true;
  }



  /**
   * Files dropped
   * @param files uploaded file object
   */
  filesDropped(files): void {
    this.onFileChange(files[0].file, 'drag');
    this.files = files;
  }

  filterImportedDevices(devices: { status: string }[]): any {
    return devices.filter((device) => device.status === 'IMPORTED');
  }

  filterIgnoredDevices(devices: { status: string }[]): any {
    return devices.filter((device) => device.status === 'IGNORED');
  }
}
