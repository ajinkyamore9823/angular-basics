//import { AuthenticationService } from '../authentication/authentication.service';
import { RouterTestingModule } from '@angular/router/testing';
import { BrowserModule, By } from '@angular/platform-browser';
import { ReactiveFormsModule } from '@angular/forms';
import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { AuthScreensLayoutComponent } from './auth-screens-layout.component';
import { DebugElement } from '@angular/core';
//import { MatInputModule , MatProgressSpinnerModule, MatIconModule} from '@angular/material';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { CommonLibModule } from 'common-lib';
import { HttpClientTestingModule } from '@angular/common/http/testing';


describe('AuthScreensLayoutComponent', () => {
    let component: AuthScreensLayoutComponent;
    let fixture: ComponentFixture<AuthScreensLayoutComponent>;
    let debugEl: DebugElement;

    beforeEach(async(() => {
        TestBed.configureTestingModule({
        declarations: [ AuthScreensLayoutComponent ],
        imports: [
            BrowserModule,
            RouterTestingModule,
            CommonLibModule,
            HttpClientTestingModule
        ]
        })
        .compileComponents();
    }));

    beforeEach(() => {
        fixture = TestBed.createComponent(AuthScreensLayoutComponent);
        component = fixture.componentInstance;
        debugEl = fixture.debugElement;
        fixture.detectChanges();
    });

    it('should create', () => {
        expect(component).toBeTruthy();
    });
});
