import { Directive, inject, Input, OnInit, TemplateRef, ViewContainerRef } from '@angular/core';
import { UserPermissionService } from '../services/user-permission.service';

@Directive({
  selector: '[hasPermission]'
})
export class HasPermissionDirective {
  constructor(private userPermissionService:UserPermissionService,private template:TemplateRef<HTMLElement>, private viewContainer:ViewContainerRef) { }

  @Input('hasPermission')
  set hasPermission(roleOrPermission: string) {
    // to check the permission is present for the logged in user or not and show the element
    // in the DOM accordingly
    if(this.userPermissionService.checkAuthority(roleOrPermission)){
      // to add the element in the DOM
      this.viewContainer.createEmbeddedView(this.template);
    }
    else{
      // to remove the element from the DOM
       this.viewContainer.clear();
    }
  }

}
