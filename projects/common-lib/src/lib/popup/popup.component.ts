import { AfterViewInit, Component, EventEmitter, Inject, Input, OnInit, Output } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';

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
  @Output() OnSelectionDone: EventEmitter<any> = new EventEmitter();

  constructor(
    public dialogRef: MatDialogRef<PopupComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
  ) {
    this.show = data.show || false;
    this.title = data.title || '';
    this.description = data.description || '';
    this.progressTitle = data.progressTitle || '';
    this.showLoading = data.showLoading || false;
  }

  ngOnInit(): void {

  }

  ngAfterViewInit() {
    this.serverCall();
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
    const duration = 5000;
    let currentProgess = 0;
    const steps = 10;

    progressBar.attr('max', duration);
    progressBar.attr('value', 2000);
    container.css('display', 'block');

    const timer = setInterval(function() {
      currentProgess += steps;
      progressBar.attr('value', currentProgess);

      if (currentProgess >= duration) {
        clearInterval(timer);
      }
    }, steps);
  }

}
