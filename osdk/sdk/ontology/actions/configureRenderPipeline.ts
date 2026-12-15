import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace configureRenderPipeline {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    backend: {
      displayName: 'Backend';
      multiplicity: false;
      nullable: false;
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
    firstSubmissionMs: {
      displayName: 'FirstSubmissionMs';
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
    instanceCount: {
      displayName: 'InstanceCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    p95SubmitMs: {
      displayName: 'P95SubmitMs';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    residentTriangles: {
      displayName: 'ResidentTriangles';
      multiplicity: false;
      nullable: true;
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
   * Set up a rendering pipeline with WebGPU-first or WebGL2-fallback backend and record performance metrics.
   */
  export interface Params {
    readonly backend: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly firstSubmissionMs: ActionParam.PrimitiveType<'double'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly instanceCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly p95SubmitMs: ActionParam.PrimitiveType<'double'>;

    readonly residentTriangles?: ActionParam.PrimitiveType<'integer'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Set up a rendering pipeline with WebGPU-first or WebGL2-fallback backend and record performance metrics.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: configureRenderPipeline.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<configureRenderPipeline.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Set up a rendering pipeline with WebGPU-first or WebGL2-fallback backend and record performance metrics.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} backend
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"double">} firstSubmissionMs
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"integer">} [instanceCount]
 * @param {ActionParam.PrimitiveType<"double">} p95SubmitMs
 * @param {ActionParam.PrimitiveType<"integer">} [residentTriangles]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface configureRenderPipeline extends ActionDefinition<configureRenderPipeline.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'configureRenderPipeline';
    description: 'Set up a rendering pipeline with WebGPU-first or WebGL2-fallback backend and record performance metrics.';
    displayName: 'Configure Render Pipeline';
    modifiedEntities: {
      RenderPipeline: {
        created: true;
        modified: false;
      };
    };
    parameters: configureRenderPipeline.ParamsDefinition;
    rid: 'ri.action.configure-render-pipeline';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'configure-render-pipeline';

    signatures: configureRenderPipeline.Signatures;
  };
  apiName: 'configureRenderPipeline';
  type: 'action';
  unsanitizedApiName: 'configure-render-pipeline';
  osdkMetadata: typeof $osdkMetadata;
}

export const configureRenderPipeline: configureRenderPipeline = {
  apiName: 'configureRenderPipeline',
  type: 'action',
  unsanitizedApiName: 'configure-render-pipeline',
  osdkMetadata: $osdkMetadata,
};
