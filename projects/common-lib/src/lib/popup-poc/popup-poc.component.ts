import { AfterViewInit, Component, EventEmitter, Inject, INJECTOR, Input, OnInit, Output, SimpleChanges } from '@angular/core';
import { UntypedFormGroup,FormGroup } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { TOASTER_TYPES } from '../kpit-component/models/all.enum';
import { TranslateService } from '@ngx-translate/core';
import { Observable } from 'rxjs';
import { PaginationComponent } from '../pagination/pagination.component';


@Component({
 selector: 'app-popup-poc',
 templateUrl: './popup-poc.component.html',
 styleUrls: ['./popup-poc.component.scss']
})
export class PopupPocComponent implements OnInit, AfterViewInit {
 @Input() show: boolean;
 @Input() title: string;
 @Input() showInput: boolean;
 @Input () showTab
 @Input() approval:boolean
 errorText:string = ''
 reason: string = '';
 @Input() progressTitle: string;
 @Input() description: string = ''; 
 @Input() editedDate: string = '';
 @Input() editedBy: string = '';
 @Input() showLoading = false;
 @Input() showLExecuteCommand = false;
 @Input() showCompleted: false;
 @Input() type: TOASTER_TYPES;
 @Input () tableData
 @Input () statusCounts
 @Input() fileName = '';
 @Output() OnSelectionDone: EventEmitter < any > = new EventEmitter();
 timerNumber;
 progressPercent = 0;
 infiniteLoading = false;
 selectedTab:string
 rejectedReason= `Reject the previous campaign for the following devices as their current calibration version is greater.`
 disAllowedReason= `Disallowing the following devices as the current campaign's calibration version is lower than the previous version.`
 executeCommandFormGroup: FormGroup;
 userType = "EXTERNAL";
 executeCommandData = {
   hardwareComponent: '',
   command: '',
   id: null
 };
 tableViewData=[]
activeTab:string
 PAGES = 1;
  PER_PAGE = 5;
  CURR_PAGE = 1;
  showStatusTable:boolean=false

 /*
   // jscpd:ignore-start
 */
 showConfirm = false;
 hardwareComponents = ['HC1', 'HC2', 'HC3'];
 displayedColumns: string[] = ['Device Serial', 'Package Version', 'Status'];
 countdownValue: string | null = null;
 constructor(
   public dialogRef: MatDialogRef <PopupPocComponent> ,
   @Inject(MAT_DIALOG_DATA) public data: any,
   private translate:TranslateService
 ) {

  //  let userSelectedLanguage:any = localStorage.getItem('selectedUserLanguage');
  //  userSelectedLanguage = JSON.parse(userSelectedLanguage);
  //  if (userSelectedLanguage) {
  //    this.translate.use(userSelectedLanguage?.code);
  //  }else{
  //    this.translate.use('en');
  //  }

   this.show = data.show || false;
   this.tableData=data.tableData || ""
   this.showTab=data.showTab
   this.statusCounts=data.statusCounts || ""
   this.title = data.title || '';
   this.description = data.description || '';
   this.editedDate=data.editedDate || "",
   this.editedBy=data.editedBy || "",
   this.progressTitle = data.progressTitle || '';
   this.showLoading = data.showLoading || false;
   this.showCompleted = data.showCompleted || false;
   this.showLExecuteCommand = data.showLExecuteCommand || false;
   this.fileName = data.fileName || '';
   this.approval=data.approval || false
   this.type = data.type || TOASTER_TYPES.SUCCESS;
   if (this.type === TOASTER_TYPES.LOADING) {
     this.showLoading = true;
     this.infiniteLoading = false;
     this.progressPercent = data.progressPercent || -1;
   }
   if (this.type === TOASTER_TYPES.EXECUTE_COMMAND) {
     this.showLExecuteCommand = true;
     this.executeCommandData = data.executeCommandData
   }
   if(this.data.showConfirm === true){
     this.showConfirm = true;
   }else{
     this.showConfirm = false;
   }
 }

 onCloseInformation(){
  this.dialogRef.close({ok:true});
 }


 ngOnInit(): void {
  if (this.data.countdown$) {
    this.data.countdown$.subscribe((val: string) => {
      this.countdownValue = val;
      console.log('Countdown value:', val);
    });
  }

  const rejectedStatus='REJECTED'
  //  this.translate.instant('COMMON.SUCCESS');  
   if(this.type === TOASTER_TYPES.LOADING){
     this.timerNumber = this.generateRangeWithInterval(0,85,35);
   }else if(this.type === TOASTER_TYPES.LOADING_COMPLETE){
     this.timerNumber = this.generateRangeWithInterval(85,100,34);
   }
   let userData = localStorage.getItem('userData');
   if(userData !== undefined && userData !== null){
    this.userType = JSON.parse(userData)?.userType || 'EXTERNAL';
   }

   if(this.data.tableData){
    this.activeTab=this.showTab[0];
     this.tableViewData = PaginationComponent.processPages(this.data.tableData , this.PAGES, this.PER_PAGE);
    this.PAGES = this.tableViewData.length;
    this.afterTabSelected(rejectedStatus)
   }
 }

     

 ngAfterViewInit() {
 }

 onCancleClicked(forLogout=false) {
   this.show = false;
   if(forLogout){
    this.dialogRef.close({data:'logout'});
    return;
   }
   this.dialogRef.close(null);
 }

 onDone() {
   this.dialogRef.close({});
   this.OnSelectionDone.emit();
 }

onSave(description){
  this.dialogRef.close({'releaseNote': description});
}

 onClose() {
   this.dialogRef.close({});
 }
 onconfirmClicked(){
  if(this.data.showInput){
    if (this.reason == undefined || !this.reason?.length) {
  this.errorText = 'Reason is required';
  return;
}
  this.dialogRef.close({ confirmed: true, reason: this.reason, data: this.data });
  this.OnSelectionDone.emit();
  return;
}
   this.dialogRef.close({data: "success"});
   this.OnSelectionDone.emit();
 }

 onapproveClicked(){
  this.dialogRef.close({data: "success"});
 }

 serverCall() {
   const container = $('#disabledBackgroundContainer');
   const progressBar = $('#progressBar');
   const duration = 100;
   let currentProgess = 0;
   const steps = 10;

   progressBar.attr('max', duration);
   progressBar.attr('value', 30);
   container.css('display', 'block');
   if (this.progressPercent == -1) {
     const timer = setInterval(function () {
       currentProgess += steps;
       progressBar.attr('value', currentProgess);

       if (currentProgess >= duration) {
         clearInterval(timer);
       }
     }, 1000);
   } else {
     progressBar.attr('value', this.progressPercent);
   }
 }

 limitTextarea(event: Event, maxLength: number) {
  const target = event.target as HTMLTextAreaElement;
  if (target.value.length > maxLength) {
    this.errorText = `Maximum ${maxLength} characters allowed.`;
    target.value = target.value.slice(0, maxLength);
    this.reason = target.value;
  } else {
    this.errorText = '';
    this.reason = target.value;
  }


}
 generateRangeWithInterval(start: number, end: number, intervalMs: number): Observable<number> {
   if (start > end) {
     throw new Error('Start number should be less than or equal to end number');
   }
   // Create an observable that emits numbers at the specified interval
   return new Observable<number>(subscriber => {
     let current = start;
     // Create an interval observable
     const intervalId = setInterval(() => {
       if (current > end) {
         clearInterval(intervalId);
         subscriber.complete();
       } else {
         subscriber.next(current++);
       }
     }, intervalMs);

     // Clean up interval on unsubscribe
     return () => {
       clearInterval(intervalId);
       console.log('Interval cleared');
     };
   });
 }


 afterTabSelected(event){
  this.selectedTab =event.split(' ')[0].toUpperCase()
  const filteredData = this.data.tableData .filter(item => item['Status'] === this.selectedTab);
  this.tableViewData = PaginationComponent.processPages(filteredData , this.PAGES, this.PER_PAGE);
    this.CURR_PAGE = 1;
    this.PAGES = this.tableViewData.length;
 }


 afterPageSelected(event){

  this.CURR_PAGE = event;
 }

}

