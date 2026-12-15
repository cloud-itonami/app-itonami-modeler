export const REPO_FULL_NAME = "cloud-itonami/app-itonami-modeler" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-modeler-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.polygonmodeler" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiModeler" as const;
export const ONTOLOGY_DISPLAY_NAME = "Kami Polygon Modeler Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for interactive polygon-modeling projects, mesh assets, topology edits, rendering pipelines, and material workflows within the kami-app-modeler application." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/polygon-modeler-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ModelingProject": "entityId",
  "MeshAsset": "entityId",
  "TopologyEdit": "entityId",
  "RenderPipeline": "entityId",
  "MaterialDefinition": "entityId",
  "DocumentBundle": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "create-modeling-project": {
    "objectType": "ModelingProject",
    "primaryKey": "entityId"
  },
  "upload-mesh-asset": {
    "objectType": "MeshAsset",
    "primaryKey": "entityId"
  },
  "apply-topology-edit": {
    "objectType": "TopologyEdit",
    "primaryKey": "entityId"
  },
  "configure-render-pipeline": {
    "objectType": "RenderPipeline",
    "primaryKey": "entityId"
  },
  "publish-document-bundle": {
    "objectType": "DocumentBundle",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
