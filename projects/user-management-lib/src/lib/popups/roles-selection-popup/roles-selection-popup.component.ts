import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { UserResourceService } from 'api-lib';

@Component({
  selector: 'lib-roles-selection-popup',
  templateUrl: './roles-selection-popup.component.html',
  styleUrls: ['./roles-selection-popup.component.scss']
})
export class RolesSelectionPopupComponent implements OnInit {
  roles
  @Input() show: boolean;
  @Output() onSelection: EventEmitter<any> = new EventEmitter()
  selectedRoles = []
  radioOptions: any;
  constructor(private userResourceService: UserResourceService) { }

  ngOnInit(): void {
    this.selectedRoles = []
    this.userResourceService.rolesWithAuthorityGroupsUsingGET().subscribe(roles => {
      this.roles = roles;
    })
  }

  onCancleClicked() {
    this.show = false
  }
  onDone() {
    this.onSelection.next(this.selectedRoles)
  }
}
