import {CommonModule} from '@angular/common';
import {FormsModule, FormControl} from '@angular/forms';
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
        expect(emailValidator({value: 'sdd@dd.t'} as FormControl)).toEqual(null);
        expect(emailValidator({value: null} as FormControl)).toEqual(null);
    }));

    it('should invalidate', (() => {
        expect(emailValidator({value: 'sdd@dd'} as FormControl)).toEqual({ invalidEmail: true });
    }));
});

