import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { AccountResourceService, UserResourceService } from 'api-lib';
import { IntercomService } from '../../services/intercom.service';

@Component({
  selector: 'lib-new-user',
  templateUrl: './new-user.component.html',
  styleUrls: ['./new-user.component.css']
})
export class NewUserComponent implements OnInit {
  ngOnInit() { }
}
