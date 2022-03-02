import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { CustomerInfoDTO, UserResourceService } from 'api-lib';
import { AuthenticationService } from '../authentication/authentication.service';
import { LocalStorageService } from 'common-lib';

@Component({
  selector: 'user-mgmt-lib-search-bar',
  templateUrl: './search-bar.component.html',
  styleUrls: ['./search-bar.component.scss']
})
export class SearchBarComponent {
  customerList: CustomerInfoDTO[];
  @Input() searchModel;
  @Output() searchModelChange: EventEmitter<any> = new EventEmitter();
  filteredContents: CustomerInfoDTO[];
  constructor(private profileService: UserResourceService, private localStorageService: LocalStorageService) {
    let userData = this.localStorageService.getItem('userData') as any
    console.log(userData)
    if (userData) {
      userData = JSON.parse(userData) as any
      // expected- NOT WORKING
      // this.profileService.customersByUserUsingGET(this.authService.userDTO.id as any).subscribe((customerDTO) => {
      //   console.log(customerDTO)
      // })

      //TODO : remove below temp call
      this.profileService.getCustomersUsingGET().subscribe((customerDTO) => {
        console.log(customerDTO);
        this.customerList = customerDTO;
      })
    }
  }
  updateSearchModel(value) {
    this.searchModel = value;
    this.searchModelChange.emit(this.searchModel);
    const text = value.toLowerCase();
    if (text) {

      this.filteredContents = this.customerList.filter(user => {
        return user.name.toLowerCase().includes(text) || user.customerId.toString().includes(text) || user.email.toLowerCase().includes(text)
      });
    } else {
      this.filteredContents = null;
    }
  }
}
