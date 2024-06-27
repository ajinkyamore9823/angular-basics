import { Component, OnInit, ViewChild } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { CertificateControllerService } from 'api-lib';
import { ErrorHandlingService, IntercomService, TOASTER_TYPES } from 'common-lib';
import { Subscription } from 'rxjs';

@Component({
  selector: 'lib-default-certificate',
  templateUrl: './default-certificate.component.html',
  styleUrls: ['./default-certificate.component.scss']
})
export class DefaultCertificateComponent implements OnInit {
  
  @ViewChild('elRootDrop') elRootDrop: any
  @ViewChild('elInterDrop') elInterDrop: any

  rootCertificateOption=[]
  selectedCertId: number ;
  defaultCertForm:FormGroup;
  intermediateCertificateOption=[];
  selectedInterCertId:number;
  selectedRootName: any;
  selectInterCnName: any;
  selectedCustomerSubscription: Subscription;
  constructor(
    public errorHandlingService: ErrorHandlingService,
    private intercom: IntercomService,
    private certificateService:CertificateControllerService
  ) { }

  ngOnInit(): void {
    this.defaultCertForm = new FormGroup({
      defaultCertificateName: new FormControl(null, [Validators.required,Validators.minLength(3), 
      Validators.maxLength(64),Validators.pattern(/^[a-zA-Z0-9-]+$/)]),
      defaultCA:new FormControl(null,[Validators.required,Validators.minLength(3), 
      Validators.maxLength(20),Validators.pattern(/^[a-zA-Z0-9-.]+$/)])

    })
    // this.getRootCertificate();
    // this.getInterMCertificate();
    this.selectedCustomerSubscription = this.intercom.getISub('selectedCustomer').subscribe(data => {
      this.getRootCertificate();
      this.getInterMCertificate();
    });
  }

  afterSelectingRootCert(event) {
    this.selectedRootName=''
    this.selectedRootName = event;
  
  }
  download(){
    
  }
  saveCertificate(){
    let selectedCustomer = JSON.parse(localStorage.getItem('selectedCustomer'));
    let payload={
      customerId:selectedCustomer.customerId,
      defaultCaPrefix:this.defaultCertForm.value.defaultCA,
      defaultCnName:this.defaultCertForm.value.defaultCertificateName,
      intermediateCnName:this.selectInterCnName,
      rootCnName: this.selectedRootName
    }
    this.certificateService.defaultCertificateUsingPOST(payload).subscribe((res)=>{
       if(res){
        this.intercom.showToaster('Genearted Successfully',`Default certificate generated successfully`,TOASTER_TYPES.SUCCESS);
        this.defaultCertForm.reset();
        this.elRootDrop.resetLabel();
        this.elInterDrop.resetLabel();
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
  afterSelectingIntrCert(event){
    this.selectInterCnName=''
    this.selectInterCnName=event

  }
  getRootCertificate(){
    this.rootCertificateOption=[]
    let selectedCustomer = JSON.parse(localStorage.getItem('selectedCustomer'));
    let certificate='root';
    this.certificateService.fetchCertificateNamesUsingGET(certificate,selectedCustomer.customerId).subscribe((res)=>{
      res.certificateNames.forEach((cert)=>{
        this.rootCertificateOption.push(cert)
      })
    });

  }
  getInterMCertificate(){
    let selectedCustomer = JSON.parse(localStorage.getItem('selectedCustomer'));
    let certificate='intermediate'
    this.certificateService.fetchCertificateNamesUsingGET(certificate,selectedCustomer.customerId).subscribe((res)=>{
      res.certificateNames.forEach((cert)=>{
        this.intermediateCertificateOption.push(cert)
      })
    });
  }
}
