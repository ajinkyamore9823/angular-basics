import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EpsUploadDataComponent } from './eps-upload-data.component';

describe('EpsUploadDataComponent', () => {
  let component: EpsUploadDataComponent;
  let fixture: ComponentFixture<EpsUploadDataComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ EpsUploadDataComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(EpsUploadDataComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
