export const REPO_FULL_NAME = "cloud-itonami/app-itonami-modeler" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-modeler-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.polygonmodeling" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiModeler" as const;
export const ONTOLOGY_DISPLAY_NAME = "Kami Polygon Modeler Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for interactive polygon modeling projects, topology edits, mesh assets, render pipelines, and document bundles within the kami-engine-modeling pipeline." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "polygonModelingToRepositoryAnchor",
    "fromObject": "ModelingProject",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "polygonModelingToCanonicalParent",
    "fromObject": "ModelingProject",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 2 as const;
export const SDK_PACKAGE_NAME = "@itonami/polygon-modeling-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ModelingProject": "entityId",
  "TopologyEdit": "entityId",
  "MeshAsset": "entityId",
  "RenderPipeline": "entityId",
  "DocumentBundle": "entityId",
  "MaterialDefinition": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "create-modeling-project": {
    "objectType": "ModelingProject",
    "primaryKey": "entityId"
  },
  "apply-topology-edit": {
    "objectType": "TopologyEdit",
    "primaryKey": "entityId"
  },
  "upload-mesh-asset": {
    "objectType": "MeshAsset",
    "primaryKey": "entityId"
  },
  "configure-render-pipeline": {
    "objectType": "RenderPipeline",
    "primaryKey": "entityId"
  },
  "publish-document-bundle": {
    "objectType": "DocumentBundle",
    "primaryKey": "entityId"
  },
  "define-material": {
    "objectType": "MaterialDefinition",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
