import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace createModelingProject {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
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
    isRecoverable: {
      displayName: 'IsRecoverable';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastModifiedAt: {
      displayName: 'LastModifiedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    projectName: {
      displayName: 'ProjectName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    redoDepth: {
      displayName: 'RedoDepth';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    renderBackend: {
      displayName: 'RenderBackend';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    undoDepth: {
      displayName: 'UndoDepth';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
   * Initialize a new interactive polygon-modeling project with a selected rendering backend and scene configuration.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isRecoverable?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastModifiedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly projectName: ActionParam.PrimitiveType<'string'>;

    readonly redoDepth?: ActionParam.PrimitiveType<'integer'> | null;

    readonly renderBackend: ActionParam.PrimitiveType<'string'>;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly undoDepth: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Initialize a new interactive polygon-modeling project with a selected rendering backend and scene configuration.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: createModelingProject.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<createModelingProject.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Initialize a new interactive polygon-modeling project with a selected rendering backend and scene configuration.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isRecoverable]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastModifiedAt]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} projectName
 * @param {ActionParam.PrimitiveType<"integer">} [redoDepth]
 * @param {ActionParam.PrimitiveType<"string">} renderBackend
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"integer">} undoDepth
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface createModelingProject extends ActionDefinition<createModelingProject.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'createModelingProject';
    description: 'Initialize a new interactive polygon-modeling project with a selected rendering backend and scene configuration.';
    displayName: 'Create Modeling Project';
    modifiedEntities: {
      ModelingProject: {
        created: true;
        modified: false;
      };
    };
    parameters: createModelingProject.ParamsDefinition;
    rid: 'ri.action.create-modeling-project';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'create-modeling-project';

    signatures: createModelingProject.Signatures;
  };
  apiName: 'createModelingProject';
  type: 'action';
  unsanitizedApiName: 'create-modeling-project';
  osdkMetadata: typeof $osdkMetadata;
}

export const createModelingProject: createModelingProject = {
  apiName: 'createModelingProject',
  type: 'action',
  unsanitizedApiName: 'create-modeling-project',
  osdkMetadata: $osdkMetadata,
};
