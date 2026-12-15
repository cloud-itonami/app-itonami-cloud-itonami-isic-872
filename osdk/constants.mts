export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-872" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-872-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.residentialcarementalhealthsubstanceabuse" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic872" as const;
export const ONTOLOGY_DISPLAY_NAME = "Residential Care Coordination Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for ISIC Rev.4 class 872 residential care facilities serving individuals with intellectual disabilities, mental health conditions, and substance use disorders, enforcing a propose-ad" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/residential-care-mental-health-substance-abuse-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ResidentRecord": "entityId",
  "CareProposal": "entityId",
  "GovernorDecision": "entityId",
  "AuditLedgerEntry": "entityId",
  "StaffShiftProposal": "entityId",
  "SafetyConcernFlag": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "submit-care-proposal": {
    "objectType": "CareProposal",
    "primaryKey": "entityId"
  },
  "render-governor-decision": {
    "objectType": "GovernorDecision",
    "primaryKey": "entityId"
  },
  "append-audit-ledger-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entityId"
  },
  "flag-safety-concern": {
    "objectType": "SafetyConcernFlag",
    "primaryKey": "entityId"
  },
  "propose-staff-shift": {
    "objectType": "StaffShiftProposal",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
