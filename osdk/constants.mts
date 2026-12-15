export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-iso3166-eth" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-iso3166--v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.ethiopiamarketentrycompliance" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIso3166Eth" as const;
export const ONTOLOGY_DISPLAY_NAME = "Ethiopia Market-Entry & Procurement Compliance Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for Ethiopia's public-sector market-entry, procurement compliance, and regional-culture catalog, covering entity registration, statute verification, culture provenance, and market-en" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/ethiopia-market-entry-compliance-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "MarketEntryEntity": "entityId",
  "StatuteRecord": "statuteId",
  "CultureCatalogEntry": "catalogEntryId",
  "MarketEntryPhase": "phaseId",
  "ComplianceRegistry": "registryId",
  "CultureFactsSnapshot": "snapshotId"
} as const;
export const ACTION_BINDINGS = {
  "register-market-entry-entity": {
    "objectType": "MarketEntryEntity",
    "primaryKey": "entityId"
  },
  "verify-tin-number": {
    "objectType": "MarketEntryEntity",
    "primaryKey": "entityId"
  },
  "advance-market-entry-phase": {
    "objectType": "MarketEntryPhase",
    "primaryKey": "phaseId"
  },
  "ingest-culture-catalog-entry": {
    "objectType": "CultureCatalogEntry",
    "primaryKey": "catalogEntryId"
  },
  "generate-culture-facts-snapshot": {
    "objectType": "CultureFactsSnapshot",
    "primaryKey": "snapshotId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
