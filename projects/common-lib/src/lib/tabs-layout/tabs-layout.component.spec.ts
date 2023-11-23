import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { CryptoServiceService } from '../services/crypto-service.service';
import { TabsLayoutComponent } from './tabs-layout.component';

describe('TabsLayoutComponent', () => {
  let component: TabsLayoutComponent;
  let fixture: ComponentFixture<TabsLayoutComponent>;

  beforeEach(() => {
    const cryptoServiceServiceStub = () => ({
      decryptData: arg => ({ theme: {} })
    });
    TestBed.configureTestingModule({
      schemas: [NO_ERRORS_SCHEMA],
      declarations: [TabsLayoutComponent],
      providers: [
        { provide: CryptoServiceService, useFactory: cryptoServiceServiceStub }
      ]
    });
    fixture = TestBed.createComponent(TabsLayoutComponent);
    component = fixture.componentInstance;
  });

  it('can load instance', () => {
    expect(component).toBeTruthy();
  });
});
