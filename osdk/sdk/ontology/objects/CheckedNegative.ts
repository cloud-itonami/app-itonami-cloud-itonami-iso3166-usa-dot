import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { CfrTitle } from './CfrTitle.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace CheckedNegative {
  export type PropertyKeys =
    | 'confirmationDate'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'expectedProvision'
    | 'governanceStatus'
    | 'isConfirmed'
    | 'negativeId'
    | 'searchedTitle'
    | 'titleId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly title: $SingleLinkAccessor<CfrTitle>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ConfirmationDate'
     */
    readonly confirmationDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExpectedProvision'
     */
    readonly expectedProvision: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsConfirmed'
     */
    readonly isConfirmed: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'NegativeId'
     */
    readonly negativeId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'SearchedTitle'
     */
    readonly searchedTitle: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TitleId'
     */
    readonly titleId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<CheckedNegative, CheckedNegative.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CheckedNegative.Props = keyof CheckedNegative.Props,
  > = $Osdk.Instance<CheckedNegative, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CheckedNegative.Props = keyof CheckedNegative.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface CheckedNegative extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'CheckedNegative';
  primaryKeyApiName: 'negativeId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: CheckedNegative.ObjectSet;
    props: CheckedNegative.Props;
    linksType: CheckedNegative.Links;
    strictProps: CheckedNegative.StrictProps;
    requiredProps: 'negativeId';
    apiName: 'CheckedNegative';
    description: 'A documented absence — a provision a competent reader expects to find but which is not present in the CFR.';
    displayName: 'Checked Negative';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      title: $ObjectMetadata.Link<CfrTitle, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'negativeId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ConfirmationDate'
       */
      confirmationDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExpectedProvision'
       */
      expectedProvision: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsConfirmed'
       */
      isConfirmed: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'NegativeId'
       */
      negativeId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SearchedTitle'
       */
      searchedTitle: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TitleId'
       */
      titleId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.CheckedNegative';
    status: 'ACTIVE';
    titleProperty: 'negativeId';
    type: 'object';
    visibility: undefined;
  };
}

export const CheckedNegative = {
  type: 'object',
  apiName: 'CheckedNegative',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'negativeId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.CheckedNegative',
  },
} satisfies CheckedNegative & { internalDoNotUseMetadata: { rid: string } } as CheckedNegative;
