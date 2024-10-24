import { RouterTestingModule } from '@angular/router/testing';
import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { MenuListItemComponent } from './menu-list-item.component';
import { SharedMaterialLibModule } from 'shared-material-lib';
import { NgxPermissionsModule, NgxPermissionsStore, NgxRolesStore, NgxPermissionsConfigurationStore } from 'ngx-permissions';


describe('MenuListItemComponent', () => {
  let component: MenuListItemComponent;
  let fixture: ComponentFixture<MenuListItemComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ MenuListItemComponent ],
      imports: [SharedMaterialLibModule, RouterTestingModule, NgxPermissionsModule.forRoot() ],
      providers: [NgxPermissionsStore, NgxRolesStore, NgxPermissionsConfigurationStore]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(MenuListItemComponent);
    component = fixture.componentInstance;
    component.item =  {
      displayName: 'DASHBOARD',
      iconName: 'dashboard',
      disabled: false,
      route: ''
    };
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should onItemSelected enabled case', () => {
    spyOn(component.router, 'navigate');
    component.onItemSelected({
      displayName: 'DASHBOARD',
      iconName: 'dashboard',
      disabled: false,
      route: ''
    });
    expect(component.router.navigate).toHaveBeenCalledWith(['']);
  });
  it('should onItemSelected disabled case', () => {
    spyOn(component.router, 'navigate');
    component.onItemSelected({
      displayName: 'DASHBOARD',
      iconName: 'dashboard',
      disabled: true,
      route: ''
    });
    expect(component.router.navigate).not.toHaveBeenCalledWith(['']);
  });
  it('should onItemSelected with children', () => {
    spyOn(component.router, 'navigate');
    const expanded = component.expanded = false;
    component.onItemSelected({
      displayName: 'DASHBOARD',
      iconName: 'dashboard',
      disabled: false,
      route: '',
      children: [{
        displayName: 'USER MANAGEMENT',
        iconName: 'user_management',
        route: 'screens/users',
      }]
    });
    expect(component.router.navigate).not.toHaveBeenCalledWith(['']);
    expect(expanded).toEqual(!component.expanded);
  });

  it('should set isMobileView to false when mobileQuery does not match', () => {
    component.mobileQuery = {
      matches: false,
      media: '',
      onchange: () => {},
      addListener: () => {},
      removeListener: () => {},
      addEventListener: () => {},
      removeEventListener: () => {},
      dispatchEvent: (event: Event) => true
    };
  
    component.ngOnInit();
    expect(component.isMobileView).toBe(false);
  });

  it('should open a new window for ota-groups route', () => {
    spyOn(window, 'open');
  
    component.onItemSelected({
      displayName: 'DASHBOARD',
      iconName: 'dashboard',
      disabled: false,
      route: 'screens/ota-groups'
    });
  
    expect(window.open).toHaveBeenCalledTimes(1);
    expect(window.open).toHaveBeenCalledWith('/ota-groups/', '_blank');
  });

});
