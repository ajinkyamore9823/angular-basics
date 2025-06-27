import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ICellRendererParams } from 'ag-grid-community';
import { AgRendererComponent } from 'ag-grid-angular';

@Component({
  selector: 'app-radio-button',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './radio-button.component.html',
  styleUrls: ['./radio-button.component.scss'],
})
export class RadioButtonComponent implements AgRendererComponent {
  params: any;
  row: any;
  /**
   *
   * agInit
   *  */
  agInit(params: ICellRendererParams): void {
    this.params = params;
    this.row = this.params?.data;
  }
  /**
   *
   * refresh
   *  */
  refresh(): boolean {
    return false;
  }
  /**
   *
   * onClick
   *  */
  onClick(event: Event, row: any): void {
    if (!row?.selected) {
      row.selected = (event.target as HTMLInputElement)?.checked;
    }
  }
}
