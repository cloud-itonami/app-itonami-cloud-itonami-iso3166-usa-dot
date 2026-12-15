import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerComplianceService {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    agencyId: {
      displayName: 'AgencyId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    headRole: {
      displayName: 'HeadRole';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isPublicOss: {
      displayName: 'IsPublicOss';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    licenseType: {
      displayName: 'LicenseType';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    officialUrl: {
      displayName: 'OfficialUrl';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ooyakeId: {
      displayName: 'OoyakeId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    serviceId: {
      displayName: 'ServiceId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    socialImpact: {
      displayName: 'SocialImpact';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Registers a new independent operator compliance service under an ISO 3166 agency-level entity.
   */
  export interface Params {
    readonly agencyId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly headRole: ActionParam.PrimitiveType<'string'>;

    readonly isPublicOss?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly licenseType?: ActionParam.PrimitiveType<'string'> | null;

    readonly officialUrl: ActionParam.PrimitiveType<'string'>;

    readonly ooyakeId: ActionParam.PrimitiveType<'string'>;

    readonly serviceId: ActionParam.PrimitiveType<'string'>;

    readonly socialImpact?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Registers a new independent operator compliance service under an ISO 3166 agency-level entity.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerComplianceService.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerComplianceService.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Registers a new independent operator compliance service under an ISO 3166 agency-level entity.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [agencyId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} headRole
 * @param {ActionParam.PrimitiveType<"boolean">} [isPublicOss]
 * @param {ActionParam.PrimitiveType<"string">} [licenseType]
 * @param {ActionParam.PrimitiveType<"string">} officialUrl
 * @param {ActionParam.PrimitiveType<"string">} ooyakeId
 * @param {ActionParam.PrimitiveType<"string">} serviceId
 * @param {ActionParam.PrimitiveType<"string">} [socialImpact]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerComplianceService extends ActionDefinition<registerComplianceService.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerComplianceService';
    description: 'Registers a new independent operator compliance service under an ISO 3166 agency-level entity.';
    displayName: 'Register Compliance Service';
    modifiedEntities: {
      ComplianceService: {
        created: true;
        modified: false;
      };
    };
    parameters: registerComplianceService.ParamsDefinition;
    rid: 'ri.action.register-compliance-service';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-compliance-service';

    signatures: registerComplianceService.Signatures;
  };
  apiName: 'registerComplianceService';
  type: 'action';
  unsanitizedApiName: 'register-compliance-service';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerComplianceService: registerComplianceService = {
  apiName: 'registerComplianceService',
  type: 'action',
  unsanitizedApiName: 'register-compliance-service',
  osdkMetadata: $osdkMetadata,
};
