import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { LayoutComponent } from './layout.component';
import { SharedMaterialLibModule } from 'shared-material-lib';
import { MenuListItemComponent } from './menu-list-item/menu-list-item.component';
import { BreadcrumbComponent } from '../kpit-component/breadcrumb/breadcrumb.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { RouterTestingModule } from '@angular/router/testing';
import { NgxPermissionsModule, NgxPermissionsStore, NgxRolesStore, NgxPermissionsConfigurationStore } from 'ngx-permissions';

describe('LayoutComponent', () => {
  let component: LayoutComponent;
  let fixture: ComponentFixture<LayoutComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ LayoutComponent, MenuListItemComponent, BreadcrumbComponent ],
      imports: [SharedMaterialLibModule, RouterTestingModule, BrowserAnimationsModule,
        NgxPermissionsModule.forRoot()
      ],
      providers: [NgxPermissionsStore, NgxRolesStore, NgxPermissionsConfigurationStore]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(LayoutComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should clickEvent', () => {
    spyOn(component.clickTopMenuButton, 'emit');
    component.clickEvent('1');
    expect(component.clickTopMenuButton.emit).toHaveBeenCalledWith('1');
  });
});
