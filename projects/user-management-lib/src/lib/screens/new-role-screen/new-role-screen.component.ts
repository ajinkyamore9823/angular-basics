import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { ErrorHandlingService } from 'common-lib';
// import { AuthenticationService } from 'projects/authentication-lib/src/public-api';
// import { ErrorHandlingService } from 'projects/common-lib/src/public-api';
import { RolesSelectionPopupComponent } from '../../popups/roles-selection-popup/roles-selection-popup.component';
import { IntercomService } from '../../services/intercom.service';

@Component({
  selector: 'lib-new-role-screen',
  templateUrl: './new-role-screen.component.html',
  styleUrls: ['./new-role-screen.component.scss']
})
export class NewRoleScreenComponent implements OnInit {

  public tabs = [
    'Software Management', 'Configuration Management', 'Device Management', 'User Management', 'Campaign Management',
    'Package Management', 'Device Monitoring'
  ];

  public tab = null;
  public newRoleForm: FormGroup;

  public roles = [{
    name: 'dms-admin',
    displayName: 'DMS Admin',
    description: 'DMS Admin with all authorities'
  }];

  public privilegesOptions: any = {
    'Software Management': [{
      selected: true,
      label: 'Create User',
      description: 'would be able to create user'
    }]
  };

  public rolesPrivilages = {
    authorityGroups: [
      {
        authorityGroupId: 1,
        name: 'role-management',
        description: 'Role management priviledges',
        authorities: [
          {
            authorityId: 5001,
            authorityName: 'roles:create-role',
            description: 'Create new role with priviledges mapping'
          },
          {
            authorityId: 5002,
            authorityName: 'roles:update-role',
            description: 'Change priviledges of existing role'
          },
          {
            authorityId: 5003,
            authorityName: 'roles:view-all-roles',
            description: 'View all roles and their previledges'
          }
        ]
      },
      {
        authorityGroupId: 2,
        name: 'user-management',
        description: 'User account management priviledges',
        authorities: [
          {
            authorityId: 5004,
            authorityName: 'users:create-user',
            description: 'Create new user with basic details'
          },
          {
            authorityId: 5005,
            authorityName: 'users:update-user',
            description: 'Change existing user details'
          },
          {
            authorityId: 5006,
            authorityName: 'users:view-all-users',
            description: 'View all users present in the system'
          },
          {
            authorityId: 5007,
            authorityName: 'users:view-user-profile',
            description: 'View user profile in the system'
          },
          {
            authorityId: 5008,
            authorityName: 'users:role-mapping',
            description: 'Change existing user role mapping'
          },
          {
            authorityId: 5009,
            authorityName: 'roles:view-my-roles',
            description: 'View my role and priviledges'
          },
          {
            authorityId: 5010,
            authorityName: 'users:user-activation',
            description: 'Activate/deactivate user in the system'
          }
        ]
      },
      {
        authorityGroupId: 3,
        name: 'customer-management',
        description: 'Customer management priviledges',
        authorities: [
          {
            authorityId: 5011,
            authorityName: 'customers:create-customer',
            description: 'Create new customer'
          },
          {
            authorityId: 5012,
            authorityName: 'customers:update-customer',
            description: 'Update existing customer'
          },
          {
            authorityId: 5013,
            authorityName: 'customers:view-all-customers',
            description: 'View all customers present in the system'
          },
          {
            authorityId: 5014,
            authorityName: 'customers:view-customers',
            description: 'View accessible customers'
          },
          {
            authorityId: 5015,
            authorityName: 'customers:manage-customer-access',
            description: 'Manage user access for customer to perform DMS activities'
          }
        ]
      },
      {
        authorityGroupId: 4,
        name: 'device-management',
        description: 'Device management priviledges',
        authorities: [
          {
            authorityId: 5016,
            authorityName: 'device-types:create-device-type',
            description: 'Create new device type'
          },
          {
            authorityId: 5017,
            authorityName: 'device-types:update-device-type',
            description: 'Update device type'
          },
          {
            authorityId: 5018,
            authorityName: 'device-types:view-all-device-types',
            description: 'View all device types'
          },
          {
            authorityId: 5019,
            authorityName: 'devices:create-device',
            description: 'Create new device of customer'
          },
          {
            authorityId: 5020,
            authorityName: 'devices:view-all-devices',
            description: 'View all devices present in system'
          },
          {
            authorityId: 5021,
            authorityName: 'devices:view-devices',
            description: 'View devices of accessible customer to manage'
          },
          {
            authorityId: 5022,
            authorityName: 'devices:deactivate-device',
            description: 'Deactivate device present in the system'
          },
          {
            authorityId: 5023,
            authorityName: 'devices:abandon-device',
            description: 'Abandon device present in the system'
          },
          {
            authorityId: 5024,
            authorityName: 'device-groups:create-device-group',
            description: 'Create new device group for set of devices of a customer'
          },
          {
            authorityId: 5025,
            authorityName: 'device-groups:update-device-group',
            description: 'Update device group to add / remove device of a customer'
          },
          {
            authorityId: 5026,
            authorityName: 'device-groups:view-all-device-groups',
            description: 'View all device groups present in the system'
          },
          {
            authorityId: 5027,
            authorityName: 'device-groups:view-device-groups',
            description: 'View device groups of accessible customer'
          },
          {
            authorityId: 5028,
            authorityName: 'device-groups:delete-device-group',
            description: 'Delete an existing device group in the system'
          },
          {
            authorityId: 5029,
            authorityName: 'writebacks:create-command-definition',
            description: 'Create writeback command definition of device type'
          },
          {
            authorityId: 5030,
            authorityName: 'writebacks:update-command-definition',
            description: 'Update writeback command definition of device type'
          },
          {
            authorityId: 5031,
            authorityName: 'writebacks:view-all-command-definitions',
            description: 'View all writeback command definitions of device type'
          },
          {
            authorityId: 5032,
            authorityName: 'writebacks:execute-command',
            description: 'Execute writeback command on accessible customer device(s) / device group(s) of device type'
          },
          {
            authorityId: 5033,
            authorityName: 'writebacks:view-all-command-status',
            description: 'View writeback command execution status of all device(s) of device type present in the system'
          },
          {
            authorityId: 5034,
            authorityName: 'writebacks:view-command-status',
            description: 'View writeback command execution status of accessible customer device(s) of device type'
          }
        ]
      },
      {
        authorityGroupId: 5,
        name: 'ota-package-management',
        description: 'OTA Package management priviledges for SW components and Config tables of device type',
        authorities: [
          {
            authorityId: 5035,
            authorityName: 'packages:create-content',
            description: 'Create a SW component / Config table of device type'
          },
          {
            authorityId: 5036,
            authorityName: 'packages:update-content',
            description: 'Update a SW component / Config table of device type'
          },
          {
            authorityId: 5037,
            authorityName: 'packages:view-all-contents',
            description: 'View all SW components / Config tables of device type'
          },
          {
            authorityId: 5038,
            authorityName: 'packages:view-contents',
            description: 'View SW components / Config tables applicable to device(s) of accessible customer'
          },
          {
            authorityId: 5039,
            authorityName: 'packages:upload-content',
            description: 'Upload a file for SW component / Config table of device type with specific version'
          },
          {
            authorityId: 5040,
            authorityName: 'packages:create-package',
            description: 'Create a package with version from SW components / Config tables of device type'
          },
          {
            authorityId: 5041,
            authorityName: 'packages:update-package',
            description: 'Update package version with changes in SW components / Config tables of device type'
          },
          {
            authorityId: 5042,
            authorityName: 'packages:view-all-packages',
            description: 'View all packages and their versions of SW components / Config tables of device type present in the system'
          },
          {
            authorityId: 5043,
            authorityName: 'packages:view-packages',
            description: 'View packages and their versions of SW components / Config tables applicable to device(s) of accessible customer'
          },
          {
            authorityId: 5044,
            authorityName: 'packages:create-manifest-template',
            description: 'Create manifest template version from set of SW component(s) / Config table(s) / package(s) of device type'
          },
          {
            authorityId: 5045,
            authorityName: 'packages:view-manifest-templates',
            description: 'View all manifest template version of device type'
          },
          {
            authorityId: 5046,
            authorityName: 'packages:baseline-manifest-template',
            description: 'Set baseline manifest template version of device type'
          }
        ]
      },
      {
        authorityGroupId: 6,
        name: 'ota-campaign-management',
        description: 'OTA Campaign management priviledges for customer device(s) / device group(s) of device type',
        authorities: [
          {
            authorityId: 5047,
            authorityName: 'campaigns:create-campaign',
            description: 'Create an OTA campaign for SW component(s) / Config table(s) for device(s) / device group(s) of device type'
          },
          {
            authorityId: 5048,
            authorityName: 'campaigns:update-campaign',
            description: 'Update an OTA campaign for SW component(s) / Config table(s) for device(s) / device group(s) of device type'
          },
          {
            authorityId: 5049,
            authorityName: 'campaigns:start-campaign',
            description: 'Start an OTA campaign for SW component(s) / Config table(s) for device(s) / device group(s) of device type'
          },
          {
            authorityId: 5050,
            authorityName: 'campaigns:cancel-campaign',
            description: 'Cancel an OTA campaign (if not executed / started) for SW component(s) / Config table(s) for device(s) / device group(s) of device type'
          },
          {
            authorityId: 5051,
            authorityName: 'campaigns:view-all-campaigns',
            description: 'View all OTA campaigns for SW component(s) / Config table(s) for device(s) / device group(s) of device type present in the system'
          },
          {
            authorityId: 5052,
            authorityName: 'campaigns:view-campaigns',
            description: 'View OTA campaigns for SW component(s) / Config table(s) for device(s) / device group(s) of device type of accessible customer'
          }
        ]
      }
    ]
  };

  constructor(private intercom: IntercomService, private dialog: MatDialog, public errorHandlingService: ErrorHandlingService) {}

  selectedTab(e) {
    this.tab = e;
  }

  createUser() {

  }

  ngOnInit(): void {
    this.newRoleForm = new FormGroup({
      roleInput: new FormControl(null, [Validators.required, Validators.maxLength(50), Validators.minLength(3)]),
      selectedRoleInput: new FormControl(null)
    });

    // rolesPrivilages - this is to fetch all master roles
    // this.newRoleForm.value - this contains all required details to create new role
    // this.newRoleForm.value

    this.intercom.publish('breadcrumb', 'New User');
    this.tabs = [];
    this.rolesPrivilages.authorityGroups.forEach(roleGroup => {
      const label = `${roleGroup.name.split('-').join(' ')}`;
      this.tabs.push(label);
      const d = [];
      roleGroup.authorities.map(a => {
        const z: any = a;
        z.authorityName = a.authorityName.split(':')[1].split('-').join(' ');
        d.push(z);
      });
      this.privilegesOptions[label] = d;
    });
    console.log('', this.rolesPrivilages);
  }

  onRolesClicked() {
    const dialogRef = this.dialog.open(RolesSelectionPopupComponent, {
      data: {
        roles: this.roles
      }
    });
    dialogRef.afterClosed().subscribe(selected => {
      console.log('The dialog was closed', selected);
      this.newRoleForm.get('selectedRoleInput').setValue(selected.displayName)
    });
  }

}
