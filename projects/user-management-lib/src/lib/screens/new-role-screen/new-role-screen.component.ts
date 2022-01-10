import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { AccountResourceService, AuthorityGroupDTO, CreateRoleDTO, RoleDTO, UserResourceService } from 'api-lib';
import { ErrorHandlingService, PopupComponent } from 'common-lib';
import { RolesSelectionPopupComponent } from '../../popups/roles-selection-popup/roles-selection-popup.component';
import { IntercomService } from '../../services/intercom.service';
import * as _ from 'lodash';

@Component({
  selector: 'lib-new-role-screen',
  templateUrl: './new-role-screen.component.html',
  styleUrls: ['./new-role-screen.component.scss']
})
export class NewRoleScreenComponent implements OnInit {

  public tabs = [];
  public tab = null;
  public newRoleForm: FormGroup;
  public newRoleError = false;

  // UserResourceService.getAllRolesUsingGET
  // public roles = [{
  //   name: 'dms-admin',
  //   displayName: 'DMS Admin',
  //   description: 'DMS Admin with all authorities'
  // }];

  roles: RoleDTO | any;

  public privilegesOptions: any = {};

  public rolesPrivilages: any = {};

  // AccountResourceService.getAuthorityGroupsUsingGET
  allRolesPrivilages: AuthorityGroupDTO | any;
  // public allRolesPrivilages = {
  //   authorityGroups: [
  //     {
  //       authorityGroupId: 1,
  //       name: 'role-management',
  //       description: 'Role management priviledges',
  //       authorities: [
  //         {
  //           authorityId: 5001,
  //           authorityName: 'roles:create-role',
  //           description: 'Create new role with priviledges mapping'
  //         },
  //         {
  //           authorityId: 5002,
  //           authorityName: 'roles:update-role',
  //           description: 'Change priviledges of existing role'
  //         },
  //         {
  //           authorityId: 5003,
  //           authorityName: 'roles:view-all-roles',
  //           description: 'View all roles and their previledges'
  //         }
  //       ]
  //     },
  //     {
  //       authorityGroupId: 2,
  //       name: 'user-management',
  //       description: 'User account management priviledges',
  //       authorities: [
  //         {
  //           authorityId: 5004,
  //           authorityName: 'users:create-user',
  //           description: 'Create new user with basic details'
  //         },
  //         {
  //           authorityId: 5005,
  //           authorityName: 'users:update-user',
  //           description: 'Change existing user details'
  //         },
  //         {
  //           authorityId: 5006,
  //           authorityName: 'users:view-all-users',
  //           description: 'View all users present in the system'
  //         },
  //         {
  //           authorityId: 5007,
  //           authorityName: 'users:view-user-profile',
  //           description: 'View user profile in the system'
  //         },
  //         {
  //           authorityId: 5008,
  //           authorityName: 'users:role-mapping',
  //           description: 'Change existing user role mapping'
  //         },
  //         {
  //           authorityId: 5009,
  //           authorityName: 'roles:view-my-roles',
  //           description: 'View my role and priviledges'
  //         },
  //         {
  //           authorityId: 5010,
  //           authorityName: 'users:user-activation',
  //           description: 'Activate/deactivate user in the system'
  //         }
  //       ]
  //     },
  //     {
  //       authorityGroupId: 3,
  //       name: 'customer-management',
  //       description: 'Customer management priviledges',
  //       authorities: [
  //         {
  //           authorityId: 5011,
  //           authorityName: 'customers:create-customer',
  //           description: 'Create new customer'
  //         },
  //         {
  //           authorityId: 5012,
  //           authorityName: 'customers:update-customer',
  //           description: 'Update existing customer'
  //         },
  //         {
  //           authorityId: 5013,
  //           authorityName: 'customers:view-all-customers',
  //           description: 'View all customers present in the system'
  //         },
  //         {
  //           authorityId: 5014,
  //           authorityName: 'customers:view-customers',
  //           description: 'View accessible customers'
  //         },
  //         {
  //           authorityId: 5015,
  //           authorityName: 'customers:manage-customer-access',
  //           description: 'Manage user access for customer to perform DMS activities'
  //         }
  //       ]
  //     },
  //     {
  //       authorityGroupId: 4,
  //       name: 'device-management',
  //       description: 'Device management priviledges',
  //       authorities: [
  //         {
  //           authorityId: 5016,
  //           authorityName: 'device-types:create-device-type',
  //           description: 'Create new device type'
  //         },
  //         {
  //           authorityId: 5017,
  //           authorityName: 'device-types:update-device-type',
  //           description: 'Update device type'
  //         },
  //         {
  //           authorityId: 5018,
  //           authorityName: 'device-types:view-all-device-types',
  //           description: 'View all device types'
  //         },
  //         {
  //           authorityId: 5019,
  //           authorityName: 'devices:create-device',
  //           description: 'Create new device of customer'
  //         },
  //         {
  //           authorityId: 5020,
  //           authorityName: 'devices:view-all-devices',
  //           description: 'View all devices present in system'
  //         },
  //         {
  //           authorityId: 5021,
  //           authorityName: 'devices:view-devices',
  //           description: 'View devices of accessible customer to manage'
  //         },
  //         {
  //           authorityId: 5022,
  //           authorityName: 'devices:deactivate-device',
  //           description: 'Deactivate device present in the system'
  //         },
  //         {
  //           authorityId: 5023,
  //           authorityName: 'devices:abandon-device',
  //           description: 'Abandon device present in the system'
  //         },
  //         {
  //           authorityId: 5024,
  //           authorityName: 'device-groups:create-device-group',
  //           description: 'Create new device group for set of devices of a customer'
  //         },
  //         {
  //           authorityId: 5025,
  //           authorityName: 'device-groups:update-device-group',
  //           description: 'Update device group to add / remove device of a customer'
  //         },
  //         {
  //           authorityId: 5026,
  //           authorityName: 'device-groups:view-all-device-groups',
  //           description: 'View all device groups present in the system'
  //         },
  //         {
  //           authorityId: 5027,
  //           authorityName: 'device-groups:view-device-groups',
  //           description: 'View device groups of accessible customer'
  //         },
  //         {
  //           authorityId: 5028,
  //           authorityName: 'device-groups:delete-device-group',
  //           description: 'Delete an existing device group in the system'
  //         },
  //         {
  //           authorityId: 5029,
  //           authorityName: 'writebacks:create-command-definition',
  //           description: 'Create writeback command definition of device type'
  //         },
  //         {
  //           authorityId: 5030,
  //           authorityName: 'writebacks:update-command-definition',
  //           description: 'Update writeback command definition of device type'
  //         },
  //         {
  //           authorityId: 5031,
  //           authorityName: 'writebacks:view-all-command-definitions',
  //           description: 'View all writeback command definitions of device type'
  //         },
  //         {
  //           authorityId: 5032,
  //           authorityName: 'writebacks:execute-command',
  //           description: 'Execute writeback command on accessible customer device(s) / device group(s) of device type'
  //         },
  //         {
  //           authorityId: 5033,
  //           authorityName: 'writebacks:view-all-command-status',
  //           description: 'View writeback command execution status of all device(s) of device type present in the system'
  //         },
  //         {
  //           authorityId: 5034,
  //           authorityName: 'writebacks:view-command-status',
  //           description: 'View writeback command execution status of accessible customer device(s) of device type'
  //         }
  //       ]
  //     },
  //     {
  //       authorityGroupId: 5,
  //       name: 'ota-package-management',
  //       description: 'OTA Package management priviledges for SW components and Config tables of device type',
  //       authorities: [
  //         {
  //           authorityId: 5035,
  //           authorityName: 'packages:create-content',
  //           description: 'Create a SW component / Config table of device type'
  //         },
  //         {
  //           authorityId: 5036,
  //           authorityName: 'packages:update-content',
  //           description: 'Update a SW component / Config table of device type'
  //         },
  //         {
  //           authorityId: 5037,
  //           authorityName: 'packages:view-all-contents',
  //           description: 'View all SW components / Config tables of device type'
  //         },
  //         {
  //           authorityId: 5038,
  //           authorityName: 'packages:view-contents',
  //           description: 'View SW components / Config tables applicable to device(s) of accessible customer'
  //         },
  //         {
  //           authorityId: 5039,
  //           authorityName: 'packages:upload-content',
  //           description: 'Upload a file for SW component / Config table of device type with specific version'
  //         },
  //         {
  //           authorityId: 5040,
  //           authorityName: 'packages:create-package',
  //           description: 'Create a package with version from SW components / Config tables of device type'
  //         },
  //         {
  //           authorityId: 5041,
  //           authorityName: 'packages:update-package',
  //           description: 'Update package version with changes in SW components / Config tables of device type'
  //         },
  //         {
  //           authorityId: 5042,
  //           authorityName: 'packages:view-all-packages',
  //           description: 'View all packages and their versions of SW components / Config tables of device type present in the system'
  //         },
  //         {
  //           authorityId: 5043,
  //           authorityName: 'packages:view-packages',
  //           description: 'View packages and their versions of SW components / Config tables applicable to device(s) of accessible customer'
  //         },
  //         {
  //           authorityId: 5044,
  //           authorityName: 'packages:create-manifest-template',
  //           description: 'Create manifest template version from set of SW component(s) / Config table(s) / package(s) of device type'
  //         },
  //         {
  //           authorityId: 5045,
  //           authorityName: 'packages:view-manifest-templates',
  //           description: 'View all manifest template version of device type'
  //         },
  //         {
  //           authorityId: 5046,
  //           authorityName: 'packages:baseline-manifest-template',
  //           description: 'Set baseline manifest template version of device type'
  //         }
  //       ]
  //     },
  //     {
  //       authorityGroupId: 6,
  //       name: 'ota-campaign-management',
  //       description: 'OTA Campaign management priviledges for customer device(s) / device group(s) of device type',
  //       authorities: [
  //         {
  //           authorityId: 5047,
  //           authorityName: 'campaigns:create-campaign',
  //           description: 'Create an OTA campaign for SW component(s) / Config table(s) for device(s) / device group(s) of device type'
  //         },
  //         {
  //           authorityId: 5048,
  //           authorityName: 'campaigns:update-campaign',
  //           description: 'Update an OTA campaign for SW component(s) / Config table(s) for device(s) / device group(s) of device type'
  //         },
  //         {
  //           authorityId: 5049,
  //           authorityName: 'campaigns:start-campaign',
  //           description: 'Start an OTA campaign for SW component(s) / Config table(s) for device(s) / device group(s) of device type'
  //         },
  //         {
  //           authorityId: 5050,
  //           authorityName: 'campaigns:cancel-campaign',
  //           description: 'Cancel an OTA campaign (if not executed / started) for SW component(s) / Config table(s) for device(s) / device group(s) of device type'
  //         },
  //         {
  //           authorityId: 5051,
  //           authorityName: 'campaigns:view-all-campaigns',
  //           description: 'View all OTA campaigns for SW component(s) / Config table(s) for device(s) / device group(s) of device type present in the system'
  //         },
  //         {
  //           authorityId: 5052,
  //           authorityName: 'campaigns:view-campaigns',
  //           description: 'View OTA campaigns for SW component(s) / Config table(s) for device(s) / device group(s) of device type of accessible customer'
  //         }
  //       ]
  //     }
  //   ]
  // };

  // UserResourceService.authorityGroupsByRoleUsingGET

  // public privilegesByDMSRole: any = {
  //   roleId: 5001,
  //   name: 'dms-admin',
  //   description: 'DMS Admin with all authorities',
  //   authorities: [{
  //       authorityGroupId: 1,
  //       name: 'role-management',
  //       description: 'Role management priviledges',
  //       totalAuthorityCount: 3,
  //       totalEnabledAuthorityCount: 3,
  //       authorities: [{
  //           authorityId: 5001,
  //           authorityName: 'roles:create-role',
  //           description: 'Create new role with priviledges mapping',
  //           enabled: true
  //         },
  //         {
  //           authorityId: 5002,
  //           authorityName: 'roles:update-role',
  //           description: 'Change priviledges of existing role',
  //           enabled: true
  //         },
  //         {
  //           authorityId: 5003,
  //           authorityName: 'roles:view-all-roles',
  //           description: 'View all roles and their previledges',
  //           enabled: true
  //         }
  //       ]
  //     },
  //     {
  //       authorityGroupId: 2,
  //       name: 'user-management',
  //       description: 'User account management priviledges',
  //       totalAuthorityCount: 7,
  //       totalEnabledAuthorityCount: 7,
  //       authorities: [{
  //           authorityId: 5004,
  //           authorityName: 'users:create-user',
  //           description: 'Create new user with basic details',
  //           enabled: true
  //         },
  //         {
  //           authorityId: 5005,
  //           authorityName: 'users:update-user',
  //           description: 'Change existing user details',
  //           enabled: true
  //         },
  //         {
  //           authorityId: 5006,
  //           authorityName: 'users:view-all-users',
  //           description: 'View all users present in the system',
  //           enabled: true
  //         },
  //         {
  //           authorityId: 5007,
  //           authorityName: 'users:view-user-profile',
  //           description: 'View user profile in the system',
  //           enabled: true
  //         },
  //         {
  //           authorityId: 5008,
  //           authorityName: 'users:role-mapping',
  //           description: 'Change existing user role mapping',
  //           enabled: true
  //         },
  //         {
  //           authorityId: 5009,
  //           authorityName: 'roles:view-my-roles',
  //           description: 'View my role and priviledges',
  //           enabled: true
  //         },
  //         {
  //           authorityId: 5010,
  //           authorityName: 'users:user-activation',
  //           description: 'Activate/deactivate user in the system',
  //           enabled: true
  //         }
  //       ]
  //     },
  //     {
  //       authorityGroupId: 3,
  //       name: 'customer-management',
  //       description: 'Customer management priviledges',
  //       totalAuthorityCount: 5,
  //       totalEnabledAuthorityCount: 5,
  //       authorities: [{
  //           authorityId: 5011,
  //           authorityName: 'customers:create-customer',
  //           description: 'Create new customer',
  //           enabled: true
  //         },
  //         {
  //           authorityId: 5012,
  //           authorityName: 'customers:update-customer',
  //           description: 'Update existing customer',
  //           enabled: true
  //         },
  //         {
  //           authorityId: 5013,
  //           authorityName: 'customers:view-all-customers',
  //           description: 'View all customers present in the system',
  //           enabled: true
  //         },
  //         {
  //           authorityId: 5014,
  //           authorityName: 'customers:view-customers',
  //           description: 'View accessible customers',
  //           enabled: true
  //         },
  //         {
  //           authorityId: 5015,
  //           authorityName: 'customers:manage-customer-access',
  //           description: 'Manage user access for customer to perform DMS activities',
  //           enabled: true
  //         }
  //       ]
  //     },
  //     {
  //       authorityGroupId: 4,
  //       name: 'device-management',
  //       description: 'Device management priviledges',
  //       totalAuthorityCount: 19,
  //       totalEnabledAuthorityCount: 19,
  //       authorities: [{
  //           authorityId: 5016,
  //           authorityName: 'device-types:create-device-type',
  //           description: 'Create new device type',
  //           enabled: true
  //         },
  //         {
  //           authorityId: 5017,
  //           authorityName: 'device-types:update-device-type',
  //           description: 'Update device type',
  //           enabled: true
  //         },
  //         {
  //           authorityId: 5018,
  //           authorityName: 'device-types:view-all-device-types',
  //           description: 'View all device types',
  //           enabled: true
  //         },
  //         {
  //           authorityId: 5019,
  //           authorityName: 'devices:create-device',
  //           description: 'Create new device of customer',
  //           enabled: true
  //         },
  //         {
  //           authorityId: 5020,
  //           authorityName: 'devices:view-all-devices',
  //           description: 'View all devices present in system',
  //           enabled: true
  //         },
  //         {
  //           authorityId: 5021,
  //           authorityName: 'devices:view-devices',
  //           description: 'View devices of accessible customer to manage',
  //           enabled: true
  //         },
  //         {
  //           authorityId: 5022,
  //           authorityName: 'devices:deactivate-device',
  //           description: 'Deactivate device present in the system',
  //           enabled: true
  //         },
  //         {
  //           authorityId: 5023,
  //           authorityName: 'devices:abandon-device',
  //           description: 'Abandon device present in the system',
  //           enabled: true
  //         },
  //         {
  //           authorityId: 5024,
  //           authorityName: 'device-groups:create-device-group',
  //           description: 'Create new device group for set of devices of a customer',
  //           enabled: true
  //         },
  //         {
  //           authorityId: 5025,
  //           authorityName: 'device-groups:update-device-group',
  //           description: 'Update device group to add / remove device of a customer',
  //           enabled: true
  //         },
  //         {
  //           authorityId: 5026,
  //           authorityName: 'device-groups:view-all-device-groups',
  //           description: 'View all device groups present in the system',
  //           enabled: true
  //         },
  //         {
  //           authorityId: 5027,
  //           authorityName: 'device-groups:view-device-groups',
  //           description: 'View device groups of accessible customer',
  //           enabled: true
  //         },
  //         {
  //           authorityId: 5028,
  //           authorityName: 'device-groups:delete-device-group',
  //           description: 'Delete an existing device group in the system',
  //           enabled: true
  //         },
  //         {
  //           authorityId: 5029,
  //           authorityName: 'writebacks:create-command-definition',
  //           description: 'Create writeback command definition of device type',
  //           enabled: true
  //         },
  //         {
  //           authorityId: 5030,
  //           authorityName: 'writebacks:update-command-definition',
  //           description: 'Update writeback command definition of device type',
  //           enabled: true
  //         },
  //         {
  //           authorityId: 5031,
  //           authorityName: 'writebacks:view-all-command-definitions',
  //           description: 'View all writeback command definitions of device type',
  //           enabled: true
  //         },
  //         {
  //           authorityId: 5032,
  //           authorityName: 'writebacks:execute-command',
  //           description: 'Execute writeback command on accessible customer device(s) / device group(s) of device type',
  //           enabled: true
  //         },
  //         {
  //           authorityId: 5033,
  //           authorityName: 'writebacks:view-all-command-status',
  //           description: 'View writeback command execution status of all device(s) of device type present in the system',
  //           enabled: true
  //         },
  //         {
  //           authorityId: 5034,
  //           authorityName: 'writebacks:view-command-status',
  //           description: 'View writeback command execution status of accessible customer device(s) of device type',
  //           enabled: true
  //         }
  //       ]
  //     },
  //     {
  //       authorityGroupId: 5,
  //       name: 'ota-package-management',
  //       description: 'OTA Package management priviledges for SW components and Config tables of device type',
  //       totalAuthorityCount: 12,
  //       totalEnabledAuthorityCount: 12,
  //       authorities: [{
  //           authorityId: 5035,
  //           authorityName: 'packages:create-content',
  //           description: 'Create a SW component / Config table of device type',
  //           enabled: true
  //         },
  //         {
  //           authorityId: 5036,
  //           authorityName: 'packages:update-content',
  //           description: 'Update a SW component / Config table of device type',
  //           enabled: true
  //         },
  //         {
  //           authorityId: 5037,
  //           authorityName: 'packages:view-all-contents',
  //           description: 'View all SW components / Config tables of device type',
  //           enabled: true
  //         },
  //         {
  //           authorityId: 5038,
  //           authorityName: 'packages:view-contents',
  //           description: 'View SW components / Config tables applicable to device(s) of accessible customer',
  //           enabled: true
  //         },
  //         {
  //           authorityId: 5039,
  //           authorityName: 'packages:upload-content',
  //           description: 'Upload a file for SW component / Config table of device type with specific version',
  //           enabled: true
  //         },
  //         {
  //           authorityId: 5040,
  //           authorityName: 'packages:create-package',
  //           description: 'Create a package with version from SW components / Config tables of device type',
  //           enabled: true
  //         },
  //         {
  //           authorityId: 5041,
  //           authorityName: 'packages:update-package',
  //           description: 'Update package version with changes in SW components / Config tables of device type',
  //           enabled: true
  //         },
  //         {
  //           authorityId: 5042,
  //           authorityName: 'packages:view-all-packages',
  //           description: 'View all packages and their versions of SW components / Config tables of device type present in the system',
  //           enabled: true
  //         },
  //         {
  //           authorityId: 5043,
  //           authorityName: 'packages:view-packages',
  //           description: 'View packages and their versions of SW components / Config tables applicable to device(s) of accessible customer',
  //           enabled: true
  //         },
  //         {
  //           authorityId: 5044,
  //           authorityName: 'packages:create-manifest-template',
  //           description: 'Create manifest template version from set of SW component(s) / Config table(s) / package(s) of device type',
  //           enabled: true
  //         },
  //         {
  //           authorityId: 5045,
  //           authorityName: 'packages:view-manifest-templates',
  //           description: 'View all manifest template version of device type',
  //           enabled: true
  //         },
  //         {
  //           authorityId: 5046,
  //           authorityName: 'packages:baseline-manifest-template',
  //           description: 'Set baseline manifest template version of device type',
  //           enabled: true
  //         }
  //       ]
  //     },
  //     {
  //       authorityGroupId: 6,
  //       name: 'ota-campaign-management',
  //       description: 'OTA Campaign management priviledges for customer device(s) / device group(s) of device type',
  //       totalAuthorityCount: 6,
  //       totalEnabledAuthorityCount: 6,
  //       authorities: [{
  //           authorityId: 5047,
  //           authorityName: 'campaigns:create-campaign',
  //           description: 'Create an OTA campaign for SW component(s) / Config table(s) for device(s) / device group(s) of device type',
  //           enabled: true
  //         },
  //         {
  //           authorityId: 5048,
  //           authorityName: 'campaigns:update-campaign',
  //           description: 'Update an OTA campaign for SW component(s) / Config table(s) for device(s) / device group(s) of device type',
  //           enabled: true
  //         },
  //         {
  //           authorityId: 5049,
  //           authorityName: 'campaigns:start-campaign',
  //           description: 'Start an OTA campaign for SW component(s) / Config table(s) for device(s) / device group(s) of device type',
  //           enabled: true
  //         },
  //         {
  //           authorityId: 5050,
  //           authorityName: 'campaigns:cancel-campaign',
  //           description: 'Cancel an OTA campaign (if not executed / started) for SW component(s) / Config table(s) for device(s) / device group(s) of device type',
  //           enabled: true
  //         },
  //         {
  //           authorityId: 5051,
  //           authorityName: 'campaigns:view-all-campaigns',
  //           description: 'View all OTA campaigns for SW component(s) / Config table(s) for device(s) / device group(s) of device type present in the system',
  //           enabled: true
  //         },
  //         {
  //           authorityId: 5052,
  //           authorityName: 'campaigns:view-campaigns',
  //           description: 'View OTA campaigns for SW component(s) / Config table(s) for device(s) / device group(s) of device type of accessible customer',
  //           enabled: true
  //         }
  //       ]
  //     }
  //   ]
  // };

  constructor(
    private intercom: IntercomService,
    private dialog: MatDialog,
    public errorHandlingService: ErrorHandlingService,
    private userService: UserResourceService,
    private accountService: AccountResourceService,
    private router: Router) {}

  selectedTab(e) {
    this.tab = e;
  }

  createRole() {
    console.log('object');
    let acceptedAuthorities = [];
    Object.values(this.privilegesOptions).forEach((privilegeGroup: any) => {
      const l = [];
      privilegeGroup.filter((privilege: any) => privilege.enabled).forEach(privilege => {
        l.push(privilege.authorityName);
      });

      acceptedAuthorities = acceptedAuthorities.concat(l);
    });

    // Api Request Object (~ do not know what to pass inside desceiption)
    let newRole: CreateRoleDTO | any;
    newRole = {
      authorities: acceptedAuthorities,
      description: this.newRoleForm.value.roleInput,
      name: this.newRoleForm.value.roleInput
    };
    if (this.newRoleForm.value.roleInput !== null && this.newRoleForm.errors == null) {
      // Call you API here only
      console.log('New role being saved', newRole);
      this.accountService.createNewRoleUsingPOST(newRole).subscribe(
        (resp) => {
          console.log('New Role Created successfully', resp);
          this.router.navigateByUrl('/screens/user-mgmt/role-privileges');
          return resp;
        },
        (err) => {
          console.log('Error: ', err);
          this.newRoleError = true;
        }
      );
    }
  }

  ngOnInit(): void {

    this.userService.getAllRolesUsingGET().subscribe((userRoles) => {
      console.log('User roles fetched..', userRoles);
      this.roles = userRoles;
    });




    // assigning default all master role privileages
    this.intercom.setSelectedModule('roles');
    this.accountService.getAuthorityGroupsUsingGET().subscribe((masterRoles) => {
      console.log('master roles fetched..', masterRoles);
      this.allRolesPrivilages = masterRoles;
      this.rolesPrivilages = this.allRolesPrivilages;
      this.newRoleForm = new FormGroup({
        roleInput: new FormControl(null, [Validators.required, Validators.maxLength(50), Validators.minLength(3)]),
        selectedRoleInput: new FormControl(null)
      });
      console.log(this.newRoleForm);
      this.intercom.publish('breadcrumb', 'Roles Management > New Role');
      this.processOnData(this.allRolesPrivilages.authorityGroups);
    });

  }

  processOnData(authoritiesList: any) {
    this.tabs = [];
    authoritiesList.forEach(roleGroup => {
      this.tabs.push(roleGroup.name);
      this.privilegesOptions[roleGroup.name] = roleGroup.authorities;
    });
  }

  onRolesClicked() {
    const dialogRef = this.dialog.open(RolesSelectionPopupComponent, {
      data: {
        roles: this.roles
      }
    });
    dialogRef.afterClosed().subscribe(selected => {
      console.log('The dialog was closed', selected);
      if (selected) {
        this.newRoleForm.get('selectedRoleInput').setValue(selected.name);
        // call an api here according to role selected (selected.name e.g : dms-admin)
        this.userService.authorityGroupsByRoleUsingGET(selected.name).subscribe((userAuthorityGroups) => {
          console.log('Values fetched..', userAuthorityGroups);
          // this.rolesPrivilages = userAuthorityGroups;
          const l = {};
          userAuthorityGroups.authorities.forEach(roleGroup => {
            if (roleGroup.authorities) { l[roleGroup.name] = roleGroup.authorities; }
          });
          this.privilegesOptions = _.merge(this.privilegesOptions, l)
          // this.processOnData(this.rolesPrivilages.authorities);
        });
        // this.rolesPrivilages = this.privilegesByDMSRole;
        // call an api here according to role selected
      }
    });
  }

}
