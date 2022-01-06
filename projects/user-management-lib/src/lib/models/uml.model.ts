import { CustomerInfoDTO, UserDetailDTO } from "api-lib";

export class UserManagementModel {
    private static instance;
    selectedCustomer: CustomerInfoDTO
    selectedUser: any;
    breadcrumb: string = '';
    allCustomers = [];

    private constructor() { }
    static getInstance() {
        if (!UserManagementModel.instance) {
            UserManagementModel.instance = new UserManagementModel()
        }
        return UserManagementModel.instance
    }

}