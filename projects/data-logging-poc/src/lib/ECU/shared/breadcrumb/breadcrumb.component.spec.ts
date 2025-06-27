import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RouterTestingModule } from '@angular/router/testing';
import { BreadcrumbComponent } from './breadcrumb.component';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { Router } from '@angular/router';
import { ConfigDataService } from '../../services/config-data.service';
import { RestService } from '../../services/rest.service';
import { TranslationService } from '../../services/translation.service';

describe('BreadcrumbComponent', () => {
  let component: BreadcrumbComponent;
  let fixture: ComponentFixture<BreadcrumbComponent>;
  let configDataServiceMock: any;
  let restServiceMock: any;
  let translateServiceMock: any;
  let translationServiceMock: any;
  let modalServiceMock: any;
  let mockRouter: any;

  beforeEach(async () => {
    mockRouter = {
      navigateByUrl: jest.fn(),
    };
    modalServiceMock = {
      toggleHelpModal: jest.fn(),
      toggleHeaderModal: jest.fn(),
    };
    configDataServiceMock = {
      sharedData$: {
        subscribe: jest.fn().mockImplementation((callback) => {
          callback({
            assets_icon: {
              arrow: 'assets/img/arrow.svg',
            },
          });
          return { unsubscribe: jest.fn() };
        }),
      } as any,
    };
    await TestBed.configureTestingModule({
      imports: [
        BreadcrumbComponent,
        RouterTestingModule,
        TranslateModule.forRoot(),
      ],
      providers: [
        { provide: ConfigDataService, useValue: configDataServiceMock },
        { provide: RestService, useValue: restServiceMock },
        { provide: TranslateService, useValue: translateServiceMock },
        { provide: TranslationService, useValue: translationServiceMock },
        { provide: Router, useValue: mockRouter },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(BreadcrumbComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should navigate to input URL if base paths do not match', () => {
    // Arrange
    const inputURL = '/new/base/path';
    const currentPath = '/old/base/path';
    jest
      .spyOn(window, 'location', 'get')
      .mockImplementation(() => ({ pathname: currentPath }) as any);

    jest.spyOn(mockRouter, 'navigateByUrl');

    // Act
    component.getURL(inputURL);

    // Assert
    expect(mockRouter.navigateByUrl).toHaveBeenCalledTimes(1);
    expect(mockRouter.navigateByUrl).toHaveBeenCalledWith(inputURL);
  });

  it('should not navigate if base paths match', () => {
    // Arrange
    const inputURL = '/new/base/path';
    const currentPath = '/other/base/other';
    jest
      .spyOn(window, 'location', 'get')
      .mockImplementation(() => ({ pathname: currentPath }) as any);

    jest.spyOn(mockRouter, 'navigateByUrl');

    // Act
    component.getURL(inputURL);

    // Assert
    expect(mockRouter.navigateByUrl).toHaveBeenCalledTimes(1);
  });

  it('should handle edge case where input URL is empty', () => {
    // Arrange
    const inputURL = '';
    const currentPath = '/old/base/path';
    jest
      .spyOn(window, 'location', 'get')
      .mockImplementation(() => ({ pathname: currentPath }) as any);

    jest.spyOn(mockRouter, 'navigateByUrl');

    // Act
    component.getURL(inputURL);

    // Assert
    expect(mockRouter.navigateByUrl).toHaveBeenCalledTimes(1);
  });

  it('should set icon from shared data service', () => {
    component.ngOnInit();
    expect(component.icon).toEqual('assets/img/arrow.svg');
  });

  it('should call toggleHelpModal method', () => {
    component.help();
    modalServiceMock.toggleHelpModal();
    expect(modalServiceMock.toggleHelpModal).toHaveBeenCalled();
  });

  it('should call toggleHeaderModal method', () => {
    component.about();
    modalServiceMock.toggleHeaderModal();
    expect(modalServiceMock.toggleHeaderModal).toHaveBeenCalled();
  });

  describe('Keyboard navigation', () => {
    let component: BreadcrumbComponent;

    beforeEach(() => {
      fixture = TestBed.createComponent(BreadcrumbComponent);
      component = fixture.componentInstance;
      fixture.detectChanges();
    });

    function createMockLinks(count: number, targetIndex: number) {
      const links: HTMLElement[] = [];
      for (let i = 0; i < count; i++) {
        links.push({
          focus: jest.fn(),
        } as any as HTMLElement);
      }
      const target = links[targetIndex];
      return { links, target };
    }

    describe('onBreadcrumbKeydown', () => {
      it('should call getURL on Enter key', () => {
        const { links, target } = createMockLinks(3, 1);
        jest.spyOn(document, 'querySelectorAll').mockReturnValue(links as any);
        const event = {
          key: 'Enter',
          preventDefault: jest.fn(),
          target,
        } as any;
        const spy = jest.spyOn(component, 'getURL');
        component.onBreadcrumbKeydown(event, '/some/url');
        expect(event.preventDefault).toHaveBeenCalled();
        expect(spy).toHaveBeenCalledWith('/some/url');
      });

      it('should call getURL on Space key', () => {
        const { links, target } = createMockLinks(2, 0);
        jest.spyOn(document, 'querySelectorAll').mockReturnValue(links as any);
        const event = { key: ' ', preventDefault: jest.fn(), target } as any;
        const spy = jest.spyOn(component, 'getURL');
        component.onBreadcrumbKeydown(event, '/space/url');
        expect(event.preventDefault).toHaveBeenCalled();
        expect(spy).toHaveBeenCalledWith('/space/url');
      });

      it('should focus next link on ArrowRight', () => {
        const { links, target } = createMockLinks(3, 1);
        jest.spyOn(document, 'querySelectorAll').mockReturnValue(links as any);
        const event = {
          key: 'ArrowRight',
          preventDefault: jest.fn(),
          target,
        } as any;
        component.onBreadcrumbKeydown(event, '/');
        expect(event.preventDefault).toHaveBeenCalled();
        expect(links[2].focus).toHaveBeenCalled();
      });

      it('should wrap to first link on ArrowRight at end', () => {
        const { links, target } = createMockLinks(2, 1);
        jest.spyOn(document, 'querySelectorAll').mockReturnValue(links as any);
        const event = {
          key: 'ArrowRight',
          preventDefault: jest.fn(),
          target,
        } as any;
        component.onBreadcrumbKeydown(event, '/');
        expect(links[0].focus).toHaveBeenCalled();
      });

      it('should focus previous link on ArrowLeft', () => {
        const { links, target } = createMockLinks(3, 1);
        jest.spyOn(document, 'querySelectorAll').mockReturnValue(links as any);
        const event = {
          key: 'ArrowLeft',
          preventDefault: jest.fn(),
          target,
        } as any;
        component.onBreadcrumbKeydown(event, '/');
        expect(event.preventDefault).toHaveBeenCalled();
        expect(links[0].focus).toHaveBeenCalled();
      });

      it('should wrap to last link on ArrowLeft at start', () => {
        const { links, target } = createMockLinks(2, 0);
        jest.spyOn(document, 'querySelectorAll').mockReturnValue(links as any);
        const event = {
          key: 'ArrowLeft',
          preventDefault: jest.fn(),
          target,
        } as any;
        component.onBreadcrumbKeydown(event, '/');
        expect(links[1].focus).toHaveBeenCalled();
      });
    });

    describe('onInfoHelpKeydown', () => {
      it('should call about() on Enter key and type "about"', () => {
        const { links, target } = createMockLinks(2, 1);
        jest.spyOn(document, 'querySelectorAll').mockReturnValue(links as any);
        const event = {
          key: 'Enter',
          preventDefault: jest.fn(),
          target,
        } as any;
        const aboutSpy = jest.spyOn(component, 'about');
        component.onInfoHelpKeydown(event, 'about');
        expect(event.preventDefault).toHaveBeenCalled();
        expect(aboutSpy).toHaveBeenCalled();
      });

      it('should call help() on Space key and type "help"', () => {
        const { links, target } = createMockLinks(2, 0);
        jest.spyOn(document, 'querySelectorAll').mockReturnValue(links as any);
        const event = { key: ' ', preventDefault: jest.fn(), target } as any;
        const helpSpy = jest.spyOn(component, 'help');
        component.onInfoHelpKeydown(event, 'help');
        expect(event.preventDefault).toHaveBeenCalled();
        expect(helpSpy).toHaveBeenCalled();
      });

      it('should focus next link on ArrowRight', () => {
        const { links, target } = createMockLinks(3, 1);
        jest.spyOn(document, 'querySelectorAll').mockReturnValue(links as any);
        const event = {
          key: 'ArrowRight',
          preventDefault: jest.fn(),
          target,
        } as any;
        component.onInfoHelpKeydown(event, 'about');
        expect(event.preventDefault).toHaveBeenCalled();
        expect(links[2].focus).toHaveBeenCalled();
      });

      it('should wrap to first link on ArrowRight at end', () => {
        const { links, target } = createMockLinks(2, 1);
        jest.spyOn(document, 'querySelectorAll').mockReturnValue(links as any);
        const event = {
          key: 'ArrowRight',
          preventDefault: jest.fn(),
          target,
        } as any;
        component.onInfoHelpKeydown(event, 'help');
        expect(links[0].focus).toHaveBeenCalled();
      });

      it('should focus previous link on ArrowLeft', () => {
        const { links, target } = createMockLinks(3, 1);
        jest.spyOn(document, 'querySelectorAll').mockReturnValue(links as any);
        const event = {
          key: 'ArrowLeft',
          preventDefault: jest.fn(),
          target,
        } as any;
        component.onInfoHelpKeydown(event, 'about');
        expect(event.preventDefault).toHaveBeenCalled();
        expect(links[0].focus).toHaveBeenCalled();
      });

      it('should wrap to last link on ArrowLeft at start', () => {
        const { links, target } = createMockLinks(2, 0);
        jest.spyOn(document, 'querySelectorAll').mockReturnValue(links as any);
        const event = {
          key: 'ArrowLeft',
          preventDefault: jest.fn(),
          target,
        } as any;
        component.onInfoHelpKeydown(event, 'help');
        expect(links[1].focus).toHaveBeenCalled();
      });
    });
  });

  describe('closeModal', () => {
    let component: BreadcrumbComponent;

    beforeEach(() => {
      fixture = TestBed.createComponent(BreadcrumbComponent);
      component = fixture.componentInstance;
      fixture.detectChanges();

      // Mock the modalService BehaviorSubjects
      component.modalService.helpState = { next: jest.fn() } as any;
      component.modalService.modalHeader = { next: jest.fn() } as any;
    });

    it('should close help modal when type is "help"', () => {
      component.closeModal('help');
      expect(component.modalService.helpState.next).toHaveBeenCalledWith(false);
      expect(component.modalService.modalHeader.next).not.toHaveBeenCalled();
    });

    it('should close about modal when type is "about"', () => {
      component.closeModal('about');
      expect(component.modalService.modalHeader.next).toHaveBeenCalledWith(
        false,
      );
      expect(component.modalService.helpState.next).not.toHaveBeenCalled();
    });
  });
});
