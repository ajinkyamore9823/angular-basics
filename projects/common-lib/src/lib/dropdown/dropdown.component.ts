import { Component, EventEmitter, Input, OnInit, Output, ViewChild, ViewChildren } from '@angular/core';

@Component({
  selector: 'app-dropdown',
  templateUrl: './dropdown.component.html',
  styleUrls: ['./dropdown.component.scss']
})
export class DropdownComponent implements OnInit {
  @ViewChild('menuWrapper') menuWrapper;
  @Input() public label: string;
  @Input() public value: string;
  @Input() public options: string[] | object[];
  @Input() public key: string;
  @Input() public disabled = false;

  @Output() public afterSelected: EventEmitter<any> = new EventEmitter();

  constructor() { }

  ngOnInit(): void {
    if (this.value) {
      this.label = this.value;
    } else {
      this.label = 'Select';
    }
    console.log(
      "Menu",
      this.menuWrapper.nativeElement,
      this.menuWrapper.nativeElement.width
    );
  }

  public onClick(label) {
    if (!this.disabled) {
      if (typeof this.options[0] === 'object'){
        this.value = label;
        this.label = label[this.key];
      } else {
        this.value = label;
        this.label = label;
      }
      this.afterSelected.emit(label);
    }
  }

}
