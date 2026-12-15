import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace renderGovernorDecision {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    advisorRecommendation: {
      displayName: 'AdvisorRecommendation';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    decidedAt: {
      displayName: 'DecidedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    decisionOutcome: {
      displayName: 'DecisionOutcome';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governorChecksPassed: {
      displayName: 'GovernorChecksPassed';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    scopeExclusionTriggered: {
      displayName: 'ScopeExclusionTriggered';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
   * Evaluates a CareProposal through the three hard governor checks and produces a decision of commit, hold, or escalate.
   */
  export interface Params {
    readonly advisorRecommendation?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly decidedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly decisionOutcome: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly governorChecksPassed: ActionParam.PrimitiveType<'integer'>;

    readonly scopeExclusionTriggered?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Evaluates a CareProposal through the three hard governor checks and produces a decision of commit, hold, or escalate.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: renderGovernorDecision.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<renderGovernorDecision.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Evaluates a CareProposal through the three hard governor checks and produces a decision of commit, hold, or escalate.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [advisorRecommendation]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} decidedAt
 * @param {ActionParam.PrimitiveType<"string">} decisionOutcome
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"integer">} governorChecksPassed
 * @param {ActionParam.PrimitiveType<"boolean">} [scopeExclusionTriggered]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface renderGovernorDecision extends ActionDefinition<renderGovernorDecision.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'renderGovernorDecision';
    description: 'Evaluates a CareProposal through the three hard governor checks and produces a decision of commit, hold, or escalate.';
    displayName: 'Render Governor Decision';
    modifiedEntities: {
      GovernorDecision: {
        created: true;
        modified: false;
      };
    };
    parameters: renderGovernorDecision.ParamsDefinition;
    rid: 'ri.action.render-governor-decision';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'render-governor-decision';

    signatures: renderGovernorDecision.Signatures;
  };
  apiName: 'renderGovernorDecision';
  type: 'action';
  unsanitizedApiName: 'render-governor-decision';
  osdkMetadata: typeof $osdkMetadata;
}

export const renderGovernorDecision: renderGovernorDecision = {
  apiName: 'renderGovernorDecision',
  type: 'action',
  unsanitizedApiName: 'render-governor-decision',
  osdkMetadata: $osdkMetadata,
};
