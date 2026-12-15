import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace uploadMeshAsset {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    boundingVolumeDiagonal: {
      displayName: 'BoundingVolumeDiagonal';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
    exchangeFormat: {
      displayName: 'ExchangeFormat';
      multiplicity: false;
      nullable: true;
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
    indexCount: {
      displayName: 'IndexCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    meshName: {
      displayName: 'MeshName';
      multiplicity: false;
      nullable: false;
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
    vertexCount: {
      displayName: 'VertexCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
  };

  /**
   * Upload an arbitrary vertex/index mesh into the WebGPU rendering pipeline and register it as a mesh asset.
   */
  export interface Params {
    readonly boundingVolumeDiagonal?: ActionParam.PrimitiveType<'double'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly exchangeFormat?: ActionParam.PrimitiveType<'string'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly indexCount: ActionParam.PrimitiveType<'integer'>;

    readonly meshName: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly vertexCount: ActionParam.PrimitiveType<'integer'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Upload an arbitrary vertex/index mesh into the WebGPU rendering pipeline and register it as a mesh asset.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: uploadMeshAsset.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<uploadMeshAsset.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Upload an arbitrary vertex/index mesh into the WebGPU rendering pipeline and register it as a mesh asset.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} [boundingVolumeDiagonal]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} [exchangeFormat]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"integer">} indexCount
 * @param {ActionParam.PrimitiveType<"string">} meshName
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"integer">} vertexCount
 */
export interface uploadMeshAsset extends ActionDefinition<uploadMeshAsset.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'uploadMeshAsset';
    description: 'Upload an arbitrary vertex/index mesh into the WebGPU rendering pipeline and register it as a mesh asset.';
    displayName: 'Upload Mesh Asset';
    modifiedEntities: {
      MeshAsset: {
        created: true;
        modified: false;
      };
    };
    parameters: uploadMeshAsset.ParamsDefinition;
    rid: 'ri.action.upload-mesh-asset';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'upload-mesh-asset';

    signatures: uploadMeshAsset.Signatures;
  };
  apiName: 'uploadMeshAsset';
  type: 'action';
  unsanitizedApiName: 'upload-mesh-asset';
  osdkMetadata: typeof $osdkMetadata;
}

export const uploadMeshAsset: uploadMeshAsset = {
  apiName: 'uploadMeshAsset',
  type: 'action',
  unsanitizedApiName: 'upload-mesh-asset',
  osdkMetadata: $osdkMetadata,
};
