import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { RegulatoryAnchor } from './RegulatoryAnchor.js';
import type { CheckedNegative } from './CheckedNegative.js';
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

export namespace CfrTitle {
  export type PropertyKeys =
    | 'anchorCount'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isActive'
    | 'titleId'
    | 'titleName'
    | 'titleNumber'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly anchors: RegulatoryAnchor.ObjectSet;
    readonly negatives: CheckedNegative.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AnchorCount'
     */
    readonly anchorCount: $PropType['integer'] | undefined;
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
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsActive'
     */
    readonly isActive: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TitleId'
     */
    readonly titleId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'TitleName'
     */
    readonly titleName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TitleNumber'
     */
    readonly titleNumber: $PropType['integer'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<CfrTitle, CfrTitle.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CfrTitle.Props = keyof CfrTitle.Props,
  > = $Osdk.Instance<CfrTitle, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CfrTitle.Props = keyof CfrTitle.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface CfrTitle extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'CfrTitle';
  primaryKeyApiName: 'titleId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: CfrTitle.ObjectSet;
    props: CfrTitle.Props;
    linksType: CfrTitle.Links;
    strictProps: CfrTitle.StrictProps;
    requiredProps: 'titleId';
    apiName: 'CfrTitle';
    description: 'A Code of Federal Regulations title containing transportation-related regulatory anchors.';
    displayName: 'CFR Title';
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
      anchors: $ObjectMetadata.Link<RegulatoryAnchor, true>;
      negatives: $ObjectMetadata.Link<CheckedNegative, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'titleId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AnchorCount'
       */
      anchorCount: $PropertyDef<'integer', 'nullable', 'single'>;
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
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsActive'
       */
      isActive: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TitleId'
       */
      titleId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TitleName'
       */
      titleName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TitleNumber'
       */
      titleNumber: $PropertyDef<'integer', 'nullable', 'single'>;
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
    rid: 'ri.CfrTitle';
    status: 'ACTIVE';
    titleProperty: 'titleId';
    type: 'object';
    visibility: undefined;
  };
}

export const CfrTitle = {
  type: 'object',
  apiName: 'CfrTitle',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'titleId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.CfrTitle',
  },
} satisfies CfrTitle & { internalDoNotUseMetadata: { rid: string } } as CfrTitle;
