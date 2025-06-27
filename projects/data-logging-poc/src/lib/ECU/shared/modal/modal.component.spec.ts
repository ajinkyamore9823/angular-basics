import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ModalComponent } from './modal.component';
import { ModalService } from '../../services/modal.service';
import { TranslateService } from '@ngx-translate/core';

describe('ModalComponent', () => {
  let component: ModalComponent;
  let fixture: ComponentFixture<ModalComponent>;
  let modalServiceMock: any;
  let TranslateServiceMock: any;

  beforeEach(async () => {
    modalServiceMock = {
      toggleModal: jest.fn(),
    };
    await TestBed.configureTestingModule({
      imports: [ModalComponent],
      providers: [
        { provide: ModalService, useValue: modalServiceMock },
        { provide: TranslateService, useValue: TranslateServiceMock },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(ModalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should not render modal title if titles are not provided', () => {
    const compiled = fixture.nativeElement;
    expect(compiled.querySelector('.modalTitle')).toBeNull();
  });

  it('should emit submitModal event when onButtonClick is called', () => {
    const submitModalSpy = jest.spyOn(component.submitModal, 'emit');
    component.onButtonClick();
    expect(submitModalSpy).toHaveBeenCalled();
  });

  it('should call closeModal method from modal service when closeModal is called', () => {
    const closeModalSpy = jest.spyOn(modalServiceMock, 'toggleModal');
    component.closeModal();
    expect(closeModalSpy).toHaveBeenCalled();
  });

  describe('ModalComponent focus and accessibility', () => {
    let component: ModalComponent;
    let fixture: ComponentFixture<ModalComponent>;

    beforeEach(() => {
      fixture = TestBed.createComponent(ModalComponent);
      component = fixture.componentInstance;
      fixture.detectChanges();
    });

    describe('ngAfterViewInit', () => {
      beforeEach(() => {
        jest.useFakeTimers();
      });
      afterEach(() => {
        jest.useRealTimers();
        jest.restoreAllMocks();
      });

      it('should focus the first focusable element in the topmost modal', () => {
        const focusMock = jest.fn();
        const focusable = [{ focus: focusMock }];
        const modal = {
          querySelectorAll: jest.fn().mockReturnValue(focusable),
        };
        const modals = [modal, modal];
        jest.spyOn(document, 'querySelectorAll').mockReturnValue(modals as any);

        component.ngAfterViewInit();
        jest.runAllTimers();

        expect(modal.querySelectorAll).toHaveBeenCalled();
        expect(focusMock).toHaveBeenCalled();
      });

      it('should do nothing if no modals are found', () => {
        jest.spyOn(document, 'querySelectorAll').mockReturnValue([] as any);
        component.ngAfterViewInit();
        jest.runAllTimers();
        // No error, nothing to assert
      });

      it('should do nothing if no focusable elements are found', () => {
        const modal = {
          querySelectorAll: jest.fn().mockReturnValue([]),
        };
        const modals = [modal];
        jest.spyOn(document, 'querySelectorAll').mockReturnValue(modals as any);

        component.ngAfterViewInit();
        jest.runAllTimers();

        expect(modal.querySelectorAll).toHaveBeenCalled();
      });
    });

    describe('trapFocus', () => {
      let modal: any;
      let modals: any[];
      let focusable: any[];
      let event: any;

      beforeEach(() => {
        focusable = [
          { hasAttribute: () => false, getAttribute: () => null },
          { hasAttribute: () => false, getAttribute: () => null },
        ];
        focusable[0].focus = jest.fn();
        focusable[1].focus = jest.fn();
        modal = {
          querySelectorAll: jest.fn().mockReturnValue(focusable),
        };
        modals = [modal];
        jest.spyOn(document, 'querySelectorAll').mockReturnValue(modals as any);
      });

      afterEach(() => {
        jest.restoreAllMocks();
      });

      it('should return if key is not Tab', () => {
        event = { key: 'Enter' };
        component.trapFocus(event as any);
        // Should do nothing
      });

      it('should return if no modal is found', () => {
        jest.spyOn(document, 'querySelectorAll').mockReturnValue([] as any);
        event = { key: 'Tab' };
        component.trapFocus(event as any);
        // Should do nothing
      });

      it('should return if no focusable elements', () => {
        modal.querySelectorAll.mockReturnValue([]);
        event = { key: 'Tab' };
        component.trapFocus(event as any);
        // Should do nothing
      });

      it('should trap focus backwards (shift+Tab) from first element', () => {
        event = {
          key: 'Tab',
          shiftKey: true,
          preventDefault: jest.fn(),
        };
        Object.defineProperty(document, 'activeElement', {
          value: focusable[0],
          configurable: true,
        });
        component.trapFocus(event as any);
        expect(event.preventDefault).toHaveBeenCalled();
        expect(focusable[1].focus).toHaveBeenCalled();
      });

      it('should trap focus forwards (Tab) from last element', () => {
        event = {
          key: 'Tab',
          shiftKey: false,
          preventDefault: jest.fn(),
        };
        Object.defineProperty(document, 'activeElement', {
          value: focusable[1],
          configurable: true,
        });
        component.trapFocus(event as any);
        expect(event.preventDefault).toHaveBeenCalled();
        expect(focusable[0].focus).toHaveBeenCalled();
      });

      it('should not trap focus if not at first or last element', () => {
        event = {
          key: 'Tab',
          shiftKey: false,
          preventDefault: jest.fn(),
        };
        Object.defineProperty(document, 'activeElement', {
          value: focusable[0],
          configurable: true,
        });
        component.trapFocus(event as any);
        expect(event.preventDefault).not.toHaveBeenCalled();
      });
    });

    describe('focusModal', () => {
      it('should focus the first focusable element inside modal', () => {
        const focusMock = jest.fn();
        const modal = {
          querySelector: jest.fn().mockReturnValue({ focus: focusMock }),
        };
        component.modalContent = { nativeElement: modal } as any;
        component.focusModal();
        expect(modal.querySelector).toHaveBeenCalled();
        expect(focusMock).toHaveBeenCalled();
      });

      it('should focus the modal itself if no focusable element', () => {
        const focusMock = jest.fn();
        const modal = {
          querySelector: jest.fn().mockReturnValue(null),
          focus: focusMock,
        };
        component.modalContent = { nativeElement: modal } as any;
        component.focusModal();
        expect(modal.querySelector).toHaveBeenCalled();
        expect(focusMock).toHaveBeenCalled();
      });

      it('should do nothing if modalContent is not set', () => {
        component.modalContent = undefined as any;
        component.focusModal();
        // Should not throw
      });
    });
  });
  describe('onModalKeydown', () => {
    it('should call preventDefault and closeModal when key is Escape', () => {
      const preventDefault = jest.fn();
      const closeModal = jest.spyOn(component, 'closeModal');
      const event = { key: 'Escape', preventDefault } as any;
      component.onModalKeydown(event);
      expect(preventDefault).toHaveBeenCalled();
      expect(closeModal).toHaveBeenCalled();
    });

    it('should call preventDefault and closeModal when key is Esc', () => {
      const preventDefault = jest.fn();
      const closeModal = jest.spyOn(component, 'closeModal');
      const event = { key: 'Esc', preventDefault } as any;
      component.onModalKeydown(event);
      expect(preventDefault).toHaveBeenCalled();
      expect(closeModal).toHaveBeenCalled();
    });

    it('should do nothing if key is not Escape or Esc', () => {
      const preventDefault = jest.fn();
      const closeModal = jest.spyOn(component, 'closeModal');
      const event = { key: 'Enter', preventDefault } as any;
      component.onModalKeydown(event);
      expect(preventDefault).not.toHaveBeenCalled();
      expect(closeModal).not.toHaveBeenCalled();
    });
  });
});
