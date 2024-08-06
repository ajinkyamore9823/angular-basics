import { Component, Inject, OnInit } from '@angular/core';
import { MatDialog, MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { TranslateService } from '@ngx-translate/core';
import { CommandExecutionResourceService, CommandResourceService } from 'api-lib';
import { IntercomService, PopupComponent, TOASTER_TYPES } from 'common-lib';

@Component({
  selector: 'lib-select-command-popup',
  templateUrl: './select-command-popup.component.html',
  styleUrls: ['./select-command-popup.component.scss']
})
export class SelectCommandPopupComponent implements OnInit {

  commandOptions: object[] = [];
  command: any ;
  wbCommands;
  commandParams: any;
  commandDetails: any;

  COMMAND_SENT_SUCCESS = 'DEVICE_MANAEMENT.DEVICE_MONITORING.STATUS.COMMAND_SENT_SUCCESS';
  DEVICE_ACCEPTED_COMMAND = 'DEVICE_MANAEMENT.DEVICE_MONITORING.STATUS.DEVICE_ACCEPTED_COMMAND';
  COMMAND_FAILED = 'DEVICE_MANAEMENT.DEVICE_MONITORING.STATUS.COMMAND_FAILED';
  DEVICE_FAILED_COMMAND = 'DEVICE_MANAEMENT.DEVICE_MONITORING.STATUS.DEVICE_FAILED_COMMAND';

  constructor(
    private commandResourceService: CommandResourceService,
    private commandExecutionService: CommandExecutionResourceService,
    private intercom: IntercomService,
    public dialogRef: MatDialogRef<SelectCommandPopupComponent>,
    private dialog: MatDialog,
    private translateService : TranslateService,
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
    let updated_command_sent_success;
    let updated_device_accepted_command;
    let updated_command_failed;
    let updated_device_failed_command;
    updated_command_sent_success = this.translateService.instant(this.COMMAND_SENT_SUCCESS);
    updated_device_accepted_command = this.translateService.instant(this.DEVICE_ACCEPTED_COMMAND);
    updated_command_failed = this.translateService.instant(this.COMMAND_FAILED);
    updated_device_failed_command = this.translateService.instant(this.DEVICE_FAILED_COMMAND);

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
        title: "DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.COMMAND_EXECUTION",
        description: 'DEVICE_MANAEMENT.DEVICE_MONITORING.DASHBOARD.SENDING_COMMAND_DESCRIPTION',
        progressTitle: '',
        showLoading: true,
        type:TOASTER_TYPES.LOADING
      }
    });
    dialogRef1.disableClose = true;
    this.commandExecutionService.executeCommandUsingPOST(this.commandDetails.id, param, selectedDevice.deviceId).subscribe(resp => {
      console.log('Command Executed successfully', resp);
      dialogRef1.close()
      this.intercom.showToaster(updated_command_sent_success, `${updated_device_accepted_command} ${selectedDevice.serialNo} `, TOASTER_TYPES.SUCCESS);
    },
    error =>{
      dialogRef1.close()
      this.intercom.showToaster(updated_command_failed, `${updated_device_failed_command} ${selectedDevice.serialNo} `, TOASTER_TYPES.ERROR);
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
