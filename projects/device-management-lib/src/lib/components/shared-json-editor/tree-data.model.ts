export interface TreeData {
  Id?: number;
  Name?: string;
  propertyName?: string;
  value?: any;
  Description?: string;
  Children?: TreeData[];
  isObject?: boolean;
  nodeType?: string;
  filename?: string;
  type?: string;
  dataType?: string;
  isTop?: boolean,
  isMainNode?: boolean
}

export interface DialogData {
  Name: string;
  Description: string;
  Component: string;
  propertyName?: string;
  nodeType?: string;
  keyvalue?:string;
  objectKey?:string;
  selectedType?:string;
}
