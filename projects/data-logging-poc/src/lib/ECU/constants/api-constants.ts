import { environment } from '../environments/environment';
export class ApiConstants {
  static cumminsUrl: string = environment['cumminsUrl'];
  static baseUrl: string = environment['baseUrl'];

  public static getCumminsUrl() {
    return this.cumminsUrl;
  }

  public static getBaseUrl() {
    return this.baseUrl;
  }

  /**
   *
   * @param End points for all features
   *
   * */
  public static create = '/create';
  public static update = '/update';
  public static get = '/get';
  public static spn = '/spns';
  public static sourceAddress = '/sourceAddress';

  public static endPoints = {
    login: '/profileservice/api/v1/profile/account/user/login',
    refresh: '/profileservice/api/v1/profile/account/user/refresh-login',
    getAllVehicleType:
      '/vehicles-services/api/v3/vehicle-type/get-all?page=0&size=2000',
    parseDbcFile: '',
    configuration: '/configuration',
    changeLog: '/changelog',
    uploadDbc: '/upload',
    definition: '/configurationdefinition',
    networkSignal: '/selectedsignals',
    signals: '/signals',
    samplingInst: '/datasamplingspecification',
    event: '/event',
    export: '/export',
    validateFile:'/validate/file?',
    sAS_Token:'/sas-token'
  };
}
