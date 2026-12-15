import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace promoteRegulatoryAnchor {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    anchorId: {
      displayName: 'AnchorId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    cfrTitle: {
      displayName: 'CfrTitle';
      multiplicity: false;
      nullable: false;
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
    headingText: {
      displayName: 'HeadingText';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    lastVerifiedAt: {
      displayName: 'LastVerifiedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    quotedSpan: {
      displayName: 'QuotedSpan';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    sectionNumber: {
      displayName: 'SectionNumber';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    serviceId: {
      displayName: 'ServiceId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    titleId: {
      displayName: 'TitleId';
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
    verificationId: {
      displayName: 'VerificationId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    verificationStatus: {
      displayName: 'VerificationStatus';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
  };

  /**
   * Updates the verification status of a regulatory anchor after a successful re-verification against the eCFR source.
   */
  export interface Params {
    readonly anchorId: ActionParam.PrimitiveType<'string'>;

    readonly cfrTitle: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly headingText: ActionParam.PrimitiveType<'string'>;

    readonly lastVerifiedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly quotedSpan?: ActionParam.PrimitiveType<'string'> | null;

    readonly sectionNumber: ActionParam.PrimitiveType<'string'>;

    readonly serviceId?: ActionParam.PrimitiveType<'string'> | null;

    readonly titleId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly verificationId?: ActionParam.PrimitiveType<'string'> | null;

    readonly verificationStatus?: ActionParam.PrimitiveType<'string'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Updates the verification status of a regulatory anchor after a successful re-verification against the eCFR source.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: promoteRegulatoryAnchor.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<promoteRegulatoryAnchor.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Updates the verification status of a regulatory anchor after a successful re-verification against the eCFR source.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} anchorId
 * @param {ActionParam.PrimitiveType<"string">} cfrTitle
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} headingText
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastVerifiedAt]
 * @param {ActionParam.PrimitiveType<"string">} [quotedSpan]
 * @param {ActionParam.PrimitiveType<"string">} sectionNumber
 * @param {ActionParam.PrimitiveType<"string">} [serviceId]
 * @param {ActionParam.PrimitiveType<"string">} [titleId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} [verificationId]
 * @param {ActionParam.PrimitiveType<"string">} [verificationStatus]
 */
export interface promoteRegulatoryAnchor extends ActionDefinition<promoteRegulatoryAnchor.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'promoteRegulatoryAnchor';
    description: 'Updates the verification status of a regulatory anchor after a successful re-verification against the eCFR source.';
    displayName: 'Promote Regulatory Anchor';
    modifiedEntities: {
      RegulatoryAnchor: {
        created: true;
        modified: false;
      };
    };
    parameters: promoteRegulatoryAnchor.ParamsDefinition;
    rid: 'ri.action.promote-regulatory-anchor';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'promote-regulatory-anchor';

    signatures: promoteRegulatoryAnchor.Signatures;
  };
  apiName: 'promoteRegulatoryAnchor';
  type: 'action';
  unsanitizedApiName: 'promote-regulatory-anchor';
  osdkMetadata: typeof $osdkMetadata;
}

export const promoteRegulatoryAnchor: promoteRegulatoryAnchor = {
  apiName: 'promoteRegulatoryAnchor',
  type: 'action',
  unsanitizedApiName: 'promote-regulatory-anchor',
  osdkMetadata: $osdkMetadata,
};
