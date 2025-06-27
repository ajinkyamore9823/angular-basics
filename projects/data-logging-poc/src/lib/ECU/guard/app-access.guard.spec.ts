jest.mock('@ng-bootstrap/ng-bootstrap', () => {
  return {
    NgbModal: jest.fn().mockImplementation(() => ({
      open: jest.fn().mockReturnValue({
        result: Promise.resolve(),
      }),
    })),
  };
});

jest.mock('@angular/core', () => ({
  ...jest.requireActual('@angular/core'),
  inject: jest.fn(),
}));

import {TestBed } from '@angular/core/testing';
import { AppAccessGuard } from './app-access.guard';
import { StorageService } from '../services/storage.service';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';



describe('AppAccessGuard', () => {
  let guard: AppAccessGuard;
  let storageService: StorageService;
  let ngbModal: NgbModal;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      providers: [
        {
          provide: StorageService,
          useValue: {
            getUserDetailsFromLocalStorage: jest.fn(),
          },
        },
        {
          provide: NgbModal,
          useValue: {
            open: jest.fn().mockReturnValue({
              result: Promise.resolve(),
            }),
          },
        },
      ],
    });
    storageService = TestBed.inject(StorageService);
    ngbModal = TestBed.inject(NgbModal);
    guard = new AppAccessGuard(storageService);
    console.log(ngbModal);
  });

  it('should create', () => {
    expect(guard).toBeTruthy();
  });

  describe('validateApplicationAccess', () => {
    it('should return true if user has access to ECU Editor', () => {
      const userData = {
        menuGroups: [
          {
            groupName: 'Data Logging',
            menuItems: [
              {
                menuName: 'ECU Editor',
              },
            ],
          },
        ],
      };
      jest
        .spyOn(storageService, 'getUserDetailsFromLocalStorage')
        .mockReturnValue(userData);
      guard.userData = userData;
      expect(guard.validateApplicationAccess()).toBe(true);
    });

    it('should return false if user does not have access to ECU Editor', () => {
      const userData = {
        menuGroups: [
          {
            groupName: 'Data Logging',
            menuItems: [
              {
                menuName: 'Other Menu',
              },
            ],
          },
        ],
      };
      jest
        .spyOn(storageService, 'getUserDetailsFromLocalStorage')
        .mockReturnValue(userData);
      guard.userData = userData;
      expect(guard.validateApplicationAccess()).toBe(false);
    });
  });

  describe('canActivate', () => {
    it('should return true if user is authorized', async () => {
      const userData = {
        menuGroups: [
          {
            groupName: 'Data Logging',
            menuItems: [
              {
                menuName: 'ECU Editor',
              },
            ],
          },
        ],
      };
      jest
        .spyOn(storageService, 'getUserDetailsFromLocalStorage')
        .mockReturnValue(userData);
      guard.userData = userData;
      expect(await guard.canActivate()).toBe(true);
    });
  });

  describe('navTo', () => {
    it('should navigate to login page', () => {
      Object.defineProperties(window, {
        location: {
          value: {
            replace: jest.fn(),
          },
          configurable: true,
        },
      });
      const replaceSpy = jest.spyOn(window.location, 'replace');
      guard.navTo();
      expect(replaceSpy).toHaveBeenCalledTimes(1);
      expect(replaceSpy).toHaveBeenCalledWith(
        expect.stringContaining('/#/auth/login'),
      );
      replaceSpy.mockRestore();
    });
  });
});

describe('canActivate', () => {
  let storageService: StorageService;
  let guard: AppAccessGuard;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      providers: [StorageService, AppAccessGuard],
    });
  });

  beforeEach(() => {
    storageService = TestBed.inject(StorageService);
    guard = TestBed.inject(AppAccessGuard);
  });

  it('should open modal and call navTo if user is unauthorized', async () => {
    // Arrange: user is unauthorized
    const userData = {
      menuGroups: [
        {
          groupName: 'Data Logging',
          menuItems: [
            { menuName: 'Other Menu' },
          ],
        },
      ],
    };
    jest
      .spyOn(storageService, 'getUserDetailsFromLocalStorage')
      .mockReturnValue(userData);
    guard.userData = userData;

    // navTo is a real method, so spy on it
    const navToSpy = jest.spyOn(guard, 'navTo').mockImplementation();

    // Act
    const result = await guard.canActivate();

    // Assert
    // The open method is mocked globally, so you don't need to spy on it here
    expect(navToSpy).toHaveBeenCalled();
    expect(result).toBe(false);

    navToSpy.mockRestore();
  });
});



