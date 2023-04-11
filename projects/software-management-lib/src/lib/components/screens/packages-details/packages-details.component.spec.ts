import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PackagesDetailsComponent } from './packages-details.component';
import { MatDialogModule } from '@angular/material/dialog';
import { RouterTestingModule } from '@angular/router/testing';
import { ContentDataMappingResourceService, PackageDataResourceService, PackageVersionResourceService } from 'api-lib';
import { HttpClientTestingModule } from '@angular/common/http/testing';



describe('PackagesDetailsComponent', () => {
  let component: PackagesDetailsComponent;
  let fixture: ComponentFixture<PackagesDetailsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PackagesDetailsComponent ],
      imports : [
        MatDialogModule,
        RouterTestingModule,
        HttpClientTestingModule,
      ],
      providers: [PackageDataResourceService, PackageVersionResourceService, ContentDataMappingResourceService]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PackagesDetailsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
