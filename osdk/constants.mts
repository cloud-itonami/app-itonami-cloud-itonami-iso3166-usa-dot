export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-iso3166-usa-dot" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-iso3166--v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.iso3166usadotcompliance" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIso3166UsaDot" as const;
export const ONTOLOGY_DISPLAY_NAME = "USA DOT Transportation-Procurement Compliance Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISO 3166 agency-level USA-DOT regulatory anchors, CFR title coverage, and citation verification across public-procurement and transportation-compliance domains." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/iso3166-usa-dot-compliance-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "RegulatoryAnchor": "anchorId",
  "CfrTitle": "titleId",
  "CitationVerification": "verificationId",
  "CheckedNegative": "negativeId",
  "ComplianceService": "serviceId",
  "Iso3166Agency": "agencyId"
} as const;
export const ACTION_BINDINGS = {
  "verify-citation-anchors": {
    "objectType": "CitationVerification",
    "primaryKey": "verificationId"
  },
  "register-checked-negative": {
    "objectType": "CheckedNegative",
    "primaryKey": "negativeId"
  },
  "promote-regulatory-anchor": {
    "objectType": "RegulatoryAnchor",
    "primaryKey": "anchorId"
  },
  "activate-cfr-title": {
    "objectType": "CfrTitle",
    "primaryKey": "titleId"
  },
  "register-compliance-service": {
    "objectType": "ComplianceService",
    "primaryKey": "serviceId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
