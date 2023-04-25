import { HttpClientTestingModule } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MatDialogModule } from '@angular/material/dialog';
import { RouterTestingModule } from '@angular/router/testing';
import { DeviceControllerService, DeviceGroupControllerService, DeviceTypeControllerService } from 'api-lib';

import { ListingSidebarComponent } from './listing-sidebar.component';

import { NO_ERRORS_SCHEMA } from '@angular/core';
import { LocalStorageService } from '../services/local-storage.service';
import { IntercomService } from '../services/intercom.service';
import { Router } from '@angular/router';


describe('ListingSidebarComponent', () => {
  let component: ListingSidebarComponent;
  let fixture: ComponentFixture<ListingSidebarComponent>;

  beforeEach(() => {
    const localStorageServiceStub = () => ({ getItem: string => ({}) });
    const intercomServiceStub = () => ({
      getISub: string => ({ subscribe: f => f({}) }),
      setPersist: (string, undefined0) => ({})
    });
    const routerStub = () => ({ navigate: array => ({}) });
    TestBed.configureTestingModule({
      schemas: [NO_ERRORS_SCHEMA], 
      imports :[HttpClientTestingModule],
      declarations: [ListingSidebarComponent],
      providers: [DeviceTypeControllerService, DeviceControllerService, DeviceGroupControllerService,
        { provide: LocalStorageService, useFactory: localStorageServiceStub },
        { provide: IntercomService, useFactory: intercomServiceStub },
        { provide: Router, useFactory: routerStub }
      ]
    });
    fixture = TestBed.createComponent(ListingSidebarComponent);
    component = fixture.componentInstance;
  });


  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
