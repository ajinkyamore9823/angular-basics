import { ComponentFixture, TestBed } from "@angular/core/testing";
import { NO_ERRORS_SCHEMA } from "@angular/core";
import { UploadFileService } from "./upload-file.service";
import { SnackBarService } from "../services/snack-bar.service";
import { UploadFileComponent } from "./upload-file.component";

describe("UploadFileComponent", () => {
  let component: UploadFileComponent;
  let fixture: ComponentFixture<UploadFileComponent>;

  beforeEach(() => {
    const uploadFileServiceStub = () => ({
      uploadFile: (value, fileToUpload) => ({ subscribe: f => f({}) })
    });
    const snackBarServiceStub = () => ({
      openSnackBar: (string, string1) => ({})
    });
    TestBed.configureTestingModule({
      schemas: [NO_ERRORS_SCHEMA],
      declarations: [UploadFileComponent],
      providers: [
        { provide: UploadFileService, useFactory: uploadFileServiceStub },
        { provide: SnackBarService, useFactory: snackBarServiceStub }
      ]
    });
    fixture = TestBed.createComponent(UploadFileComponent);
    component = fixture.componentInstance;
  });

  it("can load instance", () => {
    expect(component).toBeTruthy();
  });

  it(`succesMessage has default value`, () => {
    expect(component.succesMessage).toEqual(
      `<strong>File Ready to Upload!<strong>`
    );
  });

  it(`uploadingInProgress has default value`, () => {
    expect(component.uploadingInProgress).toEqual(false);
  });

  it(`files has default value`, () => {
    expect(component.files).toEqual([]);
  });

  it(`isInvalidFormat has default value`, () => {
    expect(component.isInvalidFormat).toEqual(false);
  });

  describe("discard", () => {
    it("makes expected calls", () => {
      spyOn(component, "refresh").and.callThrough();
      component.discard();
      expect(component.refresh).toHaveBeenCalled();
    });
  });

  it('ngOnInit', () => {
    spyOn(component, 'ngOnInit').and.callThrough();
    component.ngOnInit();
    expect(component.ngOnInit).toHaveBeenCalled();
  });

  // it('ngOnChanges', () => {
  //   spyOn(component, 'ngOnChanges').and.callThrough();
  //   component.ngOnChanges();
  //   expect(component.ngOnChanges).toHaveBeenCalled();
  // });

  // it('onLinkClick', () => {
  //   spyOn(component, 'onLinkClick').and.callThrough();
  //   component.onLinkClick();
  //   expect(component.onLinkClick).toHaveBeenCalled();
  // });

  // it('onFileChange', () => {
  //   spyOn(component, 'onFileChange').and.callThrough();
  //   component.onFileChange('','')
  //   expect(component.onFileChange).toHaveBeenCalled();
  // });
});
