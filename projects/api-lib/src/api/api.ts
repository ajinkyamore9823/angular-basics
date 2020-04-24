export * from './accountResource.service';
import { AccountResourceService } from './accountResource.service';
export * from './userResource.service';
import { UserResourceService } from './userResource.service';
export * from './stateDefinerResource.service';
import { StateDefinerResourceService } from './stateDefinerResource.service';
export * from './vehiclePoolResource.service';
import { VehiclePoolResourceService } from './vehiclePoolResource.service';
export * from './vehicleResource.service';
import { VehicleResourceService } from './vehicleResource.service';
export * from './vehicleStateMappingResource.service';
import { VehicleStateMappingResourceService } from './vehicleStateMappingResource.service';

export const APIS = [AccountResourceService,
                    UserResourceService,
                    StateDefinerResourceService,
                    VehiclePoolResourceService,
                    VehicleResourceService,
                    VehicleStateMappingResourceService];
