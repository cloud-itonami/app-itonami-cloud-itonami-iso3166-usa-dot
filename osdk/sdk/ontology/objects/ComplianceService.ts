import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { Iso3166Agency } from './Iso3166Agency.js';
import type { RegulatoryAnchor } from './RegulatoryAnchor.js';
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

export namespace ComplianceService {
  export type PropertyKeys =
    | 'agencyId'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'headRole'
    | 'isPublicOss'
    | 'licenseType'
    | 'officialUrl'
    | 'ooyakeId'
    | 'serviceId'
    | 'socialImpact'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly catalogedAnchors: RegulatoryAnchor.ObjectSet;
    readonly hostAgency: $SingleLinkAccessor<Iso3166Agency>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AgencyId'
     */
    readonly agencyId: $PropType['string'] | undefined;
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
     *   display name: 'HeadRole'
     */
    readonly headRole: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsPublicOss'
     */
    readonly isPublicOss: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LicenseType'
     */
    readonly licenseType: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OfficialUrl'
     */
    readonly officialUrl: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OoyakeId'
     */
    readonly ooyakeId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ServiceId'
     */
    readonly serviceId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'SocialImpact'
     */
    readonly socialImpact: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<ComplianceService, ComplianceService.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ComplianceService.Props = keyof ComplianceService.Props,
  > = $Osdk.Instance<ComplianceService, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ComplianceService.Props = keyof ComplianceService.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ComplianceService extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ComplianceService';
  primaryKeyApiName: 'serviceId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ComplianceService.ObjectSet;
    props: ComplianceService.Props;
    linksType: ComplianceService.Links;
    strictProps: ComplianceService.StrictProps;
    requiredProps: 'serviceId';
    apiName: 'ComplianceService';
    description: 'An independent operator service for DOT-specific public-procurement and regulatory compliance navigation.';
    displayName: 'Compliance Service';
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
      catalogedAnchors: $ObjectMetadata.Link<RegulatoryAnchor, true>;
      hostAgency: $ObjectMetadata.Link<Iso3166Agency, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'serviceId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AgencyId'
       */
      agencyId: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'HeadRole'
       */
      headRole: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsPublicOss'
       */
      isPublicOss: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LicenseType'
       */
      licenseType: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OfficialUrl'
       */
      officialUrl: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OoyakeId'
       */
      ooyakeId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ServiceId'
       */
      serviceId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SocialImpact'
       */
      socialImpact: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.ComplianceService';
    status: 'ACTIVE';
    titleProperty: 'serviceId';
    type: 'object';
    visibility: undefined;
  };
}

export const ComplianceService = {
  type: 'object',
  apiName: 'ComplianceService',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'serviceId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ComplianceService',
  },
} satisfies ComplianceService & { internalDoNotUseMetadata: { rid: string } } as ComplianceService;
