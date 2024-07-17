import { Component, OnInit, ViewChild } from '@angular/core';
import { UntypedFormControl, UntypedFormGroup, Validators } from '@angular/forms';
import { CertificateControllerService } from 'api-lib';
import { ErrorHandlingService, IntercomService, TOASTER_TYPES } from 'common-lib';
import { Subscription } from 'rxjs';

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
    private certificateService:CertificateControllerService) { }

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
    this.certificateService.intermediateCertificateUsingPOST(payload).subscribe((res)=>{
       if(res){
        this.intercom.showToaster('Generated Successfully',`Intermediate certificate generated successfully`,TOASTER_TYPES.SUCCESS);
        this.intermediateCertForm.reset();
        this.elRootDrop.resetLabel();
      }
      }, (err) => {
        let title = "Certificate Name Already In Use"
        let desc = "Certificate with below Name or CA Prefix already in use."
        if (err.status === 400 && err.error.title === 'Certificate Name Already In Use') {
          this.intercom.showToaster(title, desc, TOASTER_TYPES.ERROR);
        } else {
          this.intercom.showToaster('Failed to generate Certificate', 'It was not possible at the moment. Please try again later.', TOASTER_TYPES.ERROR);
        }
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
