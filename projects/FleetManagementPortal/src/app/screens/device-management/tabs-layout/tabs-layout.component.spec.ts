import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { SharedMaterialLibModule } from 'shared-material-lib';
import { RouterTestingModule } from '@angular/router/testing';

import { TabsLayoutComponent } from './tabs-layout.component';
import { NgxPermissionsModule, NgxPermissionsStore, NgxRolesStore, NgxPermissionsConfigurationStore } from 'ngx-permissions';

describe('TabsLayoutComponent', () => {
  let component: TabsLayoutComponent;
  let fixture: ComponentFixture<TabsLayoutComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      imports: [RouterTestingModule, SharedMaterialLibModule, NgxPermissionsModule.forRoot()],
      providers: [NgxPermissionsStore, NgxRolesStore, NgxPermissionsConfigurationStore],
      declarations: [TabsLayoutComponent]
    })
      .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(TabsLayoutComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
