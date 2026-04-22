import { useEffect, useState } from "react";
import { getAutomations } from "../api/mockApi";

export default function NodeConfigPanel({ selectedNode, updateNode }) {
  const [form, setForm] = useState({});
  const [automationOptions, setAutomationOptions] = useState([]);

  useEffect(() => {
    getAutomations().then((data) => {
      setAutomationOptions(data);
    });
  }, []);

  useEffect(() => {
    if (selectedNode) {
      setForm(selectedNode.data || {});
    }
  }, [selectedNode]);

  const handleChange = (key, value) => {
    setForm((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  const updateKeyValuePair = (field, index, key, value) => {
    const updated = [...(form[field] || [])];
    updated[index] = {
      ...updated[index],
      [key]: value,
    };
    setForm((prev) => ({
      ...prev,
      [field]: updated,
    }));
  };

  const addKeyValuePair = (field) => {
    setForm((prev) => ({
      ...prev,
      [field]: [...(prev[field] || []), { key: "", value: "" }],
    }));
  };

  const removeKeyValuePair = (field, index) => {
    const updated = [...(form[field] || [])];
    updated.splice(index, 1);
    setForm((prev) => ({
      ...prev,
      [field]: updated,
    }));
  };

  const selectedAutomation = automationOptions.find(
    (item) => item.id === form.action
  );

  if (!selectedNode) {
    return (
      <div className="w-80 bg-white border-l border-slate-200 p-4 overflow-y-auto">
        <h2 className="text-xl font-semibold mb-4">Node Config</h2>
        <p className="text-slate-500">Select a node to edit its settings.</p>
      </div>
    );
  }

  const type = selectedNode.data.nodeType;

  return (
    <div className="w-80 bg-white border-l border-slate-200 p-4 overflow-y-auto">
      <h2 className="text-xl font-semibold mb-4">Node Config</h2>

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-1">Label</label>
          <input
            value={form.label || ""}
            onChange={(e) => handleChange("label", e.target.value)}
            className="w-full p-2 border rounded"
          />
        </div>

        {type === "start" && (
            <div>
                <label className="block text-sm font-medium mb-2">Metadata</label>
                
                <div className="space-y-2">
                    {(form.metadata || []).map((item, index) => (
                        <div key={index} className="flex gap-2">
                            <input value={item.key} onChange={(e) => updateKeyValuePair("metadata", index, "key", e.target.value)}
                              className="w-1/2 p-2 border rounded" placeholder="Key"
                            />
                            <input value={item.value} onChange={(e) => updateKeyValuePair("metadata", index, "value", e.target.value)}
                              className="w-1/2 p-2 border rounded" placeholder="Value"
                            />
                            <button type="button" onClick={() => removeKeyValuePair("metadata", index)} className="px-2 py-1 border rounded text-red-500">
                                ✕
                            </button>
                        </div>
                    ))}
                </div>
                
                <button type="button" onClick={() => addKeyValuePair("metadata")} className="mt-2 text-sm text-indigo-600">
                    + Add Metadata
                </button>
            </div>
        )}

        {type === "task" && (
          <>
            <div>
              <label className="block text-sm font-medium mb-1">Description</label>
              <textarea
                value={form.description || ""}
                onChange={(e) => handleChange("description", e.target.value)}
                className="w-full p-2 border rounded"
                rows="3"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Assignee</label>
              <input
                value={form.assignee || ""}
                onChange={(e) => handleChange("assignee", e.target.value)}
                className="w-full p-2 border rounded"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Due Date</label>
              <input
                type="date"
                value={form.dueDate || ""}
                onChange={(e) => handleChange("dueDate", e.target.value)}
                className="w-full p-2 border rounded"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Custom Fields</label>
              <div className="space-y-2">
                {(form.customFields || []).map((item, index) => (
                    <div key={index} className="flex gap-2">
                        <input value={item.key} onChange={(e) => updateKeyValuePair("customFields", index, "key", e.target.value)}
                          className="w-1/2 p-2 border rounded" placeholder="Key"
                        />
                        <input value={item.value} onChange={(e) => updateKeyValuePair("customFields", index, "value", e.target.value)}
                          className="w-1/2 p-2 border rounded" placeholder="Value"
                        />
                        <button type="button" onClick={() => removeKeyValuePair("customFields", index)} className="px-2 py-1 border rounded text-red-500">
                            ✕
                        </button>
                    </div>
                ))}
              </div>
            
              <button type="button" onClick={() => addKeyValuePair("customFields")} className="mt-2 text-sm text-indigo-600">
                + Add Custom Field
              </button>
            </div>
          </>
        )}

        {type === "approval" && (
          <>
            <div>
              <label className="block text-sm font-medium mb-1">Approver Role</label>
              <input
                value={form.approverRole || ""}
                onChange={(e) => handleChange("approverRole", e.target.value)}
                className="w-full p-2 border rounded"
                placeholder="Manager / HRBP / Director"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Auto-approve Threshold</label>
              <input
                type="number"
                value={form.threshold || ""}
                onChange={(e) => handleChange("threshold", e.target.value)}
                className="w-full p-2 border rounded"
              />
            </div>
          </>
        )}

        {type === "automated" && (
          <>
            <div>
              <label className="block text-sm font-medium mb-1">Action</label>
              <select
                value={form.action || ""}
                onChange={(e) => {
                  handleChange("action", e.target.value);
                  handleChange("params", "");
                }}
                className="w-full p-2 border rounded"
              >
                <option value="">Select an action</option>
                {automationOptions.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.label}
                  </option>
                ))}
              </select>
            </div>

            {selectedAutomation && (
              <div>
                <label className="block text-sm font-medium mb-1">
                  Action Parameters
                </label>
                <textarea
                  value={form.params || ""}
                  onChange={(e) => handleChange("params", e.target.value)}
                  className="w-full p-2 border rounded"
                  rows="3"
                  placeholder={selectedAutomation.params.join(", ")}
                />
                <p className="text-xs text-slate-500 mt-1">
                  Expected params: {selectedAutomation.params.join(", ")}
                </p>
              </div>
            )}
          </>
        )}

        {type === "end" && (
          <>
            <div>
              <label className="block text-sm font-medium mb-1">End Message</label>
              <textarea
                value={form.endMessage || ""}
                onChange={(e) => handleChange("endMessage", e.target.value)}
                className="w-full p-2 border rounded"
                rows="3"
              />
            </div>

            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={form.summary || false}
                onChange={(e) => handleChange("summary", e.target.checked)}
              />
              <span>Summary Flag</span>
            </label>
          </>
        )}

        <button
          onClick={() => updateNode(selectedNode.id, form)}
          className="w-full bg-purple-500 text-white p-2 rounded hover:bg-purple-600"
        >
          Save Changes
        </button>
      </div>
    </div>
  );
}