import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UnsavedDataConfirmModalComponent } from './unsaved-data-confirm-modal.component';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { of } from 'rxjs';
import { EventEmitter } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';

describe('UnsavedDataConfirmModalComponent', () => {
  let component: UnsavedDataConfirmModalComponent;
  let fixture: ComponentFixture<UnsavedDataConfirmModalComponent>;
  let ngbActiveModalMock:any;
  let translateServiceMock:any;
  beforeEach(async () => {
    translateServiceMock={
        get: jest.fn().mockReturnValue(of('loadingConstants.processing')),  
        currentLang: 'de',
        onLangChange: new EventEmitter(),
        onTranslationChange: new EventEmitter(),
        onDefaultLangChange: new EventEmitter()
    }
    await TestBed.configureTestingModule({
      imports: [UnsavedDataConfirmModalComponent],
      providers:[
        {provide:NgbActiveModal,useValue:ngbActiveModalMock},
        { provide: TranslateService, useValue: translateServiceMock },

    ]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(UnsavedDataConfirmModalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
