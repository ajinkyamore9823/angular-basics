import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { IntercomService } from 'common-lib';
import { FormsModule } from '@angular/forms';
import { JsonRowComponent } from './json-row.component';

describe('JsonRowComponent', () => {
  let component: JsonRowComponent;
  let fixture: ComponentFixture<JsonRowComponent>;

  beforeEach(() => {
    const intercomServiceStub = () => ({
      publish: (string, jsonObject) => ({})
    });
    TestBed.configureTestingModule({
      imports: [FormsModule],
      schemas: [NO_ERRORS_SCHEMA],
      declarations: [JsonRowComponent],
      providers: [{ provide: IntercomService, useFactory: intercomServiceStub }]
    });
    fixture = TestBed.createComponent(JsonRowComponent);
    component = fixture.componentInstance;
  });

  it('can load instance', () => {
    expect(component).toBeTruthy();
  });

  // describe('add', () => {
  //   it('makes expected calls', () => {
  //     const intercomServiceStub: IntercomService = fixture.debugElement.injector.get(
  //       IntercomService
  //     );
  //     spyOn(intercomServiceStub, 'publish').and.callThrough();
  //     component.add();
  //     expect(intercomServiceStub.publish).toHaveBeenCalled();
  //   });
  // });
});
