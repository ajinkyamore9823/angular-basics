import { ComponentFixture, TestBed } from '@angular/core/testing';
import { KpitCardComponent } from './kpit-card.component';
import { TranslateModule } from '@ngx-translate/core';
import { AssetUrlPipe } from '../../../single-spa/asset-url.pipe';

describe('KpitCardComponent', () => {
  let component: KpitCardComponent;
  let fixture: ComponentFixture<KpitCardComponent>;
  jest.useFakeTimers();
  let assetUrl: any;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [KpitCardComponent, TranslateModule.forRoot()],
      providers: [{ provide: AssetUrlPipe, useValue: assetUrl }],
    }).compileComponents();
    fixture = TestBed.createComponent(KpitCardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });
  beforeEach(() => {
    fixture = TestBed.createComponent(KpitCardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should render title and subtitle correctly', () => {
    component.title = 'Test Title';
    component.subTitle = 'Test Subtitle';
    fixture.detectChanges();

    const titleElement: HTMLElement =
      fixture.nativeElement.querySelector('.cardTitle label');
    const subTitleElement: HTMLElement = fixture.nativeElement.querySelector(
      '.cardTitle .subTitle',
    );

    expect(titleElement.textContent?.trim()).toEqual('Test Title');
    expect(subTitleElement.textContent?.trim()).toEqual('Test Subtitle');
  });

  it('should truncate subtitle correctly', () => {
    const longSubTitle = 'This is a long subtitle that needs to be truncated';
    const maxLength = 25;
    const truncatedSubTitle = component.truncateString(longSubTitle, maxLength);

    expect(truncatedSubTitle.length).toBe(maxLength + 3); // Account for the ellipsis
    expect(truncatedSubTitle.endsWith('...')).toBe(true);
  });

  it('should render icon correctly', () => {
    component.icon = 'test-icon.png';
    fixture.detectChanges();
    const iconElement: HTMLImageElement =
      fixture.nativeElement.querySelector('img');
    expect(iconElement).toBeTruthy();
    expect(iconElement.getAttribute('src')).toEqual('/assets/test-icon.png');
  });

  it('should set subTitleClass correctly', () => {
    component.subTitleClass = 'test-class';
    fixture.detectChanges();
    if (component.subTitle) {
      const subTitleElement: HTMLElement = fixture.nativeElement.querySelector(
        '.subTitle.test-class',
      );

      expect(subTitleElement).toBeTruthy();
      expect(subTitleElement.innerText).toContain('Example Subtitle');
    }
  });

  it('should emit single click event', () => {
    const spy = jest.spyOn(component.singleClick, 'emit');
    component.onClick();
    expect(spy).toHaveBeenCalled();
  });

  // Emits ctrlClick event when onCtrlClick is called
  it('should emit ctrlClick event when onCtrlClick is called', () => {
    jest.spyOn(component.ctrlClick, 'emit');

    component.onCtrlClick();

    expect(component.ctrlClick.emit).toHaveBeenCalled();
  });

  it('should truncate string if it exceeds maxLength', () => {
    const str = 'This is a long string';
    const maxLength = 10;
    const truncatedStr = component.truncateString(str, maxLength);
    expect(truncatedStr.length).toBe(maxLength + 3); // 3 for '...'
  });

  it('should not truncate string if it does not exceed maxLength', () => {
    const str = 'Short string';
    const maxLength = 20;
    const truncatedStr = component.truncateString(str, maxLength);
    expect(truncatedStr).toBe(str);
  });

  // Handle event with both ctrlKey and metaKey pressed
  it('should handle event with both ctrlKey and metaKey pressed', () => {
    const event = new MouseEvent('click', { ctrlKey: true, metaKey: true });
    jest.spyOn(component, 'onCtrlClick');
    component.click(event);
    expect(component.onCtrlClick).toHaveBeenCalled();
  });
  // Trigger onClick when neither ctrlKey nor metaKey is pressed
  it('should trigger onClick when neither ctrlKey nor metaKey is pressed', () => {
    const event = new MouseEvent('click', { ctrlKey: false, metaKey: false });
    jest.spyOn(component, 'onClick');
    component.click(event);
    expect(component.onClick).toHaveBeenCalled();
  });
  describe('onKeyDown', () => {
    let cardElements: HTMLElement[];

    beforeEach(() => {
      // Create mock card elements
      cardElements = Array.from({ length: 4 }).map((_, i) => {
        const el = document.createElement('button');
        el.className = 'cardbutton';
        el.tabIndex = 0;
        // Simulate two rows: first two cards at top 0, next two at top 50
        Object.defineProperty(el, 'offsetTop', { value: i < 2 ? 0 : 50 });
        el.focus = jest.fn();
        document.body.appendChild(el);
        return el as unknown as HTMLElement;
      });
      // Mock querySelectorAll
      jest
        .spyOn(document, 'querySelectorAll')
        .mockImplementation((selector: string) => {
          if (selector === '.cardbutton') return cardElements as any;
          return [] as any;
        });
    });

    afterEach(() => {
      cardElements.forEach((el) => document.body.removeChild(el));
      jest.restoreAllMocks();
    });

    it('should call click on Enter key', () => {
      const event = new KeyboardEvent('keydown', { key: 'Enter' });
      jest.spyOn(event, 'preventDefault');
      jest.spyOn(component, 'click');
      Object.defineProperty(document, 'activeElement', {
        value: cardElements[0],
        configurable: true,
      });
      component.onKeyDown(event);
      expect(event.preventDefault).toHaveBeenCalled();
      expect(component.click).toHaveBeenCalled();
    });

    it('should call click on Space key', () => {
      const event = new KeyboardEvent('keydown', { key: ' ' });
      jest.spyOn(event, 'preventDefault');
      jest.spyOn(component, 'click');
      Object.defineProperty(document, 'activeElement', {
        value: cardElements[0],
        configurable: true,
      });
      component.onKeyDown(event);
      expect(event.preventDefault).toHaveBeenCalled();
      expect(component.click).toHaveBeenCalled();
    });

    it('should focus next card on ArrowRight', () => {
      const event = new KeyboardEvent('keydown', { key: 'ArrowRight' });
      jest.spyOn(event, 'preventDefault');
      Object.defineProperty(document, 'activeElement', {
        value: cardElements[1],
        configurable: true,
      });
      component.onKeyDown(event);
      expect(event.preventDefault).toHaveBeenCalled();
      expect(cardElements[2].focus).toHaveBeenCalled();
    });

    it('should focus previous card on ArrowLeft', () => {
      const event = new KeyboardEvent('keydown', { key: 'ArrowLeft' });
      jest.spyOn(event, 'preventDefault');
      Object.defineProperty(document, 'activeElement', {
        value: cardElements[2],
        configurable: true,
      });
      component.onKeyDown(event);
      expect(event.preventDefault).toHaveBeenCalled();
      expect(cardElements[1].focus).toHaveBeenCalled();
    });

    it('should wrap to first card on ArrowRight at end', () => {
      const event = new KeyboardEvent('keydown', { key: 'ArrowRight' });
      jest.spyOn(event, 'preventDefault');
      Object.defineProperty(document, 'activeElement', {
        value: cardElements[3],
        configurable: true,
      });
      component.onKeyDown(event);
      expect(cardElements[0].focus).toHaveBeenCalled();
    });

    it('should wrap to last card on ArrowLeft at start', () => {
      const event = new KeyboardEvent('keydown', { key: 'ArrowLeft' });
      jest.spyOn(event, 'preventDefault');
      Object.defineProperty(document, 'activeElement', {
        value: cardElements[0],
        configurable: true,
      });
      component.onKeyDown(event);
      expect(cardElements[3].focus).toHaveBeenCalled();
    });

    it('should focus card below on ArrowDown', () => {
      const event = new KeyboardEvent('keydown', { key: 'ArrowDown' });
      jest.spyOn(event, 'preventDefault');
      Object.defineProperty(document, 'activeElement', {
        value: cardElements[0],
        configurable: true,
      });
      component.onKeyDown(event);
      // Should move from 0 to 2 (since cardsPerRow = 2)
      expect(cardElements[2].focus).toHaveBeenCalled();
    });

    it('should focus card above on ArrowUp', () => {
      const event = new KeyboardEvent('keydown', { key: 'ArrowUp' });
      jest.spyOn(event, 'preventDefault');
      Object.defineProperty(document, 'activeElement', {
        value: cardElements[2],
        configurable: true,
      });
      component.onKeyDown(event);
      // Should move from 2 to 0 (since cardsPerRow = 2)
      expect(cardElements[0].focus).toHaveBeenCalled();
    });

    it('should wrap on ArrowDown if at last row', () => {
      const event = new KeyboardEvent('keydown', { key: 'ArrowDown' });
      jest.spyOn(event, 'preventDefault');
      Object.defineProperty(document, 'activeElement', {
        value: cardElements[3],
        configurable: true,
      });
      component.onKeyDown(event);
      // 3 + 2 = 5, 5 % 4 = 1
      expect(cardElements[1].focus).toHaveBeenCalled();
    });

    it('should wrap on ArrowUp if at first row', () => {
      const event = new KeyboardEvent('keydown', { key: 'ArrowUp' });
      jest.spyOn(event, 'preventDefault');
      Object.defineProperty(document, 'activeElement', {
        value: cardElements[1],
        configurable: true,
      });
      component.onKeyDown(event);
      // 1 - 2 = -1, (4 + -1) % 4 = 3
      expect(cardElements[3].focus).toHaveBeenCalled();
    });
  });

  describe('onFocus', () => {
    let cardElements: HTMLElement[];
    let event: FocusEvent;

    beforeEach(() => {
      // Create mock card elements
      cardElements = Array.from({ length: 4 }).map(() => {
        const el = document.createElement('button');
        el.className = 'cardbutton';
        el.tabIndex = 0;
        document.body.appendChild(el);
        return el as unknown as HTMLElement;
      });
      // Mock querySelectorAll
      jest
        .spyOn(document, 'querySelectorAll')
        .mockImplementation((selector: string) => {
          if (selector === '.cardbutton') return cardElements as any;
          return [] as any;
        });
      event = new FocusEvent('focus', { bubbles: true });
    });

    afterEach(() => {
      cardElements.forEach((el) => document.body.removeChild(el));
      jest.restoreAllMocks();
    });

    it('should add keyboard-focused class to the focused card', () => {
      // Trigger onFocus event
      Object.defineProperty(event, 'target', {
        value: cardElements[0],
        configurable: true,
      });
      component.onFocus(event);
      // Check if keyboard-focused class is added to the focused card
      expect(cardElements[0].classList.contains('keyboard-focused')).toBe(true);
    });

    it('should not add keyboard-focused class to other cards', () => {
      // Trigger onFocus event
      Object.defineProperty(event, 'target', {
        value: cardElements[0],
        configurable: true,
      });
      component.onFocus(event);
      // Check if keyboard-focused class is not added to other cards
      expect(
        cardElements
          .slice(1)
          .every((card) => !card.classList.contains('keyboard-focused')),
      ).toBe(true);
    });
  });
});
