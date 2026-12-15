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
  description: "Common governed interface for cloud-itonami/app-itonami-modeler under ADR-2608130100 and ADR-0093.",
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

export const objModelingProject = defineObject({
  apiName: "ModelingProject",
  displayName: "Modeling Project",
  pluralDisplayName: "Modeling Projects",
  description: "A top-level interactive polygon-modeling session or project that aggregates meshes, topology edits, and rendering configuration.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    projectName: str(),
    blueprintId: str(),
    isicRev5Code: str(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMeshAsset = defineObject({
  apiName: "MeshAsset",
  displayName: "Mesh Asset",
  pluralDisplayName: "Mesh Assets",
  description: "An arbitrary vertex/index mesh uploaded into the WebGPU rendering pipeline, representing a 3D polygon model.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    meshName: str(),
    vertexCount: int(),
    indexCount: int(),
    boundingVolumeDiagonal: dbl(),
    exchangeFormat: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTopologyEdit = defineObject({
  apiName: "TopologyEdit",
  displayName: "Topology Edit",
  pluralDisplayName: "Topology Edits",
  description: "An immutable topology edit operation executed through kami-engine-modeling, such as BSP Boolean workflows or non-destructive modifiers.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    editType: str(),
    isImmutable: bool(),
    appliedAt: ts(),
    undoDepth: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRenderPipeline = defineObject({
  apiName: "RenderPipeline",
  displayName: "Render Pipeline",
  pluralDisplayName: "Render Pipelines",
  description: "A rendering pipeline configuration targeting WebGPU-first with WebGL2 fallback, including performance metrics and draw-call strategy.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    backend: str(),
    firstSubmissionMs: dbl(),
    p95SubmitMs: dbl(),
    instanceCount: int(),
    residentTriangles: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMaterialDefinition = defineObject({
  apiName: "MaterialDefinition",
  displayName: "Material Definition",
  pluralDisplayName: "Material Definitions",
  description: "A UV/image material definition applied to mesh assets, including texture mapping and shader parameters.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    materialName: str(),
    uvChannel: int(),
    imageUri: str(),
    isProcedural: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDocumentBundle = defineObject({
  apiName: "DocumentBundle",
  displayName: "Document Bundle",
  pluralDisplayName: "Document Bundles",
  description: "A self-contained document bundle produced by the kotoba.app build system, published to IPFS with deterministic content-addressing.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    bundleCid: str(),
    bundleSizeBytes: int(),
    webStatus: int(),
    publishedAt: ts(),
    isDeterministic: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkProjectContainsMesh = defineLink({
  apiName: "projectContainsMesh",
  one: {
    object: objModelingProject,
    metadata: {
      apiName: "meshAssets",
      displayName: "meshAssets",
      pluralDisplayName: "meshAssets",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMeshAsset,
    metadata: {
      apiName: "parentProject",
      displayName: "parentProject",
      pluralDisplayName: "parentProject",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMeshHasTopologyEdit = defineLink({
  apiName: "meshHasTopologyEdit",
  one: {
    object: objMeshAsset,
    metadata: {
      apiName: "topologyEdits",
      displayName: "topologyEdits",
      pluralDisplayName: "topologyEdits",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTopologyEdit,
    metadata: {
      apiName: "parentMesh",
      displayName: "parentMesh",
      pluralDisplayName: "parentMesh",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMeshUsesMaterial = defineLink({
  apiName: "meshUsesMaterial",
  one: {
    object: objMeshAsset,
    metadata: {
      apiName: "materials",
      displayName: "materials",
      pluralDisplayName: "materials",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMaterialDefinition,
    metadata: {
      apiName: "parentMesh",
      displayName: "parentMesh",
      pluralDisplayName: "parentMesh",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProjectUsesRenderPipeline = defineLink({
  apiName: "projectUsesRenderPipeline",
  one: {
    object: objModelingProject,
    metadata: {
      apiName: "renderPipelines",
      displayName: "renderPipelines",
      pluralDisplayName: "renderPipelines",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRenderPipeline,
    metadata: {
      apiName: "parentProject",
      displayName: "parentProject",
      pluralDisplayName: "parentProject",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProjectProducesBundle = defineLink({
  apiName: "projectProducesBundle",
  one: {
    object: objModelingProject,
    metadata: {
      apiName: "documentBundles",
      displayName: "documentBundles",
      pluralDisplayName: "documentBundles",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDocumentBundle,
    metadata: {
      apiName: "parentProject",
      displayName: "parentProject",
      pluralDisplayName: "parentProject",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionCreateModelingProject = defineCreateObjectAction({
  objectType: objModelingProject,
  apiName: "create-modeling-project",
  displayName: "Create Modeling Project",
  description: "Initialize a new interactive polygon-modeling project with a blueprint reference and ISIC classification.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    projectName: reqStr(),
    blueprintId: reqStr(),
    isicRev5Code: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUploadMeshAsset = defineCreateObjectAction({
  objectType: objMeshAsset,
  apiName: "upload-mesh-asset",
  displayName: "Upload Mesh Asset",
  description: "Upload an arbitrary vertex/index mesh into the WebGPU rendering pipeline and register it as a mesh asset.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    meshName: reqStr(),
    vertexCount: reqInt(),
    indexCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApplyTopologyEdit = defineCreateObjectAction({
  objectType: objTopologyEdit,
  apiName: "apply-topology-edit",
  displayName: "Apply Topology Edit",
  description: "Execute an immutable topology edit (BSP Boolean, modifier, or sketch constraint) through kami-engine-modeling.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    editType: reqStr(),
    isImmutable: reqBool(),
    appliedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionConfigureRenderPipeline = defineCreateObjectAction({
  objectType: objRenderPipeline,
  apiName: "configure-render-pipeline",
  displayName: "Configure Render Pipeline",
  description: "Set up a rendering pipeline with WebGPU-first or WebGL2-fallback backend and record performance metrics.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    backend: reqStr(),
    firstSubmissionMs: reqDbl(),
    p95SubmitMs: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPublishDocumentBundle = defineCreateObjectAction({
  objectType: objDocumentBundle,
  apiName: "publish-document-bundle",
  displayName: "Publish Document Bundle",
  description: "Build and publish a self-contained document bundle to IPFS with deterministic content-addressing.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    bundleCid: reqStr(),
    bundleSizeBytes: reqInt(),
    webStatus: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
