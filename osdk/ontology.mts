import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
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

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-7990 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objReservationProposal = defineObject({
  apiName: "ReservationProposal",
  displayName: "Reservation Proposal",
  pluralDisplayName: "Reservation Proposals",
  description: "A proposal submitted by an advisor for a ticketing or reservation-agency coordination task, carrying estimated amounts and per-unit rate details.",
  primaryKeyPropertyApiName: "proposalId",
  titlePropertyApiName: "proposalId",
  implementsInterfaces: interfaceMapping,
  properties: {
    proposalId: str(),
    estimatedAmount: dbl(),
    perUnitRate: dbl(),
    billableUnitCount: int(),
    submittedAt: ts(),
    proposalStatus: str(),
    advisorId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorDecision = defineObject({
  apiName: "GovernorDecision",
  displayName: "Governor Decision",
  pluralDisplayName: "Governor Decisions",
  description: "The structured decision record produced by the Governor after evaluating a proposal, resulting in commit, hold, or escalation.",
  primaryKeyPropertyApiName: "decisionId",
  titlePropertyApiName: "decisionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    decisionId: str(),
    decisionOutcome: str(),
    recomputedSettlement: dbl(),
    highValueThreshold: dbl(),
    decidedAt: ts(),
    requiresHumanReview: bool(),
    proposalId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAdvisorRecord = defineObject({
  apiName: "AdvisorRecord",
  displayName: "Advisor Record",
  pluralDisplayName: "Advisor Records",
  description: "An advisory actor that proposes reservation coordination tasks and earns trust through structured oversight.",
  primaryKeyPropertyApiName: "advisorId",
  titlePropertyApiName: "advisorId",
  implementsInterfaces: interfaceMapping,
  properties: {
    advisorId: str(),
    advisorName: str(),
    trustScore: dbl(),
    activeProposals: int(),
    registeredAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSettlementLedgerEntry = defineObject({
  apiName: "SettlementLedgerEntry",
  displayName: "Settlement Ledger Entry",
  pluralDisplayName: "Settlement Ledger Entrys",
  description: "An immutable audit-ledger entry recording a settled or held reservation transaction with recomputed amounts.",
  primaryKeyPropertyApiName: "ledgerEntryId",
  titlePropertyApiName: "ledgerEntryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    ledgerEntryId: str(),
    finalSettlementAmount: dbl(),
    perUnitRateApplied: dbl(),
    billableUnitsApplied: int(),
    settledAt: ts(),
    isEscalated: bool(),
    decisionId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objReservationPhase = defineObject({
  apiName: "ReservationPhase",
  displayName: "Reservation Phase",
  pluralDisplayName: "Reservation Phases",
  description: "A phase in the reservation lifecycle tracking progression from proposal through governance to settlement.",
  primaryKeyPropertyApiName: "phaseId",
  titlePropertyApiName: "phaseId",
  implementsInterfaces: interfaceMapping,
  properties: {
    phaseId: str(),
    phaseName: str(),
    enteredAt: ts(),
    isTerminal: bool(),
    proposalId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkAdvisorSubmittedProposals = defineLink({
  apiName: "advisorSubmittedProposals",
  one: {
    object: objAdvisorRecord,
    metadata: {
      apiName: "proposals",
      displayName: "proposals",
      pluralDisplayName: "proposals",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objReservationProposal,
    metadata: {
      apiName: "submittingAdvisor",
      displayName: "submittingAdvisor",
      pluralDisplayName: "submittingAdvisor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "advisorId",
});

export const linkProposalGovernedDecisions = defineLink({
  apiName: "proposalGovernedDecisions",
  one: {
    object: objReservationProposal,
    metadata: {
      apiName: "decisions",
      displayName: "decisions",
      pluralDisplayName: "decisions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernorDecision,
    metadata: {
      apiName: "governedProposal",
      displayName: "governedProposal",
      pluralDisplayName: "governedProposal",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "proposalId",
});

export const linkDecisionSettledLedgerEntries = defineLink({
  apiName: "decisionSettledLedgerEntries",
  one: {
    object: objGovernorDecision,
    metadata: {
      apiName: "ledgerEntries",
      displayName: "ledgerEntries",
      pluralDisplayName: "ledgerEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSettlementLedgerEntry,
    metadata: {
      apiName: "settlingDecision",
      displayName: "settlingDecision",
      pluralDisplayName: "settlingDecision",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "decisionId",
});

export const linkProposalCurrentPhase = defineLink({
  apiName: "proposalCurrentPhase",
  one: {
    object: objReservationProposal,
    metadata: {
      apiName: "currentPhase",
      displayName: "currentPhase",
      pluralDisplayName: "currentPhase",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objReservationPhase,
    metadata: {
      apiName: "phasedProposals",
      displayName: "phasedProposals",
      pluralDisplayName: "phasedProposals",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "proposalId",
});

export const actionSubmitReservationProposal = defineCreateObjectAction({
  objectType: objReservationProposal,
  apiName: "submit-reservation-proposal",
  displayName: "Submit Reservation Proposal",
  description: "Creates a new reservation proposal with estimated amount, per-unit rate, and billable unit count for governance review.",
  status: "active",
  parameterConfiguration: {
    proposalId: reqStr(),
    estimatedAmount: reqDbl(),
    perUnitRate: reqDbl(),
    billableUnitCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionGovernorRecomputeSettlement = defineCreateObjectAction({
  objectType: objGovernorDecision,
  apiName: "governor-recompute-settlement",
  displayName: "Recompute Settlement",
  description: "Derives the settlement amount from per-unit rate and billable unit count rather than reading the advisor-stated estimate directly.",
  status: "active",
  parameterConfiguration: {
    decisionId: reqStr(),
    decisionOutcome: reqStr(),
    recomputedSettlement: reqDbl(),
    highValueThreshold: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEscalateHighValueDecision = defineCreateObjectAction({
  objectType: objGovernorDecision,
  apiName: "escalate-high-value-decision",
  displayName: "Escalate High-Value Decision",
  description: "Routes a decision to human review when the recomputed settlement exceeds the high-value threshold or when no amount is present.",
  status: "active",
  parameterConfiguration: {
    decisionId: reqStr(),
    decisionOutcome: reqStr(),
    recomputedSettlement: reqDbl(),
    highValueThreshold: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCommitSettlementToLedger = defineCreateObjectAction({
  objectType: objSettlementLedgerEntry,
  apiName: "commit-settlement-to-ledger",
  displayName: "Commit Settlement to Ledger",
  description: "Records an immutable audit-ledger entry with the final recomputed settlement amount and per-unit details.",
  status: "active",
  parameterConfiguration: {
    ledgerEntryId: reqStr(),
    finalSettlementAmount: reqDbl(),
    perUnitRateApplied: reqDbl(),
    billableUnitsApplied: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAdvanceReservationPhase = defineCreateObjectAction({
  objectType: objReservationPhase,
  apiName: "advance-reservation-phase",
  displayName: "Advance Reservation Phase",
  description: "Transitions a reservation proposal to the next lifecycle phase (propose → advise → govern → decide → commit|hold|escalate).",
  status: "active",
  parameterConfiguration: {
    phaseId: reqStr(),
    phaseName: reqStr(),
    enteredAt: reqTs(),
    isTerminal: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
