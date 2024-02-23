import { Injectable, OnInit } from '@angular/core';
import {IntercomService} from './intercom.service'

@Injectable({
  providedIn: 'root'
})
export class UserPermissionService implements OnInit{

  constructor(
    private intercomService: IntercomService
  ) {
   
   }

  ngOnInit(): void {
    
  }

  checkAuthority(permission:string){
    return this.intercomService.getPersist("userData").authorities.includes(permission);
  }

  checkMenuGroup(libRoute:string){
   let found = false;
    this.intercomService.getPersist("userData").menuGroups.forEach(menuGroup =>{
      if(libRoute.trim() == menuGroup.menuItems[0].pathUrl.split("/")[2].trim()){
        found=true;
        return true;
      }
    })
    return found;
  }
}
