import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { CertificateControllerService } from 'api-lib';
import { MatDialog } from '@angular/material/dialog';
import { IntercomService,TOASTER_TYPES } from 'common-lib';
import { Subscription } from 'rxjs';
@Component({
  selector: 'lib-download-certificate',
  templateUrl: './download-certificate.component.html',
  styleUrls: ['./download-certificate.component.scss']
})
export class DownloadCertificateComponent implements OnInit {
  mainContentOptions = {
    tabs: ['Get Certificate']
  };
  activeSlide = 'Get Certificate';
  certificateOption = ['Root' , 'Intermediate', 'Default'];
  selectedCertType: any ;
  selectedCerName: any ;
  isDisabled=true
  contentOptions = {
    
    tab: ['Get Certificate'],
  };
  downloadCertificateForm:FormGroup;
  certificateNameOption=[];
  certName:any;
  selectedCustomerSubscription: Subscription;
  constructor(private route: ActivatedRoute,private dialog: MatDialog,
    private intercom: IntercomService,
    private router: Router,private certificateService:CertificateControllerService) { }

  ngOnInit(): void {
    this.downloadCertificateForm = new FormGroup({

    })
    this.selectedCustomerSubscription = this.intercom.getISub('selectedCustomer').subscribe(data => {
   
    });
  }
 getCertificateName(){
  let selectedCustomer = JSON.parse(localStorage.getItem('selectedCustomer'));
  console.log('selected customer',selectedCustomer,selectedCustomer.customerId);
  this.certificateNameOption=[];
  this.certificateService.fetchCertificateNamesUsingGET(this.selectedCertType,selectedCustomer.customerId).subscribe((res)=>{
    console.log('response=>',res);
    res.certificateNames.forEach((cert)=>{
      this.certificateNameOption.push(cert)
    })
    console.log('this.certificateNameOption=>',this.certificateNameOption);
  })
 }
  afterSelectingCertificate(event) {
    console.log("Event Object:", event);
    this.isDisabled=true;
    this.selectedCerName='';
    this.certName='';
    this.selectedCertType = event
    this.getCertificateName()
  
  
  }
  afterSelectingCertificateName(event){
    this.selectedCerName=event;
    this.certName=event
    this.isDisabled=false;
  }
  download(){
    console.log('download');
    this.certificateService.downloadCertificateByNameUsingGET(this.selectedCerName).subscribe((res)=>{
      console.log('res',res);
      if(res){
        this.intercom.showToaster('Downloaded Successfully',`Download certificate downloaded successfully`,TOASTER_TYPES.SUCCESS);
        
      }
    },(err:any)=>{
      this.intercom.showToaster('Failed to download file', 'It was not possible to download this file at the moment. Please try again later.', TOASTER_TYPES.ERROR);
    })
  }
  saveCertificate(){
  console.log('hello')
  }
}
