import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace publishDocumentBundle {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    bundleCid: {
      displayName: 'BundleCid';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    bundleSizeBytes: {
      displayName: 'BundleSizeBytes';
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
    isDeterministic: {
      displayName: 'IsDeterministic';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    publishedAt: {
      displayName: 'PublishedAt';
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
    webStatus: {
      displayName: 'WebStatus';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
  };

  /**
   * Build and publish a self-contained document bundle to IPFS with deterministic content-addressing.
   */
  export interface Params {
    readonly bundleCid: ActionParam.PrimitiveType<'string'>;

    readonly bundleSizeBytes: ActionParam.PrimitiveType<'integer'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isDeterministic?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly publishedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly webStatus: ActionParam.PrimitiveType<'integer'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Build and publish a self-contained document bundle to IPFS with deterministic content-addressing.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: publishDocumentBundle.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<publishDocumentBundle.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Build and publish a self-contained document bundle to IPFS with deterministic content-addressing.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} bundleCid
 * @param {ActionParam.PrimitiveType<"integer">} bundleSizeBytes
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isDeterministic]
 * @param {ActionParam.PrimitiveType<"timestamp">} [publishedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"integer">} webStatus
 */
export interface publishDocumentBundle extends ActionDefinition<publishDocumentBundle.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'publishDocumentBundle';
    description: 'Build and publish a self-contained document bundle to IPFS with deterministic content-addressing.';
    displayName: 'Publish Document Bundle';
    modifiedEntities: {
      DocumentBundle: {
        created: true;
        modified: false;
      };
    };
    parameters: publishDocumentBundle.ParamsDefinition;
    rid: 'ri.action.publish-document-bundle';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'publish-document-bundle';

    signatures: publishDocumentBundle.Signatures;
  };
  apiName: 'publishDocumentBundle';
  type: 'action';
  unsanitizedApiName: 'publish-document-bundle';
  osdkMetadata: typeof $osdkMetadata;
}

export const publishDocumentBundle: publishDocumentBundle = {
  apiName: 'publishDocumentBundle',
  type: 'action',
  unsanitizedApiName: 'publish-document-bundle',
  osdkMetadata: $osdkMetadata,
};
