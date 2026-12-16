<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-modeler — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-modeler-v1`
- **Display Name**: Kami Polygon Modeler Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `polygonModelingToRepositoryAnchor` -> `gov.RepositoryAnchor`, `polygonModelingToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 2 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `ModelingProject` (PK: `entityId`) — Top-level container for an interactive polygon-modeling session, tracking scene state, undo/redo depth, and rendering backend selection.
- `TopologyEdit` (PK: `entityId`) — An immutable topology edit record executed through kami-engine-modeling, capturing BSP Boolean workflows, sketch constraints, and modifier operations.
- `MeshAsset` (PK: `entityId`) — An arbitrary vertex/index mesh uploaded into the WebGPU rendering pipeline, with provenance tracking and format metadata.
- `RenderPipeline` (PK: `entityId`) — Configuration for the WebGPU-first / WebGL2-fallback rendering pipeline, including draw-call strategy and performance metrics.
- `DocumentBundle` (PK: `entityId`) — A published document bundle containing the self-contained HTML application, with IPFS content-addressing and archive status.
- `MaterialDefinition` (PK: `entityId`) — UV/image material definition used in the rendering pipeline, supporting non-destructive material application to mesh assets.
