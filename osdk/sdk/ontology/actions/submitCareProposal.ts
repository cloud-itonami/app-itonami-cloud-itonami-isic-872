import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace submitCareProposal {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    effect: {
      displayName: 'Effect';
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
    proposalBody: {
      displayName: 'ProposalBody';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    proposalType: {
      displayName: 'ProposalType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    submittedAt: {
      displayName: 'SubmittedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    targetResidentId: {
      displayName: 'TargetResidentId';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
   * Creates a new CareProposal with effect 'propose' targeting a verified ResidentRecord, initiating the Governor pipeline.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly effect: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly proposalBody?: ActionParam.PrimitiveType<'string'> | null;

    readonly proposalType: ActionParam.PrimitiveType<'string'>;

    readonly submittedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly targetResidentId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new CareProposal with effect 'propose' targeting a verified ResidentRecord, initiating the Governor pipeline.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: submitCareProposal.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<submitCareProposal.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new CareProposal with effect 'propose' targeting a verified ResidentRecord, initiating the Governor pipeline.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} effect
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [proposalBody]
 * @param {ActionParam.PrimitiveType<"string">} proposalType
 * @param {ActionParam.PrimitiveType<"timestamp">} submittedAt
 * @param {ActionParam.PrimitiveType<"string">} [targetResidentId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface submitCareProposal extends ActionDefinition<submitCareProposal.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'submitCareProposal';
    description: "Creates a new CareProposal with effect 'propose' targeting a verified ResidentRecord, initiating the Governor pipeline.";
    displayName: 'Submit Care Proposal';
    modifiedEntities: {
      CareProposal: {
        created: true;
        modified: false;
      };
    };
    parameters: submitCareProposal.ParamsDefinition;
    rid: 'ri.action.submit-care-proposal';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'submit-care-proposal';

    signatures: submitCareProposal.Signatures;
  };
  apiName: 'submitCareProposal';
  type: 'action';
  unsanitizedApiName: 'submit-care-proposal';
  osdkMetadata: typeof $osdkMetadata;
}

export const submitCareProposal: submitCareProposal = {
  apiName: 'submitCareProposal',
  type: 'action',
  unsanitizedApiName: 'submit-care-proposal',
  osdkMetadata: $osdkMetadata,
};
