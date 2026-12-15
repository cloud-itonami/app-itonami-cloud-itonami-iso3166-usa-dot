import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace activateCfrTitle {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    anchorCount: {
      displayName: 'AnchorCount';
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
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    titleId: {
      displayName: 'TitleId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    titleName: {
      displayName: 'TitleName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    titleNumber: {
      displayName: 'TitleNumber';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
   * Marks a CFR title as active in the catalog, enabling it to receive new regulatory anchors and checked negatives.
   */
  export interface Params {
    readonly anchorCount: ActionParam.PrimitiveType<'integer'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly titleId: ActionParam.PrimitiveType<'string'>;

    readonly titleName: ActionParam.PrimitiveType<'string'>;

    readonly titleNumber: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks a CFR title as active in the catalog, enabling it to receive new regulatory anchors and checked negatives.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: activateCfrTitle.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<activateCfrTitle.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks a CFR title as active in the catalog, enabling it to receive new regulatory anchors and checked negatives.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} anchorCount
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"string">} titleId
 * @param {ActionParam.PrimitiveType<"string">} titleName
 * @param {ActionParam.PrimitiveType<"integer">} titleNumber
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface activateCfrTitle extends ActionDefinition<activateCfrTitle.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'activateCfrTitle';
    description: 'Marks a CFR title as active in the catalog, enabling it to receive new regulatory anchors and checked negatives.';
    displayName: 'Activate CFR Title';
    modifiedEntities: {
      CfrTitle: {
        created: true;
        modified: false;
      };
    };
    parameters: activateCfrTitle.ParamsDefinition;
    rid: 'ri.action.activate-cfr-title';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'activate-cfr-title';

    signatures: activateCfrTitle.Signatures;
  };
  apiName: 'activateCfrTitle';
  type: 'action';
  unsanitizedApiName: 'activate-cfr-title';
  osdkMetadata: typeof $osdkMetadata;
}

export const activateCfrTitle: activateCfrTitle = {
  apiName: 'activateCfrTitle',
  type: 'action',
  unsanitizedApiName: 'activate-cfr-title',
  osdkMetadata: $osdkMetadata,
};
