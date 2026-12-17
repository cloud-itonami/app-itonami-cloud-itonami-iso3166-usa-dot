import {
  defineCreateObjectAction,
  defineLink,
  defineObject,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

// Governance shell: west-manifest gov/DomainGovernedArtifact from ./governance-core.mts (codex:awai-network-oac-wave4),
// instead of a per-repository copy.
import {
  domainGovernedArtifact,
  governedInterfaceMapping,
  sptEgressPermitted,
  sptExecutionMode,
  sptGovernanceStatus,
  sptValidationDigest,
} from "./governance-core.mts";

export { domainGovernedArtifact, sptEgressPermitted, sptExecutionMode, sptGovernanceStatus, sptValidationDigest };

const interfaceMapping = governedInterfaceMapping;

export const objRegulatoryAnchor = defineObject({
  apiName: "RegulatoryAnchor",
  displayName: "Regulatory Anchor",
  pluralDisplayName: "Regulatory Anchors",
  description: "A verified citation anchor within the 6 CFR titles covering Department of Transportation regulations.",
  primaryKeyPropertyApiName: "anchorId",
  titlePropertyApiName: "anchorId",
  implementsInterfaces: interfaceMapping,
  properties: {
    anchorId: str(),
    cfrTitle: str(),
    sectionNumber: str(),
    headingText: str(),
    quotedSpan: str(),
    verificationStatus: str(),
    lastVerifiedAt: ts(),
    titleId: str(),
    verificationId: str(),
    serviceId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCfrTitle = defineObject({
  apiName: "CfrTitle",
  displayName: "CFR Title",
  pluralDisplayName: "CFR Titles",
  description: "A Code of Federal Regulations title containing transportation-related regulatory anchors.",
  primaryKeyPropertyApiName: "titleId",
  titlePropertyApiName: "titleId",
  implementsInterfaces: interfaceMapping,
  properties: {
    titleId: str(),
    titleNumber: int(),
    titleName: str(),
    anchorCount: int(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCitationVerification = defineObject({
  apiName: "CitationVerification",
  displayName: "Citation Verification",
  pluralDisplayName: "Citation Verifications",
  description: "A verification run that re-fetches and validates regulatory anchors against the eCFR versioner API.",
  primaryKeyPropertyApiName: "verificationId",
  titlePropertyApiName: "verificationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    verificationId: str(),
    runTimestamp: ts(),
    exitCode: int(),
    anchorsChecked: int(),
    driftCount: int(),
    networkFailure: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCheckedNegative = defineObject({
  apiName: "CheckedNegative",
  displayName: "Checked Negative",
  pluralDisplayName: "Checked Negatives",
  description: "A documented absence — a provision a competent reader expects to find but which is not present in the CFR.",
  primaryKeyPropertyApiName: "negativeId",
  titlePropertyApiName: "negativeId",
  implementsInterfaces: interfaceMapping,
  properties: {
    negativeId: str(),
    expectedProvision: str(),
    searchedTitle: str(),
    confirmationDate: ts(),
    isConfirmed: bool(),
    titleId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objComplianceService = defineObject({
  apiName: "ComplianceService",
  displayName: "Compliance Service",
  pluralDisplayName: "Compliance Services",
  description: "An independent operator service for DOT-specific public-procurement and regulatory compliance navigation.",
  primaryKeyPropertyApiName: "serviceId",
  titlePropertyApiName: "serviceId",
  implementsInterfaces: interfaceMapping,
  properties: {
    serviceId: str(),
    ooyakeId: str(),
    officialUrl: str(),
    headRole: str(),
    licenseType: str(),
    isPublicOss: bool(),
    socialImpact: str(),
    agencyId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objIso3166Agency = defineObject({
  apiName: "Iso3166Agency",
  displayName: "ISO 3166 Agency",
  pluralDisplayName: "ISO 3166 Agencys",
  description: "An ISO 3166 agency-level entity representing a government sub-national agency with its own procurement and compliance domain.",
  primaryKeyPropertyApiName: "agencyId",
  titlePropertyApiName: "agencyId",
  implementsInterfaces: interfaceMapping,
  properties: {
    agencyId: str(),
    iso3166Code: str(),
    parentCode: str(),
    domainCategory: str(),
    waveNumber: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkTitleContainsAnchor = defineLink({
  apiName: "titleContainsAnchor",
  one: {
    object: objCfrTitle,
    metadata: {
      apiName: "anchors",
      displayName: "anchors",
      pluralDisplayName: "anchors",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRegulatoryAnchor,
    metadata: {
      apiName: "title",
      displayName: "title",
      pluralDisplayName: "title",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "titleId",
});

export const linkVerificationCoversAnchor = defineLink({
  apiName: "verificationCoversAnchor",
  one: {
    object: objCitationVerification,
    metadata: {
      apiName: "verifiedAnchors",
      displayName: "verifiedAnchors",
      pluralDisplayName: "verifiedAnchors",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRegulatoryAnchor,
    metadata: {
      apiName: "verificationRun",
      displayName: "verificationRun",
      pluralDisplayName: "verificationRun",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "verificationId",
});

export const linkAgencyHostsService = defineLink({
  apiName: "agencyHostsService",
  one: {
    object: objIso3166Agency,
    metadata: {
      apiName: "services",
      displayName: "services",
      pluralDisplayName: "services",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objComplianceService,
    metadata: {
      apiName: "hostAgency",
      displayName: "hostAgency",
      pluralDisplayName: "hostAgency",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "agencyId",
});

export const linkServiceCatalogsAnchors = defineLink({
  apiName: "serviceCatalogsAnchors",
  one: {
    object: objComplianceService,
    metadata: {
      apiName: "catalogedAnchors",
      displayName: "catalogedAnchors",
      pluralDisplayName: "catalogedAnchors",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRegulatoryAnchor,
    metadata: {
      apiName: "catalogingService",
      displayName: "catalogingService",
      pluralDisplayName: "catalogingService",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "serviceId",
});

export const linkTitleContainsNegative = defineLink({
  apiName: "titleContainsNegative",
  one: {
    object: objCfrTitle,
    metadata: {
      apiName: "negatives",
      displayName: "negatives",
      pluralDisplayName: "negatives",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCheckedNegative,
    metadata: {
      apiName: "title",
      displayName: "title",
      pluralDisplayName: "title",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "titleId",
});

export const actionVerifyCitationAnchors = defineCreateObjectAction({
  objectType: objCitationVerification,
  apiName: "verify-citation-anchors",
  displayName: "Verify Citation Anchors",
  description: "Initiates a verification run that re-fetches all regulatory anchors against the eCFR versioner API and records the result.",
  status: "active",
  parameterConfiguration: {
    verificationId: reqStr(),
    runTimestamp: reqTs(),
    exitCode: reqInt(),
    anchorsChecked: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterCheckedNegative = defineCreateObjectAction({
  objectType: objCheckedNegative,
  apiName: "register-checked-negative",
  displayName: "Register Checked Negative",
  description: "Documents a provision that was expected but confirmed absent from the CFR, with search parameters and confirmation date.",
  status: "active",
  parameterConfiguration: {
    negativeId: reqStr(),
    expectedProvision: reqStr(),
    searchedTitle: reqStr(),
    confirmationDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPromoteRegulatoryAnchor = defineCreateObjectAction({
  objectType: objRegulatoryAnchor,
  apiName: "promote-regulatory-anchor",
  displayName: "Promote Regulatory Anchor",
  description: "Updates the verification status of a regulatory anchor after a successful re-verification against the eCFR source.",
  status: "active",
  parameterConfiguration: {
    anchorId: reqStr(),
    cfrTitle: reqStr(),
    sectionNumber: reqStr(),
    headingText: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionActivateCfrTitle = defineCreateObjectAction({
  objectType: objCfrTitle,
  apiName: "activate-cfr-title",
  displayName: "Activate CFR Title",
  description: "Marks a CFR title as active in the catalog, enabling it to receive new regulatory anchors and checked negatives.",
  status: "active",
  parameterConfiguration: {
    titleId: reqStr(),
    titleNumber: reqInt(),
    titleName: reqStr(),
    anchorCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterComplianceService = defineCreateObjectAction({
  objectType: objComplianceService,
  apiName: "register-compliance-service",
  displayName: "Register Compliance Service",
  description: "Registers a new independent operator compliance service under an ISO 3166 agency-level entity.",
  status: "active",
  parameterConfiguration: {
    serviceId: reqStr(),
    ooyakeId: reqStr(),
    officialUrl: reqStr(),
    headRole: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
