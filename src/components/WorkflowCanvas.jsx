import {
  ReactFlow,
  Background,
  Controls,
  MiniMap,
  applyNodeChanges,
  applyEdgeChanges,
} from "reactflow";
import "reactflow/dist/style.css";
import { useCallback } from "react";
import CustomNode from "../nodes/CustomNode";

const nodeTypes = {
  custom: CustomNode,
};

export default function WorkflowCanvas({
  nodes,
  setNodes,
  edges,
  setEdges,
  onConnect,
  setSelectedNode,
}) {
  const onNodesChange = useCallback(
    (changes) => {
      setNodes((nds) => applyNodeChanges(changes, nds));
    },
    [setNodes]
  );

  const onEdgesChange = useCallback(
    (changes) => {
      setEdges((eds) => applyEdgeChanges(changes, eds));
    },
    [setEdges]
  );

  return (
    <div className="w-full h-full">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        nodeTypes={nodeTypes}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        onNodeClick={(_, node) => setSelectedNode(node)}
        fitView
      >
        {nodes.length === 0 && (
            <div className="absolute inset-0 flex items-center justify-center text-slate-400">
                Add nodes from the left to start building workflow
            </div>
        )}
        <Background />
        <Controls />
        <MiniMap />
      </ReactFlow>
    </div>
  );
}