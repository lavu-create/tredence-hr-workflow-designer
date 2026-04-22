import { useState, useCallback } from "react";
import { addEdge } from "reactflow";
import Sidebar from "./components/Sidebar";
import WorkflowCanvas from "./components/WorkflowCanvas";
import NodeConfigPanel from "./components/NodeConfigPanel";
import SandboxPanel from "./components/SandboxPanel";

const createNodeData = (type, label) => {
  const base = {
    label,
    nodeType: type,
  };

  if (type === "start") {
    return {
      ...base,
      metadata: [{ key: "", value: "" }],
    };
  }

  if (type === "task") {
    return {
      ...base,
      description: "",
      assignee: "",
      dueDate: "",
      customFields: [{ key: "", value: "" }],
    };
  }

  if (type === "approval") {
    return {
      ...base,
      approverRole: "",
      threshold: "",
    };
  }

  if (type === "automated") {
    return {
      ...base,
      action: "",
      params: "",
    };
  }

  if (type === "end") {
    return {
      ...base,
      endMessage: "",
      summary: false,
    };
  }

  return base;
};

const initialNodes = [
  {
    id: "1",
    position: { x: 300, y: 150 },
    data: createNodeData("start", "Start Node"),
    type: "custom",
  },
];

const initialEdges = [];

export default function App() {
  const [nodes, setNodes] = useState(initialNodes);
  const [edges, setEdges] = useState(initialEdges);
  const [selectedNode, setSelectedNode] = useState(null);

  const onConnect = useCallback(
    (params) =>
      setEdges((eds) =>
        addEdge(
          {
            ...params,
            animated: true,
            style: { stroke: "#6366f1", strokeWidth: 2 },
          },
          eds
        )
      ),
    []
  );

  const addNode = (type, label) => {
    const newNode = {
      id: `${Date.now()}`,
      position: {
        x: 250 + Math.random() * 150,
        y: 120 + Math.random() * 150,
      },
      data: createNodeData(type, label),
      type: "custom",
    };

    setNodes((prev) => [...prev, newNode]);
  };

  const updateNode = (id, newData) => {
    setNodes((prev) =>
      prev.map((node) =>
        node.id === id
          ? { ...node, data: { ...node.data, ...newData } }
          : node
      )
    );

    setSelectedNode((prev) =>
      prev && prev.id === id
        ? { ...prev, data: { ...prev.data, ...newData } }
        : prev
    );
  };

  return (
    <div className="h-screen flex flex-col">
      <div className="h-14 bg-white border-b flex items-center justify-between px-4">
        <h1 className="text-lg font-semibold">
          HR Workflow Designer
        </h1>
        <span className="text-sm text-slate-500">
          Lavanya • Full Stack Intern Project
        </span>
      </div>
      <div className="flex flex-1">
        <Sidebar addNode={addNode} />
        <div className="flex-1 relative">
          <WorkflowCanvas
            nodes={nodes}
            setNodes={setNodes}
            edges={edges}
            setEdges={setEdges}
            onConnect={onConnect}
            setSelectedNode={setSelectedNode}
          />
          <SandboxPanel nodes={nodes} edges={edges} />
        </div>
        <NodeConfigPanel
          selectedNode={selectedNode}
          updateNode={updateNode}
        />
      </div>
    </div>
  );
}