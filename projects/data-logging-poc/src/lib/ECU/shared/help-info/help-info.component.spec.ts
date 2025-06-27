import { TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { DomSanitizer } from '@angular/platform-browser';
import { TranslateService, TranslateModule } from '@ngx-translate/core';
import { ModalService } from '../../services/modal.service';
import { KpitButtonComponent } from '../../common/kpit-button/kpit-button.component';
import { HelpInfoComponent } from './help-info.component';
import { AssetUrlPipe } from '../../../single-spa/asset-url.pipe';
describe('HelpInfoComponent', () => {
  let component: HelpInfoComponent;
  let httpClientMock: jest.Mocked<HttpClient>;
  let translateServiceMock: jest.Mocked<TranslateService>;
  let modalServiceMock: jest.Mocked<ModalService>;
  let sanitizerMock: jest.Mocked<DomSanitizer>;
  let assetUrl: any;

  beforeEach(() => {
    httpClientMock = {
      get: jest.fn(),
    } as unknown as jest.Mocked<HttpClient>;
    translateServiceMock = {
      get: jest.fn(),
    } as unknown as jest.Mocked<TranslateService>;
    modalServiceMock = {
      toggleHelpModal: jest.fn(),
    } as unknown as jest.Mocked<ModalService>;
    sanitizerMock = {
      bypassSecurityTrustHtml: jest.fn(),
    } as unknown as jest.Mocked<DomSanitizer>;
    TestBed.configureTestingModule({
      imports: [
        HelpInfoComponent,
        TranslateModule.forRoot(),
        KpitButtonComponent,
      ],
      providers: [
        { provide: HttpClient, useValue: httpClientMock },
        { provide: TranslateService, useValue: translateServiceMock },
        { provide: ModalService, useValue: modalServiceMock },
        { provide: DomSanitizer, useValue: sanitizerMock },
        { provide: AssetUrlPipe, useValue: assetUrl },
      ],
    }).compileComponents();
    const fixture = TestBed.createComponent(HelpInfoComponent);
    component = fixture.componentInstance;
  });
  it('should create the component', () => {
    expect(component).toBeTruthy();
  });
  it('should fetch help content on init', () => {
    const mockResponse = '<div>{{ "HELLO" | translate }}</div>';
    httpClientMock.get.mockReturnValue(of(mockResponse));
    jest.spyOn(window, 'location', 'get').mockReturnValue({
      pathname: '/help-content/config.html',
    } as any);
    component.ngOnInit();
    expect(httpClientMock.get).toHaveBeenCalledWith(undefined,{"responseType": "text"});
  });
  it('should call translateHtml with the correct response', () => {
    const mockResponse = '<div>{{ "HELLO" | translate }}</div>';
    httpClientMock.get.mockReturnValue(of(mockResponse));
    jest.spyOn(component, 'translateHtml');
    component.getHelpContent();
    expect(component.translateHtml).toHaveBeenCalledWith(mockResponse);
  });
  it('should close the modal', () => {
    component.closeModal();
    expect(modalServiceMock.toggleHelpModal).toHaveBeenCalled();
  });
  it('should translate and sanitize html', () => {
    const mockHtml = '<div>{{ "HELLO" | translate }}</div>';
    const mockTranslations = { HELLO: 'Hello' };
    translateServiceMock.get.mockReturnValue(of(mockTranslations));
    sanitizerMock.bypassSecurityTrustHtml.mockReturnValue('safeHtml');
    component.translateHtml(mockHtml);
    expect(translateServiceMock.get).toHaveBeenCalledWith(['HELLO']);
    expect(sanitizerMock.bypassSecurityTrustHtml).toHaveBeenCalledWith(
      '<div>Hello</div>'
    );
    expect(component.sanitizedHtml).toBe('safeHtml');
  });
  it('should sanitize html if no translation keys are found', () => {
    const mockHtml = '<div>No translations here</div>';
    sanitizerMock.bypassSecurityTrustHtml.mockReturnValue('safeHtml');
    component.translateHtml(mockHtml);
    expect(component.extractTranslationKeys(mockHtml)).toEqual([]);
    expect(sanitizerMock.bypassSecurityTrustHtml).toHaveBeenCalledWith(
      mockHtml
    );
    expect(component.sanitizedHtml).toBe('safeHtml');
  });
  it('should extract translation keys', () => {
    const mockHtml =
      '<div>{{ "HELLO" | translate }}</div><span>{{ "WORLD" | translate }}</span>';
    const keys = component.extractTranslationKeys(mockHtml);
    expect(keys).toEqual(['HELLO', 'WORLD']);
  });
});
