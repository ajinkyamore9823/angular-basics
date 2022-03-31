import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UploadTablePackagesComponent } from './upload-table-packages.component';

describe('UploadTablePackagesComponent', () => {
  let component: UploadTablePackagesComponent;
  let fixture: ComponentFixture<UploadTablePackagesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ UploadTablePackagesComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(UploadTablePackagesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
