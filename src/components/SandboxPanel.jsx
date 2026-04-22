import { useState } from "react";
import { simulateWorkflowApi } from "../api/mockApi";

export default function SandboxPanel({ nodes, edges }) {
  const [logs, setLogs] = useState([]);

  const hasCycle = () => {
    const graph = {};
    const visited = new Set();
    const visiting = new Set();

    nodes.forEach((node) => {
      graph[node.id] = [];
    });

    edges.forEach((edge) => {
      if (graph[edge.source]) {
        graph[edge.source].push(edge.target);
      }
    });

    const dfs = (nodeId) => {
      if (visiting.has(nodeId)) return true;
      if (visited.has(nodeId)) return false;

      visiting.add(nodeId);

      for (const neighbor of graph[nodeId] || []) {
        if (dfs(neighbor)) return true;
      }

      visiting.delete(nodeId);
      visited.add(nodeId);
      return false;
    };

    for (const node of nodes) {
      if (dfs(node.id)) return true;
    }

    return false;
  };

  const validateWorkflow = () => {
    if (nodes.length === 0) return "No nodes present";
  
    const startNodes = nodes.filter((n) => n.data.nodeType === "start");
    if (startNodes.length === 0) return "No Start Node found";
    if (startNodes.length > 1) return "Multiple Start Nodes not allowed";

    if (edges.length === 0) return "No connections between nodes";

    const connectedNodeIds = new Set();
    edges.forEach((edge) => {
      connectedNodeIds.add(edge.source);
      connectedNodeIds.add(edge.target);
    });

    const disconnected = nodes.filter((node) => !connectedNodeIds.has(node.id));
    if (disconnected.length > 0) {
      return "Some nodes are disconnected";
    }

    if (hasCycle()) {
      return "Workflow contains a cycle";
    }
 
    return null;
  };

  const serializeWorkflow = () => {
    return {
        nodes: nodes.map((n) => ({
            id: n.id,
            type: n.data.nodeType,
            data: n.data,
        })),
        edges: edges.map((e) => ({
          source: e.source,
          target: e.target,
        })),
    };
  };

  const runSimulation = async () => {
    const error = validateWorkflow();

    if (error) {
      setLogs([{ type: "error", message: error }]);
      return;
    }

    const workflow = serializeWorkflow();
    const result = await simulateWorkflowApi(workflow);
    setLogs(result);
  };

  return (
    <div
      className="absolute bottom-0 left-0 right-0 h-56 bg-white border-t"
      style={{ pointerEvents: "none" }}
    >
      <div className="h-full flex flex-col p-4">
        <div className="flex justify-between items-center mb-2 shrink-0">
          <h2 className="font-semibold">Workflow Sandbox</h2>
          <button
            onClick={runSimulation}
            style={{ pointerEvents: "auto" }}
            className="bg-indigo-500 text-white px-3 py-1 rounded"
          >
            Run
          </button>
        </div>

        <div
          className="flex-1 overflow-y-auto text-sm space-y-1 pr-2"
          style={{ pointerEvents: "auto" }}
        >
          {logs.length === 0 && (
            <p className="text-slate-400">Run workflow to see execution logs</p>
          )}

          {logs.map((log, i) => (
            <div
              key={i}
              className={log.type === "error" ? "text-red-500" : "text-green-600"}
            >
              {log.message}
            </div>
          ))}
 
          <div className="mt-3">
            <p className="text-xs font-semibold text-slate-600 mb-1">
              Serialized Workflow JSON
            </p>
            <pre className="text-xs bg-slate-100 p-2 rounded overflow-x-auto whitespace-pre-wrap break-words">
              {JSON.stringify(serializeWorkflow(), null, 2)}
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
}