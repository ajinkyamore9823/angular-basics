import { DebugElement } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ConfigTableDetailsComponent } from './config-table-details.component';

describe('ConfigTableDetailsComponent', () => {
  let component: ConfigTableDetailsComponent;
  let fixture: ComponentFixture<ConfigTableDetailsComponent>;
  let debugEl :DebugElement ;
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ConfigTableDetailsComponent ],
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ConfigTableDetailsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  fit('should create', () => {
    expect(component).toBeTruthy();
  });

  it("calling onpackageclicked function", () =>{
     component.router.navigateByUrl('/screens/campaign-management/upload-table-package'); 
     component.onPackageClicked(); 
     expect(component.onPackageClicked).toBeTruthy; 
  });
});
