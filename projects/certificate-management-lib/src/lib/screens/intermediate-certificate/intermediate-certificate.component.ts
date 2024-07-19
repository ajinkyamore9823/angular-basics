import { Component, OnInit, ViewChild } from '@angular/core';
import { UntypedFormControl, UntypedFormGroup, Validators } from '@angular/forms';
import { CertificateControllerService } from 'api-lib';
import { ErrorHandlingService, IntercomService } from 'common-lib';
import { NgxSpinnerService } from 'ngx-spinner';
import { Subscription } from 'rxjs';
import { SuccessPopupComponent } from '../../popups/success-popup/success-popup.component';
import { MatDialog } from '@angular/material/dialog';
import { ErrorPopupComponent } from '../../popups/error-popup/error-popup.component';
import { TranslateService } from '@ngx-translate/core';

@Component({
  selector: 'lib-intermediate-certificate',
  templateUrl: './intermediate-certificate.component.html',
  styleUrls: ['./intermediate-certificate.component.scss']
})
export class IntermediateCertificateComponent implements OnInit {
  
  @ViewChild('elRootDrop') elRootDrop: any
  certificateOption = [];
  selectedCertName: any;
  intermediateCertForm:UntypedFormGroup;
  selectedCustomerSubscription: Subscription;
  constructor(
    public errorHandlingService: ErrorHandlingService, 
    private intercom: IntercomService,
    private spinnerService: NgxSpinnerService,
    private certificateService:CertificateControllerService,
    private dialog: MatDialog,
    private translateService:TranslateService
  ) { }

  ngOnInit(): void {
    this.intermediateCertForm = new UntypedFormGroup({
      certificateName: new UntypedFormControl(null, [Validators.required,Validators.minLength(3), 
      Validators.maxLength(64),Validators.pattern(/^[a-zA-Z0-9-]+$/)]),
      intermediateCA:new UntypedFormControl(null,[Validators.required,Validators.minLength(3), 
      Validators.maxLength(20),Validators.pattern(/^[a-zA-Z0-9-.]+$/)])
    })
    this.selectedCustomerSubscription = this.intercom.getISub('selectedCustomer').subscribe(data => {
      this.getRootCertificate()
    });
  }
 
  afterSelectingCertificate(event) {
    this.selectedCertName = event;
  }
  download(){
    let selectedCustomer = JSON.parse(localStorage.getItem('selectedCustomer'));
    let payload:any={
      customerId:selectedCustomer.customerId,
      intermediateCaPrefix:this.intermediateCertForm.value.intermediateCA,
      intermediateCnName:this.intermediateCertForm.value.certificateName,
      rootCnName:this.selectedCertName,

    }
    this.spinnerService.show();
    this.certificateService.intermediateCertificateUsingPOST(payload).subscribe((res)=>{
       if(res){
        const dialogRef = this.dialog.open(SuccessPopupComponent, {
          data: {
            action: 'intermediate'
          },
          backdropClass: "blur-background"
        });
        this.intermediateCertForm.reset();
        this.elRootDrop.resetLabel();
        this.spinnerService.hide();
      }
      }, (err) => {
        this.spinnerService.hide();
        const errorMsg = this.translateService.instant('CERTIFICATE_MANAGEMENT.FAILED_TO_GENERATE_CERTIFICATE');
        const dialogRef = this.dialog.open(ErrorPopupComponent, {
          data: {
            title: errorMsg,
            desc : err.error.detail
          },
          backdropClass: "blur-background"
        });
      }
  )
  }

  getRootCertificate(){
    let certificate='root';
    let selectedCustomer = JSON.parse(localStorage.getItem('selectedCustomer'));
    this.certificateService.fetchCertificateNamesUsingGET(certificate,selectedCustomer.customerId).subscribe((certDetails:any)=>{
      certDetails.certificateNames.map((name)=>{
      this.certificateOption.push(name)
      })
    })
  }
}
