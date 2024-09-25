import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EpsUploadDataComponent } from './eps-upload-data.component';
import { RouterTestingModule } from '@angular/router/testing';
import { ActivatedRoute, Router } from '@angular/router';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { HttpClientModule } from '@angular/common/http';
import { FormBuilder, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatSnackBar } from '@angular/material/snack-bar';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { ErrorHandlingService, IntercomService } from 'common-lib';
import { EpsDataService } from '../../service/eps-data.service';
import { throwError } from 'rxjs';

describe('EpsUploadDataComponent', () => {
  let component: EpsUploadDataComponent;
  let fixture: ComponentFixture<EpsUploadDataComponent>;
  const mockEps = {
    dataSet: JSON.stringify({title:'Mock EPS' , id:1, vehicle_id:'1'})
  }
  beforeEach(async () => {
    const routeStub = ()=>({
      queryParams:{ subscribe: f=>f(mockEps)}
    });
    const routerStub = ()=>({
      navigateByUrl : ()=>({})
    })
    const matDialogStub = () => ({
      open: ()=>({ afterClosed : ()=>({ subscribe: f=>f({data:"success"})})})
    });
    const epsDataServiceStub = () => ({
      uploadFiles:(filesToUpload, vehicleId, title) => ({ subscribe: (callback) => callback({status :'Vehicle Already Exists'}) }),
      updateTitle:(oldTitle,title) => ({subscribe: f=>f({})})
    });
    const intercomStub = () => ({
      showToaster: () => ({})
    })

    TestBed.configureTestingModule({
      declarations: [ EpsUploadDataComponent ],
      imports: [RouterTestingModule,MatDialogModule,HttpClientModule,ReactiveFormsModule,TranslateModule.forRoot()],
      providers: [
        { provide:ActivatedRoute, useFactory : routeStub},
        { provide:Router, useFactory : routerStub},
        { provide:MatDialog , useFactory: matDialogStub},
        { provide:IntercomService , useFactory: intercomStub},
        { provide:EpsDataService, useFactory:epsDataServiceStub },
        FormBuilder,
        ErrorHandlingService,MatSnackBar ,TranslateService ,
      ]
    });
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(EpsUploadDataComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
    component.uploadForm = new FormGroup({
      title: new FormControl('', Validators.required),
      vehicleId: new FormControl('')
    })
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('Should handle ngOnInit method',()=>{
    component.ngOnInit();
  });

  it('Should handle afterTabSelected method call',()=>{
    component.afterTabSelected('eps');
  })

  it('Should handle submitCall method call when uploadForm is invalid',()=>{
    const intercom:IntercomService =  fixture.debugElement.injector.get(IntercomService);
    spyOn(intercom,'showToaster');
    component.uploadForm.setValue({title:'',vehicleId:''});
    component.submitCall();
    expect(intercom.showToaster).toHaveBeenCalled();
  });

  it('Should handle submitCall method call when uploadForm is valid',()=>{
    const intercom:IntercomService =  fixture.debugElement.injector.get(IntercomService);
    spyOn(intercom,'showToaster');
    component.uploadForm.setValue({title:'EPS',vehicleId:'123'});
    component.filesToUpload=true;
    component.submitCall();
    expect(intercom.showToaster).toHaveBeenCalled();
  });

  it('Should handle uploadFiles error',()=>{
    component.filesToUpload=true;
    const epsDataService:EpsDataService =  fixture.debugElement.injector.get(EpsDataService);
    spyOn(epsDataService,'uploadFiles').and.returnValue(throwError('error'));
    component.uploadForm.setValue({title:'EPS',vehicleId:'123'});
    component.submitCall();
  });

  it('Should handle filesToUpload toaster',()=>{
    component.filesToUpload=false;
    component.uploadForm.setValue({title:'EPS',vehicleId:'123'});
    const intercom:IntercomService =  fixture.debugElement.injector.get(IntercomService);
    spyOn(intercom,'showToaster');
    component.submitCall();
    expect(intercom.showToaster).toHaveBeenCalled();
  });

  it('Should handle onCancelClick method call',()=>{
    const router:Router =  fixture.debugElement.injector.get(Router);
    spyOn(router,'navigateByUrl');
    component.onCancelClick();
    expect(router.navigateByUrl).toHaveBeenCalled();
  });

  it('Should handle filesChanged method call',()=>{
    component.filesChanged({file:{}});
    expect(component.filesToUpload).toEqual({});
  });

  it('Should show uploadForm invalid title toaster',()=>{
    const intercom:IntercomService =  fixture.debugElement.injector.get(IntercomService);
    spyOn(intercom,'showToaster');
    component.uploadForm.setValue({title:'',vehicleId:'123'});
    component.updateCall();
    expect(intercom.showToaster).toHaveBeenCalled();
  });

  it('Should handle updateCall if uploadForm is valid',()=>{
    const dialog:MatDialog =  fixture.debugElement.injector.get(MatDialog);
    spyOn(dialog,'open').and.callThrough();
    component.uploadForm.setValue({title:'Eps',vehicleId:'123'});
    component.updateCall();
    expect(dialog.open).toHaveBeenCalled();
  });

  it('Should handle updateTitle error',()=>{
    const dialog:MatDialog =  fixture.debugElement.injector.get(MatDialog);
    spyOn(dialog,'open').and.callThrough();
    const epsDataService:EpsDataService =  fixture.debugElement.injector.get(EpsDataService);
    spyOn(epsDataService,'updateTitle').and.returnValue(throwError('error'));
    component.uploadForm.setValue({title:'Eps',vehicleId:'123'});
    component.updateCall();
  })

});
