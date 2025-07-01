import { Component, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges, ViewChild, ViewChildren } from '@angular/core';
import { IntercomService } from '../services/intercom.service';
import { TOASTER_TYPES } from '../kpit-component/models/all.enum';

@Component({
  selector: 'app-dropdown-poc',
  templateUrl: './dropdown.component.html',
  styleUrls: ['./dropdown.component.scss']
})
export class DropdownPocComponent implements OnInit, OnChanges {
  @ViewChild('menu') menu;
  @Input() public label: string;
  @Input() public value: string;
  @Input() public options: string[] | object[];
  @Input() public key: string;
  @Input() public disabled = false;
  @Input() public showMenu = false;
  @Input() public optionsLoaded = true;

  @Output() public afterSelected: EventEmitter<any> = new EventEmitter();

  constructor(
    private intercom: IntercomService
  ) { }
  ngOnChanges(changes: SimpleChanges): void {
    if(this.label == undefined || this.label == null){
      if (this.value) {
        this.label = this.value;
      } else {
        this.label = 'Select';
      }
    }
  }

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
        this.label = 'Select';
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
    this.label = 'Select';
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
    if(this.label === 'Select'){
      return 'Select'
    }else{
      return new Date(data)
    }
  }
  checkOptionsLoaded(){
    if(this.optionsLoaded !== true){
      this.intercom.showToaster('Data Loading', 'Please wait data is loading..', TOASTER_TYPES.INFO);
    }
  }
}
