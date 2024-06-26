import { Component, Input, OnInit } from '@angular/core';

@Component({
  selector: 'app-button',
  templateUrl: './button.component.html',
  styleUrls: ['./button.component.scss']
})
export class ButtonComponent implements OnInit {
 @Input() color = 'primary';
 @Input() isDisabled : boolean ;
 @Input() minimumWidth = ''
 
  constructor() { }

  ngOnInit(): void {
    console.log('isDisabled from btn',this.isDisabled);
  }

}
