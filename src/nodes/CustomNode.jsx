import { Handle, Position } from "reactflow";

export default function CustomNode({ data }) {
  const colors = {
    start: "bg-green-100 border-green-400 text-green-700",
    task: "bg-blue-100 border-blue-400 text-blue-700",
    approval: "bg-yellow-100 border-yellow-400 text-yellow-700",
    automated: "bg-purple-100 border-purple-400 text-purple-700",
    end: "bg-red-100 border-red-400 text-red-700",
  };

  const nodeStyle =
    colors[data.nodeType] || "bg-gray-100 border-gray-400 text-gray-700";

  const metadataPreview = Array.isArray(data.metadata)
    ? data.metadata
        .filter((item) => item.key || item.value)
        .map((item) => `${item.key}: ${item.value}`)
        .join(", ")
    : "";

  const customFieldsPreview = Array.isArray(data.customFields)
    ? data.customFields
        .filter((item) => item.key || item.value)
        .map((item) => `${item.key}: ${item.value}`)
        .join(", ")
    : "";

  return (
    <div
      className={`min-w-[180px] max-w-[220px] rounded-xl border-2 px-4 py-3 shadow-md hover:shadow-lg transition ${nodeStyle}`}
    >
      <Handle type="target" position={Position.Top} />

      <div className="text-[11px] font-semibold uppercase mb-1 opacity-80">
        {data.nodeType}
      </div>

      <div className="text-sm font-bold mb-2 break-words">
        {data.label}
      </div>

      <div className="text-xs space-y-1">
        {data.nodeType === "start" && metadataPreview && (
          <p className="break-words">
            <span className="font-semibold">Meta:</span> {metadataPreview}
          </p>
        )}

        {data.nodeType === "task" && (
          <>
            {data.assignee && (
              <p className="break-words">
                <span className="font-semibold">Assignee:</span> {data.assignee}
              </p>
            )}
            {data.dueDate && (
              <p>
                <span className="font-semibold">Due:</span> {data.dueDate}
              </p>
            )}
            {customFieldsPreview && (
              <p className="break-words">
                <span className="font-semibold">Fields:</span> {customFieldsPreview}
              </p>
            )}
          </>
        )}

        {data.nodeType === "approval" && (
          <>
            {data.approverRole && (
              <p className="break-words">
                <span className="font-semibold">Role:</span> {data.approverRole}
              </p>
            )}
            {data.threshold && (
              <p>
                <span className="font-semibold">Threshold:</span> {data.threshold}
              </p>
            )}
          </>
        )}

        {data.nodeType === "automated" && data.action && (
          <p className="break-words">
            <span className="font-semibold">Action:</span> {data.action}
          </p>
        )}

        {data.nodeType === "end" && data.endMessage && (
          <p className="break-words">
            <span className="font-semibold">Message:</span> {data.endMessage}
          </p>
        )}
      </div>

      <Handle type="source" position={Position.Bottom} />
    </div>
  );
}