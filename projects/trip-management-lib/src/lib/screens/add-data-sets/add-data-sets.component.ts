import { Component, HostListener, OnInit, ViewChild, ElementRef } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { ActivatedRoute, Router } from '@angular/router';
import { IntercomService, PopupComponent, TOASTER_TYPES, ErrorHandlingService, FileType } from 'common-lib';

@Component({
  selector: 'lib-add-data-sets',
  templateUrl: './add-data-sets.component.html',
  styleUrls: ['./add-data-sets.component.scss']
})
export class AddDataSetsComponent implements OnInit {
  @ViewChild('upload', { static: false }) upload: ElementRef<HTMLElement>;
  activeSlide = 'Add Data';
  mainContentOptions = {
    tabs: ['Add Data']
  };
  dataUploadForm: FormGroup;
  algorithmsList: [];
  selectedAlgorithm: any;
  public apiUrl: any;
  public docType: FileType = FileType.ZIP;
  myFiles: any = [];
  links: any;
  dataSet: any;
  editMode = false;
  totalFiles: any = 0;
  extensions: any = [];
  apiUrlList: any;
  fileUploadCount = 0;
  selectedDataSetId: any;
  vin = null;
  uploadInProgress: boolean;
  dRef: any = null;
  uploadingInProgress = false;
  files = [];
  file: any;


  constructor(
    private intercom: IntercomService,
    private router: Router,
    public dialog: MatDialog,
    private route: ActivatedRoute) { }

  ngOnInit() {
    this.intercom.setSelectedModule("trip-mgmt")
    this.route.queryParams.subscribe((params) => {
      console.log('params', params);
      this.algorithmsList = JSON.parse(params.algorithms);
      this.selectedAlgorithm = params.selectedAlgorithm;
      if (params.dataSet) {
        this.dataSet = JSON.parse(params.dataSet);
        this.editMode = true;
        this.selectedDataSetId = this.dataSet.id;
        this.vin = params.vin;
      }
      this.initForm();

    });
  }

  afterTabSelected(label) {
    this.activeSlide = label;
  }

  onCancelClick() {
    this.router.navigateByUrl('/screens/trip-mgmt/data-sets-list');
  }
  call() {
  }


  initForm() {
    let title = null;
    if (this.dataSet) {
      title = this.dataSet.title;
    }
    this.dataUploadForm = new FormGroup({
      algorithm: new FormControl(this.selectedAlgorithm, [Validators.required]),
      dataSetTitle: new FormControl(title, [Validators.required, Validators.maxLength(99)]),
      vin: new FormControl(this.vin, [Validators.required, Validators.maxLength(17), Validators.minLength(3),
      Validators.pattern(/^[A-Za-z0-9_-]+$/)])
    });
  }

  dataUpload() {
  }

  /**
   * Opens file explorer on click on 'browse'
   */
  onLinkClick() {
    const input = document.getElementById('file_input') as any;
    input.click();
  }

  onFileDropped(event) {

  }

  // Upload file code

  onFileChange(event) {
    console.log('event', event);
    // tslint:disable-next-line:prefer-for-of
    for (let i = 0; i < event.target.files.length; i++) {
      this.myFiles.push(event.target.files[i]);
    }
    console.log('files', this.myFiles);
  }

  selectedFiles = [];

  onFileInputChange(event) {
    console.log('selected files', event);
    const files = event.target.files;
    this.selectedFiles = [];

    for (let i = 0; i < files.length; i++) {
      this.selectedFiles.push(files[i]);
    }
  }


}
