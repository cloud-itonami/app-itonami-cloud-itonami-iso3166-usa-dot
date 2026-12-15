import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace verifyCitationAnchors {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    anchorsChecked: {
      displayName: 'AnchorsChecked';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    driftCount: {
      displayName: 'DriftCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
    exitCode: {
      displayName: 'ExitCode';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    networkFailure: {
      displayName: 'NetworkFailure';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    runTimestamp: {
      displayName: 'RunTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Initiates a verification run that re-fetches all regulatory anchors against the eCFR versioner API and records the result.
   */
  export interface Params {
    readonly anchorsChecked: ActionParam.PrimitiveType<'integer'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly driftCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly exitCode: ActionParam.PrimitiveType<'integer'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly networkFailure?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly runTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly verificationId: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Initiates a verification run that re-fetches all regulatory anchors against the eCFR versioner API and records the result.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: verifyCitationAnchors.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<verifyCitationAnchors.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Initiates a verification run that re-fetches all regulatory anchors against the eCFR versioner API and records the result.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} anchorsChecked
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"integer">} [driftCount]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"integer">} exitCode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [networkFailure]
 * @param {ActionParam.PrimitiveType<"timestamp">} runTimestamp
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} verificationId
 */
export interface verifyCitationAnchors extends ActionDefinition<verifyCitationAnchors.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'verifyCitationAnchors';
    description: 'Initiates a verification run that re-fetches all regulatory anchors against the eCFR versioner API and records the result.';
    displayName: 'Verify Citation Anchors';
    modifiedEntities: {
      CitationVerification: {
        created: true;
        modified: false;
      };
    };
    parameters: verifyCitationAnchors.ParamsDefinition;
    rid: 'ri.action.verify-citation-anchors';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'verify-citation-anchors';

    signatures: verifyCitationAnchors.Signatures;
  };
  apiName: 'verifyCitationAnchors';
  type: 'action';
  unsanitizedApiName: 'verify-citation-anchors';
  osdkMetadata: typeof $osdkMetadata;
}

export const verifyCitationAnchors: verifyCitationAnchors = {
  apiName: 'verifyCitationAnchors',
  type: 'action',
  unsanitizedApiName: 'verify-citation-anchors',
  osdkMetadata: $osdkMetadata,
};
