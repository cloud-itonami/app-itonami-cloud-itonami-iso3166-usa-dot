import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerCheckedNegative {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    confirmationDate: {
      displayName: 'ConfirmationDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
    expectedProvision: {
      displayName: 'ExpectedProvision';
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
    isConfirmed: {
      displayName: 'IsConfirmed';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    negativeId: {
      displayName: 'NegativeId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    searchedTitle: {
      displayName: 'SearchedTitle';
      multiplicity: false;
      nullable: false;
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
  };

  /**
   * Documents a provision that was expected but confirmed absent from the CFR, with search parameters and confirmation date.
   */
  export interface Params {
    readonly confirmationDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly expectedProvision: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isConfirmed?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly negativeId: ActionParam.PrimitiveType<'string'>;

    readonly searchedTitle: ActionParam.PrimitiveType<'string'>;

    readonly titleId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Documents a provision that was expected but confirmed absent from the CFR, with search parameters and confirmation date.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerCheckedNegative.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerCheckedNegative.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Documents a provision that was expected but confirmed absent from the CFR, with search parameters and confirmation date.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} confirmationDate
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} expectedProvision
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isConfirmed]
 * @param {ActionParam.PrimitiveType<"string">} negativeId
 * @param {ActionParam.PrimitiveType<"string">} searchedTitle
 * @param {ActionParam.PrimitiveType<"string">} [titleId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerCheckedNegative extends ActionDefinition<registerCheckedNegative.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerCheckedNegative';
    description: 'Documents a provision that was expected but confirmed absent from the CFR, with search parameters and confirmation date.';
    displayName: 'Register Checked Negative';
    modifiedEntities: {
      CheckedNegative: {
        created: true;
        modified: false;
      };
    };
    parameters: registerCheckedNegative.ParamsDefinition;
    rid: 'ri.action.register-checked-negative';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-checked-negative';

    signatures: registerCheckedNegative.Signatures;
  };
  apiName: 'registerCheckedNegative';
  type: 'action';
  unsanitizedApiName: 'register-checked-negative';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerCheckedNegative: registerCheckedNegative = {
  apiName: 'registerCheckedNegative',
  type: 'action',
  unsanitizedApiName: 'register-checked-negative',
  osdkMetadata: $osdkMetadata,
};
