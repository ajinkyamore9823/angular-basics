export interface ChargingSessionsDataRow {
    sessionId: any;
    vehicleId: any;
    EvccID: any;
    EvseId: any;
    locationId: any;
    startTime: any;
    endTime: any;
    startSoc: any;
    endSoc: any;
    duration: any;
    selected: boolean;
  }
  export interface ChargingSessionsDatasRow{
    Slnumber? : string;
    sessionId: string;
    vehicleId: string;
    chargingStationId: string;
    EvseId: string
    locationId: string;
    startTime: string;
    endTime: string;
    startSoc: string;
    endSoc: string;
    selected: boolean;
    user:string;
  }