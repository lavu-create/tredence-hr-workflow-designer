# HR Workflow Designer

A visual workflow builder built using React and React Flow that allows HR admins to design, configure, and simulate workflows such as onboarding, approvals, and automated internal processes.

## Features

- Visual workflow canvas using React Flow
- Multiple node types:
  - Start Node
  - Task Node
  - Approval Node
  - Automated Node
  - End Node
- Drag-and-drop node creation via sidebar
- Dynamic node configuration panel based on node type
- Key-value metadata and custom fields support
- Mock automation API integration
- Workflow validation (start node, disconnected nodes, cycles)
- Workflow simulation with execution logs
- Workflow graph serialization (JSON view)

## Tech Stack

- React (Vite)
- React Flow
- Tailwind CSS

## Project Structure

src/
  components/
    Sidebar.jsx
    WorkflowCanvas.jsx
    NodeConfigPanel.jsx
    SandboxPanel.jsx
  nodes/
    CustomNode.jsx
  api/
    mockApi.js
  App.jsx

## How to Run

npm install  
npm run dev  

Open: http://localhost:5173/

## Architecture

- Centralized state in App.jsx for nodes, edges, and selected node
- Separation of concerns:
  - Canvas logic → WorkflowCanvas
  - Node UI → CustomNode
  - Form logic → NodeConfigPanel
  - Simulation/validation → SandboxPanel
  - API abstraction → mockApi
- Dynamic form rendering based on node type
- Reusable key-value abstraction for metadata and custom fields
- Designed to scale for additional node types and features

## Design Decisions

- Used React Flow for graph rendering and interactions
- Chose local mock API instead of backend for faster prototyping
- Implemented controlled components for all form inputs
- Represented workflow as structured JSON for simulation
- Added validation (start node, connectivity, cycles) for correctness

## Challenges Faced

- Handling dynamic key-value forms while maintaining controlled component behavior
- Debugging React Flow interaction issues where overlays blocked node dragging
- Ensuring node updates merge correctly without losing previous state
- Rendering structured metadata safely inside custom nodes without causing React crashes

## Learnings

- Deep understanding of React Flow state management and graph updates
- Improved handling of dynamic forms and reusable input patterns
- Better debugging approach for UI interaction issues
- Experience structuring frontend applications with clean separation of concerns

## What I Completed

- Functional workflow builder UI
- Multiple configurable node types
- Dynamic node configuration forms
- Mock API for automations and simulation
- Workflow validation and sandbox execution
- Graph serialization and visualization

## Future Improvements

- Import/export workflow JSON
- Visual validation errors on nodes
- Undo/Redo functionality
- Auto-layout for workflows
- Backend persistence
- Advanced simulation logic

## Assumptions

- No authentication or backend persistence required (as per case study)
- Simulation logic is mocked
- UI is functional-first, not pixel-perfect

## Author

Lavanya  
Full Stack Intern Project