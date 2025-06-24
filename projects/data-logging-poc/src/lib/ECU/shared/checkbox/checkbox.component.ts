import { Component, EventEmitter, Input, Output } from '@angular/core';
import { IHeaderAngularComp } from 'ag-grid-angular';

@Component({
  selector: 'app-checkbox',
  standalone: true,
  templateUrl: './checkbox.component.html',
  styleUrls: ['./checkbox.component.scss'],
})
export class CheckboxComponent implements IHeaderAngularComp {
  params: any;

  @Input() checked: boolean = false;
  @Input() disabled: boolean = false;

  @Output() checkboxChanged: EventEmitter<any> = new EventEmitter();

  agInit(params: any): void {
    this.params = params;

    if (params.checked !== undefined) {
      this.checked = params.checked;
      this.disabled = params.disabled;
    }
  }

  refresh(params: any): boolean {
    console.log(params);

    return true;
  }

  onCheckboxChanged(event: any): void {
    const checked = event.target.checked;

    // Emit to parent via callback passed in headerComponentParams
    if (this.params.onHeaderCheckboxToggle) {
      this.params.onHeaderCheckboxToggle(checked);
    }

    // Optional: emit via EventEmitter if used in a different context
    this.checkboxChanged.emit({
      checked,
    });
  }
}
