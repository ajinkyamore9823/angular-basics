import { Component, Inject, OnInit } from '@angular/core';
import { MatDialog, MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { CommandExecutionResourceService, CommandResourceService } from 'api-lib';
import { IntercomService, PopupComponent, TOASTER_TYPES } from 'common-lib';

@Component({
  selector: 'lib-select-command-popup',
  templateUrl: './select-command-popup.component.html',
  styleUrls: ['./select-command-popup.component.scss']
})
export class SelectCommandPopupComponent implements OnInit {

  commandOptions: object[] = [];
  command: any = false;
  wbCommands;
  commandParams: any;
  commandDetails: any;

  constructor(
    private commandResourceService: CommandResourceService,
    private commandExecutionService: CommandExecutionResourceService,
    private intercom: IntercomService,
    public dialogRef: MatDialogRef<SelectCommandPopupComponent>,
    private dialog: MatDialog,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) { }

  ngOnInit(): void {
    let selectedDevice = this.intercom.getPersist('selectedDevice');
    this.commandResourceService.getByDeviceTypeIDUsingGET(selectedDevice.deviceTypeId).subscribe(wbCommands => {
      this.commandOptions = wbCommands;
      console.log('WV: ', wbCommands);
    });
  }

  onCancleClicked() {
    this.dialogRef.close(null);
  }

  onCreateClicked() {
    let selectedCustomer = this.intercom.getPersist('selectedCustomer');
    let selectedDevice = this.intercom.getPersist('selectedDevice');
    console.log('selected customer is ', selectedCustomer);
    console.log('selected Device is ', selectedDevice);
    let param = {
      "commandParam": this.commandParams, 
      "customerId": selectedCustomer.customerId,
      "deviceTypeId": this.command.deviceTypeId
    }
    let deviceId = 0;
    // device ID and command ID to be passed
    console.log('Executing commands with payload', param, this.commandParams);
    const dialogRef1 = this.dialog.open(PopupComponent, {
      data: {
        title: "Command Execution",
        description: 'Sending command to device...',
        progressTitle: '',
        showLoading: true,
      }
    });
    dialogRef1.disableClose = true;
    this.commandExecutionService.executeCommandUsingPOST(this.commandDetails.id, param, selectedDevice.deviceId).subscribe(resp => {
      console.log('Command Executed successfully', resp);
      dialogRef1.close()
      this.intercom.showToaster('Command sent successfully', `The device has accepted the command for ${selectedDevice.serialNo} `, TOASTER_TYPES.SUCCESS);
    },
    error =>{
      dialogRef1.close()
      this.intercom.showToaster('Failed to send command', `The device has failed to send the command for ${selectedDevice.serialNo} `, TOASTER_TYPES.ERROR);
    });
    this.dialogRef.close(this.command);
  }

  afterSelectingDeviceType(value) {
    this.command = value;
    console.log('Command selected is', this.command);
    this.commandResourceService.getCommandByIDUsingGET(this.command.id).subscribe( resp => {
      console.log('Selected Command details', resp);
      this.commandDetails = resp[0];
      this.commandParams = resp[0].commandParam;
      console.log('Command Params ', this.commandParams);
    });
  }

}
