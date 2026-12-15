import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { CfrTitle } from './CfrTitle.js';
import type { CitationVerification } from './CitationVerification.js';
import type { ComplianceService } from './ComplianceService.js';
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

export namespace RegulatoryAnchor {
  export type PropertyKeys =
    | 'anchorId'
    | 'cfrTitle'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'headingText'
    | 'lastVerifiedAt'
    | 'quotedSpan'
    | 'sectionNumber'
    | 'serviceId'
    | 'titleId'
    | 'updatedAt'
    | 'validationDigest'
    | 'verificationId'
    | 'verificationStatus';

  export interface Links {
    readonly catalogingService: $SingleLinkAccessor<ComplianceService>;
    readonly title: $SingleLinkAccessor<CfrTitle>;
    readonly verificationRun: $SingleLinkAccessor<CitationVerification>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AnchorId'
     */
    readonly anchorId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'CfrTitle'
     */
    readonly cfrTitle: $PropType['string'] | undefined;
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
     *   display name: 'HeadingText'
     */
    readonly headingText: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastVerifiedAt'
     */
    readonly lastVerifiedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'QuotedSpan'
     */
    readonly quotedSpan: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SectionNumber'
     */
    readonly sectionNumber: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ServiceId'
     */
    readonly serviceId: $PropType['string'] | undefined;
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
    /**
     *   property status: active
     *
     *   display name: 'VerificationId'
     */
    readonly verificationId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'VerificationStatus'
     */
    readonly verificationStatus: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<RegulatoryAnchor, RegulatoryAnchor.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof RegulatoryAnchor.Props = keyof RegulatoryAnchor.Props,
  > = $Osdk.Instance<RegulatoryAnchor, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof RegulatoryAnchor.Props = keyof RegulatoryAnchor.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface RegulatoryAnchor extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'RegulatoryAnchor';
  primaryKeyApiName: 'anchorId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: RegulatoryAnchor.ObjectSet;
    props: RegulatoryAnchor.Props;
    linksType: RegulatoryAnchor.Links;
    strictProps: RegulatoryAnchor.StrictProps;
    requiredProps: 'anchorId';
    apiName: 'RegulatoryAnchor';
    description: 'A verified citation anchor within the 6 CFR titles covering Department of Transportation regulations.';
    displayName: 'Regulatory Anchor';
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
      catalogingService: $ObjectMetadata.Link<ComplianceService, false>;
      title: $ObjectMetadata.Link<CfrTitle, false>;
      verificationRun: $ObjectMetadata.Link<CitationVerification, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'anchorId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AnchorId'
       */
      anchorId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CfrTitle'
       */
      cfrTitle: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'HeadingText'
       */
      headingText: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastVerifiedAt'
       */
      lastVerifiedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'QuotedSpan'
       */
      quotedSpan: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SectionNumber'
       */
      sectionNumber: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ServiceId'
       */
      serviceId: $PropertyDef<'string', 'nullable', 'single'>;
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
      /**
       *   property status: active
       *
       *   display name: 'VerificationId'
       */
      verificationId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'VerificationStatus'
       */
      verificationStatus: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.RegulatoryAnchor';
    status: 'ACTIVE';
    titleProperty: 'anchorId';
    type: 'object';
    visibility: undefined;
  };
}

export const RegulatoryAnchor = {
  type: 'object',
  apiName: 'RegulatoryAnchor',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'anchorId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.RegulatoryAnchor',
  },
} satisfies RegulatoryAnchor & { internalDoNotUseMetadata: { rid: string } } as RegulatoryAnchor;
