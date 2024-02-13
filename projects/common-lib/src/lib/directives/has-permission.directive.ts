import { Directive, inject, Input, OnInit, TemplateRef, ViewContainerRef } from '@angular/core';
import { UserPermissionService } from '../services/user-permission.service';

@Directive({
  selector: '[hasPermission]'
})
export class HasPermissionDirective {
  constructor(private userPermissionService:UserPermissionService,private template:TemplateRef<HTMLElement>, private viewContainer:ViewContainerRef) { }

  @Input('hasPermission')
  set hasPermission(roleOrPermission: string) {
    // check using the service file if the condition is true or false
    if(this.userPermissionService.checkAuthority(roleOrPermission)){
      this.viewContainer.createEmbeddedView(this.template);
    }
    else{
       this.viewContainer.clear();
    }
  }

}
