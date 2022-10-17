import { Component, Input, OnInit } from '@angular/core';

@Component({
  selector: 'app-button',
  templateUrl: './button.component.html',
  styleUrls: ['./button.component.css']
})
export class ButtonComponent implements OnInit {
 @Input() color = 'primary';
 @Input() isDisabled : boolean ;
 
  constructor() { }

  ngOnInit(): void {
    console.log('isDisabled from btn',this.isDisabled);
  }

}
