# @ajrak/canvas-builder

A node-based workflow canvas on React Flow: nodes, edges, handles, toolbars, a node palette and validation.

Part of [Ajrak](https://ahmedbilal5.github.io/ajrak/), a free, open-source design system on top of MUI.

```bash
pnpm add @ajrak/canvas-builder @xyflow/react react-dnd react-dnd-html5-backend @mui/material @emotion/react @emotion/styled
```

Set up the theme first: see [Installation](https://ahmedbilal5.github.io/ajrak/docs/foundations/installation/).

```tsx
import { AjrakCanvasBuilder } from "@ajrak/canvas-builder";
import { addEdge, applyEdgeChanges, applyNodeChanges } from "@xyflow/react";
import { DndProvider } from "react-dnd";
import { HTML5Backend } from "react-dnd-html5-backend";

<DndProvider backend={HTML5Backend}>
  <AjrakCanvasBuilder
    mode="edit"
    nodes={nodes}
    edges={edges}
    nodeTypes={nodeTypes}
    onNodesChange={(changes) => setNodes((n) => applyNodeChanges(changes, n))}
    onEdgesChange={(changes) => setEdges((e) => applyEdgeChanges(changes, e))}
    onConnect={(connection) => setEdges((e) => addEdge(connection, e))}
  />
</DndProvider>;
```

Documentation: [https://ahmedbilal5.github.io/ajrak/docs/kits/canvas-builder/](https://ahmedbilal5.github.io/ajrak/docs/kits/canvas-builder/)

## License

MIT
