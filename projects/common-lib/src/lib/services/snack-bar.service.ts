import { Injectable } from '@angular/core';
import { MatSnackBar } from '@angular/material';

@Injectable({
  providedIn: 'root'
})
export class SnackBarService {

  constructor(public snackBar: MatSnackBar) { }

  /**
   * Opens snack bar (material toast message)
   * @param msg string containing message to be displayed
   * @param msgType string containing the type of message
   */
  openSnackBar(msg, msgType: 'success' | 'warning' | 'error') {
    let panelClassValue = '';
    if (msgType === 'success') {
      panelClassValue = 'snackbar-success';
    } else if (msgType === 'warning') {
      panelClassValue = 'snackbar-warn';
    } else {
      panelClassValue = 'snackbar-error';
    }
    this.snackBar.open(msg, '', {
      duration: 3000,
      verticalPosition: 'top',
      horizontalPosition: 'right',
      panelClass: panelClassValue
    });
  }
}
