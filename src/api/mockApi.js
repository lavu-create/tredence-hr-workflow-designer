export const automations = [
  {
    id: "send_email",
    label: "Send Email",
    params: ["to", "subject"],
  },
  {
    id: "generate_doc",
    label: "Generate Document",
    params: ["template", "recipient"],
  },
  {
    id: "create_ticket",
    label: "Create Ticket",
    params: ["team", "priority"],
  },
];

export const getAutomations = () => {
  return Promise.resolve(automations);
};

export const simulateWorkflowApi = (workflow) => {
  const logs = workflow.nodes.map((node, index) => ({
    type: "success",
    message: `Step ${index + 1}: ${node.type} executed`,
  }));

  return Promise.resolve(logs);
};