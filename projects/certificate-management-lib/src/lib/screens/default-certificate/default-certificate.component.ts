import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { CertificateControllerService } from 'api-lib';
import { ErrorHandlingService, IntercomService, TOASTER_TYPES } from 'common-lib';
import { Subscription } from 'rxjs';

@Component({
  selector: 'lib-default-certificate',
  templateUrl: './default-certificate.component.html',
  styleUrls: ['./default-certificate.component.scss']
})
export class DefaultCertificateComponent implements OnInit {
  rootCertificateOption=[]
  selectedCertId: number ;
  defaultCertForm:FormGroup;
  intermediateCertificateOption=[];
  selectedInterCertId:number;
  selectedRootName: any;
  selectInterCnName: any;
  selectedCustomerSubscription: Subscription;
  intermediateValue: any;
  constructor(
    public errorHandlingService: ErrorHandlingService,private dialog: MatDialog,
    private intercom: IntercomService,
    private router: Router,private certificateService:CertificateControllerService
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
    });
  }

  afterSelectingRootCert(event) {
    console.log("Event Object:", event);
    this.selectedRootName=''
    this.selectedRootName = event;
    this.intermediateValue=''
    this.getInterMCertificate( this.selectedRootName);
  
  }
  download(){
    
  }
  saveCertificate(){
    let selectedCustomer = JSON.parse(localStorage.getItem('selectedCustomer'));
    console.log('defaultCertForm',this.defaultCertForm.value)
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
       }
    },(err)=>{
      this.intercom.showToaster('Failed to generate file', 'It was not possible at the moment. Please try again later.', TOASTER_TYPES.ERROR);
    })
    
  }
  afterSelectingIntrCert(event){
    this.selectInterCnName=''
    this.selectInterCnName=event;
    this.intermediateValue=event;

  }
  getRootCertificate(){
    this.rootCertificateOption=[]
    let selectedCustomer = JSON.parse(localStorage.getItem('selectedCustomer'));
    let certificate='root';
    this.certificateService.fetchCertificateNamesUsingGET(certificate,selectedCustomer.customerId).subscribe((res)=>{
      console.log('response of root=>',res);
      res.certificateNames.forEach((cert)=>{
        this.rootCertificateOption.push(cert)
      })
      console.log('this.certificateNameOption=>',this.rootCertificateOption);
    })

  }
  getInterMCertificate(selectedRootName){
    this.intermediateCertificateOption=[];
    let selectedCustomer = JSON.parse(localStorage.getItem('selectedCustomer'));
    let certificate='intermediate'
    this.certificateService.fetchCertificateNamesUsingGET(certificate,selectedCustomer.customerId,selectedRootName).subscribe((res)=>{
      console.log('response of default=>',res);
      res.certificateNames.forEach((cert)=>{
        this.intermediateCertificateOption.push(cert)
      })
      console.log('this.certificateNameOption=>',this.intermediateCertificateOption);
    })
  }
}
