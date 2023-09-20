import { AfterViewInit, Component, EventEmitter, Inject, Input, OnInit, Output } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { TOASTER_TYPES } from 'common-lib';


@Component({
  selector: 'lib-binary-popup',
  templateUrl: './binary-popup.component.html',
  styleUrls: ['./binary-popup.component.scss']
})
export class BinaryPopupComponent implements OnInit {

  @Input() show: boolean;
  @Input() title: string;
  @Input() progressTitle: string;
  @Input() description: string;
  @Input() percent :string;
  @Input() showLoading = false;
  @Input() showLExecuteCommand = false;
  @Input() showCompleted: false;

  @Input() type: TOASTER_TYPES;
  @Output() OnSelectionDone: EventEmitter < any > = new EventEmitter();

  progressPercent = 0;
  infiniteLoading = false;
  executeCommandFormGroup: FormGroup;
  executeCommandData = {
    hardwareComponent: '',
    command: '',
    id: null
  };

  showConfirm = false;

  hardwareComponents = ['HC1', 'HC2', 'HC3'];
  constructor(
    public dialogRef: MatDialogRef < BinaryPopupComponent > ,
    @Inject(MAT_DIALOG_DATA) public data: any,
  ) {
    this.show = data.show || false;
    this.title = data.title || '';
    this.description = data.description || '';
    this.percent= data.percent || '';
    this.progressTitle = data.progressTitle || '';
    this.showLoading = data.showLoading || false;
    this.showCompleted = data.showCompleted || false;
    this.showLExecuteCommand = data.showLExecuteCommand || false;
    this.type = data.type || TOASTER_TYPES.SUCCESS;
    if (this.type === TOASTER_TYPES.LOADING) {
      this.showLoading = true;
      this.infiniteLoading = false;
      this.progressPercent = data.progressPercent || -1;

      // if (this.progressPercent >= 100) {
      //   this.onCancleClicked();
      // } else {
      //   setTimeout(() => {
      //     this.serverCall();
      //   }, 100);
      // }
    }
    if (this.type === TOASTER_TYPES.EXECUTE_COMMAND) {
      this.showLExecuteCommand = true;
      this.executeCommandData = data.executeCommandData
    }
    if(this.data.showConfirm === true){
      this.showConfirm = true;
    }else{
      this.showConfirm = false;
    }
  }

  ngOnInit(): void {
    console.log('showCompleted', this.showCompleted);
  }

  ngAfterViewInit() {

  }

  onCancleClicked() {
    this.show = false;
    this.dialogRef.close(null);
  }

  onDone() {
    this.dialogRef.close({});
    this.OnSelectionDone.emit();
  }

  onClose() {
    this.dialogRef.close({});
  }

  onconfirmClicked(){
    this.dialogRef.close({data: "success"});
    this.OnSelectionDone.emit();
  }

  serverCall() {
    const container = $('#disabledBackgroundContainer');
    const progressBar = $('#progressBar');
    const duration = 100;
    let currentProgess = 0;
    const steps = 10;

    progressBar.attr('max', duration);
    progressBar.attr('value', 30);
    container.css('display', 'block');
    if (this.progressPercent == -1) {
      const timer = setInterval(function () {
        currentProgess += steps;
        progressBar.attr('value', currentProgess);

        if (currentProgess >= duration) {
          clearInterval(timer);
        }
      }, 1000);
    } else {
      progressBar.attr('value', this.progressPercent);
    }
  }

}


