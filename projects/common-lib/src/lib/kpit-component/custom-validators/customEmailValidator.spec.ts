import {CommonModule} from '@angular/common';
import {FormsModule, UntypedFormControl} from '@angular/forms';
import {async, ComponentFixture, ComponentFixtureAutoDetect, TestBed} from '@angular/core/testing';
import { emailValidator } from './customEmailValidator';

describe('emailValidator', () => {
    beforeEach(async(() => {
        TestBed.configureTestingModule({
        imports: [CommonModule, FormsModule],
        providers: [
            { provide: ComponentFixtureAutoDetect, useValue: true },
        ]
        }).compileComponents();
    }));

    it('should validate', (() => {
        expect(emailValidator({value: 'sdd@dd.t'} as UntypedFormControl)).toEqual(null);
        expect(emailValidator({value: null} as UntypedFormControl)).toEqual(null);
    }));

    it('should invalidate', (() => {
        expect(emailValidator({value: 'sdd@dd'} as UntypedFormControl)).toEqual({ invalidEmail: true });
    }));
});

