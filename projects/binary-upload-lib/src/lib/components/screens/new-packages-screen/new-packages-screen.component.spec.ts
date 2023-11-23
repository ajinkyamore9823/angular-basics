import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NewPackagesScreenComponent } from './new-packages-screen.component';

describe('NewPackagesScreenComponent', () => {
  let component: NewPackagesScreenComponent;
  let fixture: ComponentFixture<NewPackagesScreenComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ NewPackagesScreenComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(NewPackagesScreenComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  // it('should create', () => {
  //   expect(component).toBeTruthy();
  // });
});
