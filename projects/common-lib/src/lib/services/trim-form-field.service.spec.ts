import { TestBed } from '@angular/core/testing';
import { UntypedFormGroup, UntypedFormControl } from '@angular/forms';
import { TrimFormFieldService } from './trim-form-field.service';

describe('TrimFormFieldService', () => {
  let service: TrimFormFieldService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [TrimFormFieldService]
    });

    service = TestBed.inject(TrimFormFieldService);
  });

  it('should trim form field values', async () => {
    const formData = {
      name: '  John Doe  ',
      email: '  john@example.com  ',
      age: 30
    };

    const formGroup = new UntypedFormGroup({
      name: new UntypedFormControl(''),
      email: new UntypedFormControl(''),
      age: new UntypedFormControl('')
    });

    await service.trimFormField(formData, formGroup);

    expect(formData.name).toBe('John Doe');
    expect(formData.email).toBe('john@example.com');
    expect(formData.age).toBe(30);

    expect(formGroup.get('name').value).toBe('John Doe');
    expect(formGroup.get('email').value).toBe('john@example.com');
    expect(formGroup.get('age').value).toBe('');
  });

  it('should trim form field values within child form group', async () => {
    const formData = {
      name: '  John Doe  ',
      email: '  john@example.com  '
    };

    const formGroup = new UntypedFormGroup({
      personalInfo: new UntypedFormGroup({
        name: new UntypedFormControl(''),
        email: new UntypedFormControl('')
      })
    });

    await service.trimFormField(formData, formGroup, 'personalInfo');

    expect(formData.name).toBe('John Doe');
    expect(formData.email).toBe('john@example.com');

    expect(formGroup.get('personalInfo.name').value).toBe('John Doe');
    expect(formGroup.get('personalInfo.email').value).toBe('john@example.com');
  });

  it('should not trim non-string form field values', async () => {
    const formData = {
      age: 30,
      isStudent: true
    };

    const formGroup = new UntypedFormGroup({
      age: new UntypedFormControl(''),
      isStudent: new UntypedFormControl('')
    });

    await service.trimFormField(formData, formGroup);

    expect(formData.age).toBe(30);
    expect(formData.isStudent).toBe(true);

    expect(formGroup.get('age').value).toBe('');
    expect(formGroup.get('isStudent').value).toBe('');
  });
});
