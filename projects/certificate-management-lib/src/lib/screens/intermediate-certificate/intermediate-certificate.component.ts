import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { CertificateControllerService } from 'api-lib';
import { ErrorHandlingService, IntercomService, TOASTER_TYPES } from 'common-lib';
import { Subscription } from 'rxjs';

@Component({
  selector: 'lib-intermediate-certificate',
  templateUrl: './intermediate-certificate.component.html',
  styleUrls: ['./intermediate-certificate.component.scss']
})
export class IntermediateCertificateComponent implements OnInit {
  
  certificateOption = [
  ];
  selectedCertName: any;
  intermediateCertForm:FormGroup;
  selectedCustomerSubscription: Subscription;
  constructor(
    public errorHandlingService: ErrorHandlingService, private intercom: IntercomService,
    private certificateService:CertificateControllerService) { }

  ngOnInit(): void {
    this.intermediateCertForm = new FormGroup({
      certificateName: new FormControl(null, [Validators.required,Validators.minLength(3), 
      Validators.maxLength(64),Validators.pattern(/^[a-zA-Z0-9-]+$/)]),
      intermediateCA:new FormControl(null,[Validators.required,Validators.minLength(3), 
      Validators.maxLength(20),Validators.pattern(/^[a-zA-Z0-9-.]+$/)])
    })
    this.selectedCustomerSubscription = this.intercom.getISub('selectedCustomer').subscribe(data => {
      this.getRootCertificate()
    });
  }
 
  afterSelectingCertificate(event) {
    console.log("Event Object:", event);
    this.selectedCertName = event;
  }
  download(){
    let selectedCustomer = JSON.parse(localStorage.getItem('selectedCustomer'));
    console.log('defaultCertForm',this.intermediateCertForm.value)
    let payload:any={
      customerId:selectedCustomer.customerId,
      intermediateCaPrefix:this.intermediateCertForm.value.intermediateCA,
      intermediateCnName:this.intermediateCertForm.value.certificateName,
      rootCnName:this.selectedCertName,

    }
    this.certificateService.intermediateCertificateUsingPOST(payload).subscribe((res)=>{
       if(res){
        this.intercom.showToaster('Genearted Successfully',`Intermediate certificate generated successfully`,TOASTER_TYPES.SUCCESS);
       }
    },(err)=>{
      this.intercom.showToaster('Failed to generate file', 'It was not possible at the moment. Please try again later.', TOASTER_TYPES.ERROR);
    })
  }
  saveCertificate(){
    
  }
  getRootCertificate(){
    let certificate='root';
    let selectedCustomer = JSON.parse(localStorage.getItem('selectedCustomer'));
    this.certificateService.fetchCertificateNamesUsingGET(certificate,selectedCustomer.customerId).subscribe((certDetails:any)=>{
      console.log('response is here',certDetails);
      certDetails.certificateNames.map((name)=>{
      console.log('names',name)
      this.certificateOption.push(name)
      })
    })
  }
}
