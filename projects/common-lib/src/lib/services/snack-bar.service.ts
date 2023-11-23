import { Injectable } from '@angular/core';
import { MatSnackBar, MatSnackBarHorizontalPosition, MatSnackBarVerticalPosition } from '@angular/material/snack-bar';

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
  openSnackBar(msg, msgType: 'success' | 'warning' | 'error',
    hPosition?: MatSnackBarHorizontalPosition, vPosition?: MatSnackBarVerticalPosition) {
    let panelClassValue = '';
    if (msgType === 'success') {
      panelClassValue = 'snackbar-success';
    } else if (msgType === 'warning') {
      panelClassValue = 'snackbar-warn';
    } else {
      panelClassValue = 'snackbar-error';
    }
    // this.snackBar.open(msg, '', {
    //   duration: 3000,
    //   verticalPosition: vPosition ? vPosition : 'top',
    //   horizontalPosition: hPosition ? hPosition : 'right',
    //   panelClass: panelClassValue
    // });
  }
}
