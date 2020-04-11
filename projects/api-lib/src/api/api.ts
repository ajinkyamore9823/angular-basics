export * from './accountResource.service';
import { AccountResourceService } from './accountResource.service';
export * from './userResource.service';
import { UserResourceService } from './userResource.service';
export const APIS = [AccountResourceService, UserResourceService];
