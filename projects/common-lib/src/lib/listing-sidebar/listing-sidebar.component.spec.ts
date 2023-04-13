import { HttpClientTestingModule } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MatDialogModule } from '@angular/material/dialog';
import { RouterTestingModule } from '@angular/router/testing';
import { DeviceControllerService, DeviceGroupControllerService, DeviceTypeControllerService } from 'api-lib';

import { ListingSidebarComponent } from './listing-sidebar.component';

xdescribe('ListingSidebarComponent', () => {
  let component: ListingSidebarComponent;
  let fixture: ComponentFixture<ListingSidebarComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ListingSidebarComponent],
      imports: [HttpClientTestingModule, MatDialogModule, RouterTestingModule],
      providers: [DeviceTypeControllerService, DeviceControllerService, DeviceGroupControllerService]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ListingSidebarComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
