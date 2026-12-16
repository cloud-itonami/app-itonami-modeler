import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objModelingProject = defineObject({
  apiName: "ModelingProject",
  displayName: "Modeling Project",
  pluralDisplayName: "Modeling Projects",
  description: "Top-level container for an interactive polygon-modeling session, tracking scene state, undo/redo depth, and rendering backend selection.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    projectName: str(),
    renderBackend: str(),
    undoDepth: int(),
    redoDepth: int(),
    isRecoverable: bool(),
    lastModifiedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTopologyEdit = defineObject({
  apiName: "TopologyEdit",
  displayName: "Topology Edit",
  pluralDisplayName: "Topology Edits",
  description: "An immutable topology edit record executed through kami-engine-modeling, capturing BSP Boolean workflows, sketch constraints, and modifier operations.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    editType: str(),
    isImmutable: bool(),
    appliedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMeshAsset = defineObject({
  apiName: "MeshAsset",
  displayName: "Mesh Asset",
  pluralDisplayName: "Mesh Assets",
  description: "An arbitrary vertex/index mesh uploaded into the WebGPU rendering pipeline, with provenance tracking and format metadata.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    assetName: str(),
    vertexCount: int(),
    triangleCount: int(),
    format: str(),
    provenanceUri: str(),
    uploadedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRenderPipeline = defineObject({
  apiName: "RenderPipeline",
  displayName: "Render Pipeline",
  pluralDisplayName: "Render Pipelines",
  description: "Configuration for the WebGPU-first / WebGL2-fallback rendering pipeline, including draw-call strategy and performance metrics.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    pipelineName: str(),
    firstSubmissionMs: dbl(),
    p95SubmitMs: dbl(),
    usesInstanceBuffer: bool(),
    configuredAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDocumentBundle = defineObject({
  apiName: "DocumentBundle",
  displayName: "Document Bundle",
  pluralDisplayName: "Document Bundles",
  description: "A published document bundle containing the self-contained HTML application, with IPFS content-addressing and archive status.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    bundleCid: str(),
    bundleSizeBytes: int(),
    webStatus: str(),
    isArchived: bool(),
    publishedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMaterialDefinition = defineObject({
  apiName: "MaterialDefinition",
  displayName: "Material Definition",
  pluralDisplayName: "Material Definitions",
  description: "UV/image material definition used in the rendering pipeline, supporting non-destructive material application to mesh assets.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    materialName: str(),
    uvMapUri: str(),
    isNonDestructive: bool(),
    roughness: dbl(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkProjectContainsTopologyEdit = defineLink({
  apiName: "projectContainsTopologyEdit",
  one: {
    object: objModelingProject,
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
      apiName: "parentProject",
      displayName: "parentProject",
      pluralDisplayName: "parentProject",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProjectReferencesMeshAsset = defineLink({
  apiName: "projectReferencesMeshAsset",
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

export const linkRenderPipelineServesProject = defineLink({
  apiName: "renderPipelineServesProject",
  one: {
    object: objRenderPipeline,
    metadata: {
      apiName: "servedProjects",
      displayName: "servedProjects",
      pluralDisplayName: "servedProjects",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objModelingProject,
    metadata: {
      apiName: "servingPipeline",
      displayName: "servingPipeline",
      pluralDisplayName: "servingPipeline",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDocumentBundlePublishesProject = defineLink({
  apiName: "documentBundlePublishesProject",
  one: {
    object: objDocumentBundle,
    metadata: {
      apiName: "publishedProjects",
      displayName: "publishedProjects",
      pluralDisplayName: "publishedProjects",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objModelingProject,
    metadata: {
      apiName: "sourceProject",
      displayName: "sourceProject",
      pluralDisplayName: "sourceProject",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMaterialDefinitionAppliedToMesh = defineLink({
  apiName: "materialDefinitionAppliedToMesh",
  one: {
    object: objMaterialDefinition,
    metadata: {
      apiName: "appliedMeshAssets",
      displayName: "appliedMeshAssets",
      pluralDisplayName: "appliedMeshAssets",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMeshAsset,
    metadata: {
      apiName: "targetMeshAsset",
      displayName: "targetMeshAsset",
      pluralDisplayName: "targetMeshAsset",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "polygonModelingToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "polygonModelingGovernedRecords",
      displayName: "polygonModelingGovernedRecords",
      pluralDisplayName: "polygonModelingGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objModelingProject,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "polygonModelingToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "polygonModelingDomainItems",
      displayName: "polygonModelingDomainItems",
      pluralDisplayName: "polygonModelingDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objModelingProject,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionCreateModelingProject = defineCreateObjectAction({
  objectType: objModelingProject,
  apiName: "create-modeling-project",
  displayName: "Create Modeling Project",
  description: "Initialize a new interactive polygon-modeling project with a selected rendering backend and scene configuration.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    projectName: reqStr(),
    renderBackend: reqStr(),
    undoDepth: reqInt(),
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
  description: "Execute an immutable topology edit through kami-engine-modeling, enforcing validation digest and execution mode governance.",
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

export const actionUploadMeshAsset = defineCreateObjectAction({
  objectType: objMeshAsset,
  apiName: "upload-mesh-asset",
  displayName: "Upload Mesh Asset",
  description: "Upload an arbitrary vertex/index mesh into the WebGPU rendering pipeline with provenance tracking.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    assetName: reqStr(),
    vertexCount: reqInt(),
    triangleCount: reqInt(),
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
  description: "Set up the WebGPU-first / WebGL2-fallback rendering pipeline with draw-call strategy and performance thresholds.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    pipelineName: reqStr(),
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
  description: "Publish a self-contained document bundle to IPFS with content-addressing and archive status tracking.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    bundleCid: reqStr(),
    bundleSizeBytes: reqInt(),
    webStatus: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDefineMaterial = defineCreateObjectAction({
  objectType: objMaterialDefinition,
  apiName: "define-material",
  displayName: "Define Material",
  description: "Create a UV/image material definition for non-destructive application to mesh assets.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    materialName: reqStr(),
    uvMapUri: reqStr(),
    isNonDestructive: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
