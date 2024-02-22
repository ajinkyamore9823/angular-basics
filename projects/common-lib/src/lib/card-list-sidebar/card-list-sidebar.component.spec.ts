import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CardListSidebarComponent } from './card-list-sidebar.component';
import { VehicleResourceService } from 'api-lib';
import { LocalStorageService } from '../services/local-storage.service';
import { IntercomService } from '../services/intercom.service';
import { HttpClientModule } from '@angular/common/http';
import { MatDialogModule } from '@angular/material/dialog';
import { RouterTestingModule } from '@angular/router/testing';

describe('CardListSidebarComponent', () => {
  let component: CardListSidebarComponent;
  let fixture: ComponentFixture<CardListSidebarComponent>;
  let vehicleResourceService: VehicleResourceService;
  let localStorageService: LocalStorageService;
  let intercomService: IntercomService;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CardListSidebarComponent ],
      imports: [
        HttpClientModule,
        MatDialogModule,
        RouterTestingModule
      ],
      providers: [
        VehicleResourceService,
        LocalStorageService,
        IntercomService
      ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    // Inject the dependencies
    vehicleResourceService = TestBed.inject(VehicleResourceService);
    localStorageService = TestBed.inject(LocalStorageService);
    intercomService = TestBed.inject(IntercomService);
    fixture = TestBed.createComponent(CardListSidebarComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  // it('should create', () => {
  //   expect(component).toBeTruthy();
  // });
});
