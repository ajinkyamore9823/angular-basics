import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { UserDetailDTO, UserResourceService } from 'api-lib';
import { ErrorHandlingService } from 'common-lib';
import { TOASTER_TYPES } from '../../models/all.enum';
import { CustomerSelectionPopupComponent } from '../../popups/customer-selection-popup/customer-selection-popup.component';
import { RolesSelectionPopupComponent } from '../../popups/roles-selection-popup/roles-selection-popup.component';
import { IntercomService } from '../../services/intercom.service';

@Component({
  selector: 'lib-edit-user-screen',
  templateUrl: './edit-user-screen.component.html',
  styleUrls: ['./edit-user-screen.component.scss']
})
export class EditUserScreenComponent implements OnInit {
  showRoles = false;
  showCustomers = false;
  userModel: UserDetailDTO;
  updateUserForm: FormGroup;
  roles;
  selectedCustomers; selectedRoles;
  constructor(private intercom: IntercomService, private dialog: MatDialog, private router: Router, private userResourceService: UserResourceService, public errorHandlingService: ErrorHandlingService) { }

  ngOnInit(): void {

    this.updateUserForm = new FormGroup({
      firstName: new FormControl(null, [Validators.required, Validators.maxLength(50), Validators.minLength(3)]),
      lastName: new FormControl(null, [Validators.required, Validators.maxLength(50), Validators.minLength(3)]),
      email: new FormControl(null, [Validators.email, Validators.required, Validators.maxLength(50), Validators.minLength(3)]),
      phoneNumber: new FormControl(null, [Validators.required, Validators.maxLength(10), Validators.minLength(3)]),
      imageUrl: new FormControl('https://cdn-icons-png.flaticon.com/512/147/147144.png',
        [Validators.required, Validators.maxLength(10), Validators.minLength(3)]),
      userDetails: new FormControl(null, [Validators.required, Validators.maxLength(100), Validators.minLength(3)]),
      userRoles: new FormControl(''),
      selectedCustomers: new FormControl(null, [Validators.required]),
      tenantId: new FormControl(4)
    });
    this.intercom.getIntercomSubscriptionOnModelKey('selectedUser').subscribe(user => {
      this.userModel = user;
      this.updateUserForm.patchValue(user);
      if (!user) {
        this.router.navigateByUrl('/screens/user-mgmt/user-details/');
      }
    });
    this.userResourceService.rolesWithAuthorityGroupsUsingGET().subscribe(roles => {
      this.roles = roles;
    });
  }

  onRolesClicked() {
    const dialogRef = this.dialog.open(RolesSelectionPopupComponent, {
      data: {
        roles: this.roles
      }
    });
    dialogRef.afterClosed().subscribe(result => {
      console.log('The dialog was closed', result);
      this.updateUserForm.patchValue({ userRoles: result.name })
      this.selectedRoles = result;
    });
  }

  onCustomerClicked() {
    const dialogRef = this.dialog.open(CustomerSelectionPopupComponent, {});
    dialogRef.afterClosed().subscribe(result => {
      console.log('The dialog was closed', result);
      this.selectedCustomers = result
      this.updateUserForm.patchValue({ selectedCustomers: result.map(r => r.name).join(', ') })
    });
  }

  updateUser() {
    this.userResourceService.updateUserUsingPUT(this.userModel.id, {
      ...this.userModel,
      ...this.updateUserForm.value
    }).subscribe((d) => {
      console.log(d);
      this.intercom.publish('toaster', {
        title: 'New user created',
        description: 'New user has been created',
        type: TOASTER_TYPES.SUCCESS
      });
    }, e => {
      this.intercom.publish('toaster', {
        title: 'Failed to create new user.',
        description: 'There is an error while creating new user, please try again later.',
        type: TOASTER_TYPES.ERROR
      });
    });
  }
}
