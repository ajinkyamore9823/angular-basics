import { Component, EventEmitter, Input, OnInit, Output, ViewChild, ViewChildren } from '@angular/core';

@Component({
  selector: 'app-dropdown',
  templateUrl: './dropdown.component.html',
  styleUrls: ['./dropdown.component.scss']
})
/*
  // jscpd:ignore-start
*/
export class DropdownComponent implements OnInit {
  @ViewChild('menu') menu;
  @Input() public label: string;
  @Input() public value: string;
  @Input() public options: string[] | object[];
  @Input() public key: string;
  @Input() public disabled = false;
  @Input() public showMenu = false;

  @Output() public afterSelected: EventEmitter<any> = new EventEmitter();
  /*
    // jscpd:ignore-end
*/

  constructor() { }

  ngOnInit(): void {
    document.addEventListener('click', (e) => {
      if (this.menu && !this.menu.nativeElement.contains(e.target)) {
        this.showMenu = false;
      } else {
        // this.showMenu = false;
      }
    });
    if(this.label == undefined || this.label == null){
      if (this.value) {
        this.label = this.value;
      } else {
        this.label = 'COMMON.SELECT';
      }
    }
    
  }

  public onClick(label) {
    if (!this.disabled) {
      if (typeof this.options[0] === 'object'){
        this.value = label;
        if(this.key == 'deviceType'){
          this.label = label['deviceTypeName'] + ' - ' +label[this.key];  
        }else{
          this.label = label[this.key];
        }
      } else {
        this.value = label;
        this.label = label;
      }
      this.showMenu = false;
      this.afterSelected.emit(label);
    }
  }

  resetLabel(){
    this.label = 'COMMON.SELECT';
  }

  setValue(option) {
    if(option) {
      this.label = option;
      this.value = option;
    }
  } 

  convertDate(data){
      return new Date(data)
  }

  convertDateForLabel(data){
    if(this.label === 'COMMON.SELECT'){
      return 'COMMON.SELECT'
    }else{
      return new Date(data)
    }
  }
  
}
