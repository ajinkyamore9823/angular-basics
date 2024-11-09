import { AfterViewInit, Component, EventEmitter, Inject, Input, OnInit, Output } from '@angular/core';
import { UntypedFormGroup } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { TOASTER_TYPES } from '../kpit-component/models/all.enum';
import { TranslateService } from '@ngx-translate/core';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-popup',
  templateUrl: './popup.component.html',
  styleUrls: ['./popup.component.scss']
})
export class PopupComponent implements OnInit, AfterViewInit {
  @Input() show: boolean;
  @Input() title: string;
  @Input() progressTitle: string;
  @Input() description: string = '';
  @Input() showLoading = false;
  @Input() showLExecuteCommand = false;
  @Input() showCompleted: false;
  @Input() type: TOASTER_TYPES;
  @Input() fileName = '';
  @Output() OnSelectionDone: EventEmitter < any > = new EventEmitter();
  timerNumber;
  progressPercent = 0;
  infiniteLoading = false;
  executeCommandFormGroup: UntypedFormGroup;
  executeCommandData = {
    hardwareComponent: '',
    command: '',
    id: null
  };
  /*
    // jscpd:ignore-start
  */
  showConfirm = false;
  hardwareComponents = ['HC1', 'HC2', 'HC3'];
  constructor(
    public dialogRef: MatDialogRef <PopupComponent> ,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private translate:TranslateService
  ) {

    let userSelectedLanguage:any = localStorage.getItem('selectedUserLanguage');
    userSelectedLanguage = JSON.parse(userSelectedLanguage);
    if (userSelectedLanguage) {
      this.translate.use(userSelectedLanguage?.code);
    }else{
      this.translate.use('en');
    }

    this.show = data.show || false;
    this.title = data.title || '';
    this.description = data.description || '';
    this.progressTitle = data.progressTitle || '';
    this.showLoading = data.showLoading || false;
    this.showCompleted = data.showCompleted || false;
    this.showLExecuteCommand = data.showLExecuteCommand || false;
    this.fileName = data.fileName || '';
    this.type = data.type || TOASTER_TYPES.SUCCESS;
    if (this.type === TOASTER_TYPES.LOADING) {
      this.showLoading = true;
      this.infiniteLoading = false;
      this.progressPercent = data.progressPercent || -1;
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
    this.translate.instant('COMMON.SUCCESS');  
    if(this.type === TOASTER_TYPES.LOADING){
      this.timerNumber = this.generateRangeWithInterval(0,85,35);
    }else if(this.type === TOASTER_TYPES.LOADING_COMPLETE){
      this.timerNumber = this.generateRangeWithInterval(85,100,34);
    }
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
    if(this.type === TOASTER_TYPES.PAGE_LEAVE_CONFIRMATION){
      this.dialogRef.close(true);
    }else{
      this.dialogRef.close({data: "success"});
      this.OnSelectionDone.emit();
    }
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

  generateRangeWithInterval(start: number, end: number, intervalMs: number): Observable<number> {
    if (start > end) {
      throw new Error('Start number should be less than or equal to end number');
    }
    // Create an observable that emits numbers at the specified interval
    return new Observable<number>(subscriber => {
      let current = start;
      // Create an interval observable
      const intervalId = setInterval(() => {
        if (current > end) {
          clearInterval(intervalId);
          subscriber.complete();
        } else {
          subscriber.next(current++);
        }
      }, intervalMs);

      // Clean up interval on unsubscribe
      return () => {
        clearInterval(intervalId);
      };
    });
  }



}
/*
    // jscpd:ignore-end
  */