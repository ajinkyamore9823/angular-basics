import { TestBed, fakeAsync, tick } from '@angular/core/testing';
import { HttpClient } from '@angular/common/http';
import { AccessControlService } from './access-control.service';
import {  NgxPermissionsService , NgxPermissionsAllowStubDirective, NgxPermissionsModule, USE_PERMISSIONS_STORE, NgxPermissionsStore, NgxRolesService, USE_ROLES_STORE, NgxRolesStore} from 'ngx-permissions';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { AuthenticationService } from 'authentication-lib';
import { AccountResourceService, UserResourceService } from 'api-lib';
import { MatDialog } from '@angular/material/dialog';
import { KeycloakService } from 'keycloak-angular';


const mockRouter = {
  navigate: jasmine.createSpy('navigate')
};
const mockMatDialog = {
  // Add mock methods or properties as needed
};

describe('AccessControlService', () => {
  beforeEach(() => TestBed.configureTestingModule({
    imports: [ HttpClientTestingModule , NgxPermissionsModule],
    declarations: [ NgxPermissionsAllowStubDirective],
    providers: [AccessControlService,NgxPermissionsService,{ provide: USE_PERMISSIONS_STORE, useValue: true },NgxPermissionsStore ,
      NgxRolesService,{ provide: USE_ROLES_STORE, useValue: true },NgxRolesStore,
      { provide: Router, useValue: mockRouter },
      AuthenticationService,
      AccountResourceService,
      UserResourceService ,
      { provide: MatDialog, useValue: mockMatDialog },
      { provide: ActivatedRoute, useValue: {} },
      { provide: KeycloakService }],
  }));

  it('should be created', () => {
    const service: AccessControlService = TestBed.get(AccessControlService);
    expect(service).toBeTruthy();
  });
});

describe('Testing you component', () => {
  @Component({selector: 'test-comp',
      template: '<ng-template [ngxPermissionsExcept]="\'ADMIN\'"><div>123</div></ng-template>'})
  class TestComp {
      data: any;
  }

  let fixture: any;
  let comp;
  beforeEach(() => {
      TestBed.configureTestingModule({declarations: [TestComp, NgxPermissionsAllowStubDirective]});
      fixture = TestBed.createComponent(TestComp);
      comp = fixture.componentInstance;
  });

  it ('Should show the component', fakeAsync(() => {
      detectChanges(fixture);
      let content = fixture.debugElement.nativeElement.querySelector('div');

      expect(content).toBeTruthy();
      expect(content.innerHTML).toEqual('123');
  }));
});

function detectChanges(fixture) {
  tick();
  fixture.detectChanges();
}
