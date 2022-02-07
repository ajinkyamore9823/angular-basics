import { AfterViewInit, Component, EventEmitter, Inject, Input, OnInit, Output } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { TOASTER_TYPES } from '../models/all.enum';

@Component({
  selector: 'app-popup',
  templateUrl: './popup.component.html',
  styleUrls: ['./popup.component.scss']
})
export class PopupComponent implements OnInit, AfterViewInit {
  @Input() show: boolean;
  @Input() title: string;
  @Input() progressTitle: string;
  @Input() description: string;
  @Input() showLoading = false;
  @Input() type: TOASTER_TYPES;
  @Output() OnSelectionDone: EventEmitter<any> = new EventEmitter();
  progressPercent = 0;
  infiniteLoading = false;
  constructor(
    public dialogRef: MatDialogRef<PopupComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
  ) {
    this.show = data.show || false;
    this.title = data.title || '';
    this.description = data.description || '';
    this.progressTitle = data.progressTitle || '';
    this.showLoading = data.showLoading || false;
    this.type = data.type || TOASTER_TYPES.SUCCESS;
    if (this.type === TOASTER_TYPES.LOADING) {
      this.showLoading = true;
      this.infiniteLoading = false;
      this.progressPercent = data.progressPercent || -1;

      if (this.progressPercent >= 100) {
        this.onCancleClicked()
      } else {
        setTimeout(() => {
          this.serverCall();
        }, 100);
      }
    }

  }

  ngOnInit(): void {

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
