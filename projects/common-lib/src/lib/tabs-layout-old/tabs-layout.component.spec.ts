import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { CryptoServiceService } from '../services/crypto-service.service';
import { TabsLayoutComponentOld } from './tabs-layout.component';

describe('TabsLayoutComponentOld', () => {
  let component: TabsLayoutComponentOld;
  let fixture: ComponentFixture<TabsLayoutComponentOld>;

  beforeEach(() => {
    const cryptoServiceServiceStub = () => ({
      decryptData: arg => ({ theme: {} })
    });
    TestBed.configureTestingModule({
      schemas: [NO_ERRORS_SCHEMA],
      declarations: [TabsLayoutComponentOld],
      providers: [
        { provide: CryptoServiceService, useFactory: cryptoServiceServiceStub }
      ]
    });
    fixture = TestBed.createComponent(TabsLayoutComponentOld);
    component = fixture.componentInstance;
  });

  it('can load instance', () => {
    expect(component).toBeTruthy();
  });
});
