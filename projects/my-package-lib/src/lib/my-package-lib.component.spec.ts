import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MyPackageLibComponent } from './my-package-lib.component';

describe('MyPackageLibComponent', () => {
  let component: MyPackageLibComponent;
  let fixture: ComponentFixture<MyPackageLibComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ MyPackageLibComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(MyPackageLibComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
