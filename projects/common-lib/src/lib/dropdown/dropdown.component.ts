import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';

@Component({
  selector: 'app-dropdown',
  templateUrl: './dropdown.component.html',
  styleUrls: ['./dropdown.component.scss']
})
export class DropdownComponent implements OnInit {
  label: string;

  @Input() public value: string;
  @Input() public options: string[];
  @Input() public disabled = false;

  @Output() public afterSelected: EventEmitter<any> = new EventEmitter();

  constructor() { }

  ngOnInit(): void {
    if (this.value) {
      this.label = this.value;
    } else {
      this.label = 'Select';
    }
  }

  public onClick(label) {
    if (!this.disabled) {
      this.value = label;
      this.label = label;
      this.afterSelected.emit(label);
    }
  }

}
