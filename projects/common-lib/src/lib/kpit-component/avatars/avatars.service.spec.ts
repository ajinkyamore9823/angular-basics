import { TestBed } from '@angular/core/testing';
import { AvatarsService } from './avatars.service';

describe('AvatarsService', () => {
  let service: AvatarsService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(AvatarsService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  describe('avatarValue', () => {
    it('should return first letters of two words', () => {
      expect(service.avatarValue('John Doe', null)).toBe('JD');
    });

    it('should return first and last letter for more than two words', () => {
      expect(service.avatarValue('John Middle Doe', null)).toBe('JD');
    });

    it('should return single letter for single word', () => {
      expect(service.avatarValue('John', null)).toBe('J');
    });

    it('should return N/A for empty string', () => {
      expect(service.avatarValue('', null)).toBe('N/A');
    });

    it('should return N/A for null value', () => {
      expect(service.avatarValue(null, null)).toBe('N/A');
    });

    it('should return image tag when image URL is provided', () => {
      const result = service.avatarValue('John Doe', 'http://example.com/image.jpg');
      expect(result).toContain('<img class="avatar-service-img" src="http://example.com/image.jpg">');
    });
  });

  describe('avatarColor', () => {
    it('should return a color from defaultColors array', () => {
      const result = service.avatarColor('John Doe');
      expect(service.defaultColors).toContain(result);
    });

    it('should return first color for empty string', () => {
      const result = service.avatarColor('');
      expect(result).toBe(service.defaultColors[0]);
    });

    it('should return first color for null value', () => {
      const result = service.avatarColor(null);
      expect(result).toBe(service.defaultColors[0]);
    });

    it('should return consistent color for same input', () => {
      const color1 = service.avatarColor('John Doe');
      const color2 = service.avatarColor('John Doe');
      expect(color1).toBe(color2);
    });
  });

  describe('avatarDisplay', () => {
    it('should return inline-flex when image is not provided', () => {
      expect(service.avatarDisplay(null)).toBe('inline-flex');
      expect(service.avatarDisplay('')).toBe('inline-flex');
      expect(service.avatarDisplay(undefined)).toBe('inline-flex');
    });

    it('should return inline-block when image is provided', () => {
      expect(service.avatarDisplay('http://example.com/image.jpg')).toBe('inline-block');
    });
  });
});