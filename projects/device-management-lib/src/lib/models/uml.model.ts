import { CustomerInfoDTO } from "api-lib";

export class DeviceManagementModel {
    private static instance;
    selectedCustomer: CustomerInfoDTO
    selectedUser: any;
    breadcrumb: string = '';
    allCustomers = [];

    private constructor() { }
    static getInstance() {
        if (!DeviceManagementModel.instance) {
            DeviceManagementModel.instance = new DeviceManagementModel()
        }
        return DeviceManagementModel.instance
    }

}