import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace commitSettlementToLedger {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    billableUnitsApplied: {
      displayName: 'BillableUnitsApplied';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    decisionId: {
      displayName: 'DecisionId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    finalSettlementAmount: {
      displayName: 'FinalSettlementAmount';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isEscalated: {
      displayName: 'IsEscalated';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    ledgerEntryId: {
      displayName: 'LedgerEntryId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    perUnitRateApplied: {
      displayName: 'PerUnitRateApplied';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    settledAt: {
      displayName: 'SettledAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Records an immutable audit-ledger entry with the final recomputed settlement amount and per-unit details.
   */
  export interface Params {
    readonly billableUnitsApplied: ActionParam.PrimitiveType<'integer'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly decisionId?: ActionParam.PrimitiveType<'string'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly finalSettlementAmount: ActionParam.PrimitiveType<'double'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isEscalated?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly ledgerEntryId: ActionParam.PrimitiveType<'string'>;

    readonly perUnitRateApplied: ActionParam.PrimitiveType<'double'>;

    readonly settledAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records an immutable audit-ledger entry with the final recomputed settlement amount and per-unit details.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: commitSettlementToLedger.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<commitSettlementToLedger.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records an immutable audit-ledger entry with the final recomputed settlement amount and per-unit details.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} billableUnitsApplied
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} [decisionId]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"double">} finalSettlementAmount
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isEscalated]
 * @param {ActionParam.PrimitiveType<"string">} ledgerEntryId
 * @param {ActionParam.PrimitiveType<"double">} perUnitRateApplied
 * @param {ActionParam.PrimitiveType<"timestamp">} [settledAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface commitSettlementToLedger extends ActionDefinition<commitSettlementToLedger.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'commitSettlementToLedger';
    description: 'Records an immutable audit-ledger entry with the final recomputed settlement amount and per-unit details.';
    displayName: 'Commit Settlement to Ledger';
    modifiedEntities: {
      SettlementLedgerEntry: {
        created: true;
        modified: false;
      };
    };
    parameters: commitSettlementToLedger.ParamsDefinition;
    rid: 'ri.action.commit-settlement-to-ledger';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'commit-settlement-to-ledger';

    signatures: commitSettlementToLedger.Signatures;
  };
  apiName: 'commitSettlementToLedger';
  type: 'action';
  unsanitizedApiName: 'commit-settlement-to-ledger';
  osdkMetadata: typeof $osdkMetadata;
}

export const commitSettlementToLedger: commitSettlementToLedger = {
  apiName: 'commitSettlementToLedger',
  type: 'action',
  unsanitizedApiName: 'commit-settlement-to-ledger',
  osdkMetadata: $osdkMetadata,
};
