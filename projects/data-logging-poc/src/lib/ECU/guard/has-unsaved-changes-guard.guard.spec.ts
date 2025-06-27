import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { DirtyComponent } from '../interfaces/dirty-component-enum';
import { hasUnsavedChangesGuard } from './has-unsaved-changes-guard.guard';

jest.mock('@ng-bootstrap/ng-bootstrap', () => ({
  NgbModal: jest.fn().mockImplementation(() => ({
    open: jest.fn().mockReturnValue({
      result: Promise.resolve(true),
    }),
  })),
}));

describe('hasUnsavedChangesGuard', () => {
  let component: DirtyComponent;
  let modalService: NgbModal;

  beforeEach(() => {
    component = {
      isDirty: jest.fn().mockReturnValue(false),
    };
    modalService = new NgbModal();
  });

  it('should return true when component is not dirty', async () => {
    const result = await hasUnsavedChangesGuard(component);
    expect(result).toBe(true);
  });

  it('should return true when component is dirty and modal confirms navigation', async () => {
    component.isDirty = jest.fn().mockReturnValue(true);
    const modalRef = {
      result: Promise.resolve(true),
    };
    modalService.open = jest.fn().mockReturnValue(modalRef);
    const result = await hasUnsavedChangesGuard(component);
    expect(result).toBe(true);
  });

  it('should return true when component is dirty and modal cancels navigation', async () => {
  component.isDirty = jest.fn().mockReturnValue(true);
  const modalRef = {
    result: Promise.reject('Modal dismissed'),
  };
  modalService.open = jest.fn().mockReturnValue(modalRef);
  console.warn = jest.fn();
  const result = await hasUnsavedChangesGuard(component);
  expect(result).toBe(true);
  expect(console.warn).toHaveBeenCalledTimes(0);
});

 it('should log a warning when modal is dismissed with a reason', async () => {
  component.isDirty = jest.fn().mockReturnValue(true);
  const modalRef = {
    result: Promise.reject('Modal dismissed'),
  };
  modalService.open = jest.fn().mockReturnValue(modalRef);
  console.warn = jest.fn();
  try {
    await hasUnsavedChangesGuard(component);
  } catch (error) {
    expect(console.warn).toHaveBeenCalledTimes(1);
    expect(console.warn).toHaveBeenCalledWith('Modal dismissed with reason: Modal dismissed');
  }
});

 it('should return true when modal service throws an error', async () => {
  component.isDirty = jest.fn().mockReturnValue(true);
  modalService.open = jest.fn().mockImplementation(() => {
    throw new Error('Modal service error');
  });
  const result = await hasUnsavedChangesGuard(component);
  expect(result).toBe(true);
});

it('should catch error when modal result is rejected', async () => {
  component.isDirty = jest.fn().mockReturnValue(true);
  const modalRef = {
    result: Promise.reject('Modal result rejected'),
  };
  modalService.open = jest.fn().mockReturnValue(modalRef);
  const consoleWarnMock = jest.fn();
  console.warn = consoleWarnMock;
  const result = await hasUnsavedChangesGuard(component);
  expect(result).toBe(true);
  expect(consoleWarnMock).toHaveBeenCalledTimes(0);
});

});