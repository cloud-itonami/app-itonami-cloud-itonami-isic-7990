export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-7990" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-799-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.reservationoperationsisic7990" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic7990" as const;
export const ONTOLOGY_DISPLAY_NAME = "Reservation Operations Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for ticketing and reservation-agency back-office operations under ISIC Rev.4 class 7990, modelling proposals, advisory, governance decisions, and settlement recomputation." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/reservation-operations-isic-7990-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ReservationProposal": "proposalId",
  "GovernorDecision": "decisionId",
  "AdvisorRecord": "advisorId",
  "SettlementLedgerEntry": "ledgerEntryId",
  "ReservationPhase": "phaseId"
} as const;
export const ACTION_BINDINGS = {
  "submit-reservation-proposal": {
    "objectType": "ReservationProposal",
    "primaryKey": "proposalId"
  },
  "governor-recompute-settlement": {
    "objectType": "GovernorDecision",
    "primaryKey": "decisionId"
  },
  "escalate-high-value-decision": {
    "objectType": "GovernorDecision",
    "primaryKey": "decisionId"
  },
  "commit-settlement-to-ledger": {
    "objectType": "SettlementLedgerEntry",
    "primaryKey": "ledgerEntryId"
  },
  "advance-reservation-phase": {
    "objectType": "ReservationPhase",
    "primaryKey": "phaseId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
