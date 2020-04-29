import { TestBed, fakeAsync, tick } from '@angular/core/testing';
import { HttpClient } from '@angular/common/http';
import { AccessControlService } from './access-control.service';
import {  NgxPermissionsService , NgxPermissionsAllowStubDirective, NgxPermissionsModule} from 'ngx-permissions';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { Component } from '@angular/core';

describe('AccessControlService', () => {
  beforeEach(() => TestBed.configureTestingModule({
    imports: [ HttpClientTestingModule , NgxPermissionsModule],
    declarations: [NgxPermissionsService, NgxPermissionsAllowStubDirective],
    providers: [AccessControlService],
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
