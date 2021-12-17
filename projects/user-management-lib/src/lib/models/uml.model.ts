import { CustomerInfoDTO, UserDetailDTO } from "api-lib";

export class UserManagementModel {
    private static instance;
    selectedCustomer: CustomerInfoDTO
    selectedUser: UserDetailDTO
    breadcrumb: string = '';
    private constructor() { }
    static getInstance() {
        if (!UserManagementModel.instance) {
            UserManagementModel.instance = new UserManagementModel()
        }
        return UserManagementModel.instance
    }
}