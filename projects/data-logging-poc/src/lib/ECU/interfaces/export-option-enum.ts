export interface export_option {
    /** 
     * 
     * @param Define variable here 
     * 
     * */
   longName: string;
   description?: string;
   vehicleType: string;
   dbcFileName: string;
   modelId?: string;
 }

 export interface option{
    title:string,
    subTitle:string,
    icon:string,
    path:string
 }