import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BinaryUploadLibComponent } from './binary-upload-lib.component';

describe('BinaryUploadLibComponent', () => {
  let component: BinaryUploadLibComponent;
  let fixture: ComponentFixture<BinaryUploadLibComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ BinaryUploadLibComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(BinaryUploadLibComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
