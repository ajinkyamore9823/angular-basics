import { Component, OnInit, Input } from '@angular/core';

@Component({
  selector: 'alert',
  templateUrl: './alert.component.html',
  styleUrls: ['./alert.component.scss']
})
export class AlertComponent implements OnInit {

  @Input() type = 'error';
  @Input() alertMsg = '';
  constructor() { }

  isErrorAlert() {
    if (this.type === 'error') {
      return true;
    } else if (this.type === 'success') {
      return false;
    }
    return true;
  }
  ngOnInit() {
  }

}
