# HR Workflow Automation Builder

A scalable, interactive platform for visually designing and simulating complex organizational processes. Built with **Next.js**, **React Flow**, and **TypeScript**, this tool enables users to create robust HR workflows through a drag-and-drop interface, deep node configuration, and a sequential execution engine.

---

## 🏗️ Architecture

The system follows a modular architecture that prioritizes separation of concerns, ensuring high maintainability and scalability:

### 1. Canvas Layer (React Flow)
The visual core of the application. It manages the layout, node positioning, and the interaction layer for connecting various workflow steps. This layer abstracts the complex geometry and rendering of the directed graph.

### 2. Scalable Node Registry
Located in `src/config/node-components.ts`, this central registry maps `NodeType` identifiers to their respective React components. This pattern allows for the rapid addition of new node types (e.g., AI/LLM, Loop, etc.) without modifying the core editor logic.

### 3. Feature-Based Organization
The codebase is structured into features (e.g., `src/features/editor`, `src/features/executions`, `src/features/triggers`), where each node type is a self-contained unit consisting of:
- `node.tsx`: The UI and React Flow logic for the node.
- `dialog.tsx`: A responsive configuration dialog built with `react-hook-form` and `zod` for data validation.

### 4. Sequential Execution Engine
The custom engine (implemented in the `ExecuteWorkflowButton`) traverses the workflow graph starting from trigger nodes. It implements an asynchronous queue to process nodes one-by-one, maintaining a shared execution context across the workflow.

### 5. Persistence & State Management
- **Jotai (Atoms):** Used for lightweight, decentralized state management of the editor instance and node execution statuses.
- **Local Storage Mock API:** All workflow data, credentials, and execution history are persisted in Browser Local Storage (`src/lib/local-storage.ts`), simulating a real backend database.

---

## 🧩 Node System

The builder includes over 15 specialized node types categorized by their function:

- **🟢 Basic Nodes:** Start, Task, Approval, Automated Action, End.
- **🟡 Intermediate Nodes:** Condition (Branching), Delay, Webhook Trigger, Data Transform, Notification.
- **🔴 Advanced Nodes:** Loop, Parallel Execution, Error Handling (Retry/Fallback), AI / LLM, and Generic Integrations.

Each node supports deep configuration (Delays, Timeouts, Metadata, etc.) via a responsive side-dialog.

---

## ⚙️ Design Decisions

1.  **React Flow over SVG/Canvas:** React Flow was selected for its high-performance rendering and rich feature set, including built-in zoom/pan, handle connections, and a mature API for custom node development.
2.  **Registry-Based Pattern:** By using a central registry, we avoid conditional rendering logic in the editor, making it trivial to add or remove node types.
3.  **Zod & React Hook Form:** These were paired to provide robust, type-safe validation for node configurations, ensuring data integrity during simulation.
4.  **Atomic State (Jotai):** Preferred over Redux or Context for its simplicity and the ability to update individual node statuses without triggering full-canvas re-renders.
5.  **Mock Simulation Logic:** The execution engine uses a Breadth-First Search (BFS) inspired traversal to handle branching and sequential steps, providing a realistic approximation of server-side workflow processing.

---

## ⚠️ Assumptions

1.  **Client-Side Processing:** For this prototype, all workflow simulation logic runs on the client. In a production environment, this would be offloaded to a server-side worker.
2.  **Stateless Simulation:** While node statuses are updated visually, complex data transformations are mocked to focus on the orchestration logic and UI/UX.
3.  **Linear & Branching Flows:** The current engine is optimized for Directed Acyclic Graphs (DAGs), although `LOOP` nodes are implemented as visual placeholders.
4.  **Security:** Credentials (API keys) are stored in Local Storage with simulated encryption for demonstration purposes.

---

## 🚀 Future Enhancements

- **Real-Time Backend Execution:** Replacing the mock engine with a distributed task worker (e.g., Celery or BullMQ).
- **Live AI Integration:** Connecting the AI/LLM nodes to live endpoints from OpenAI or Google Gemini.
- **Collaborative Editing:** Implementing WebSockets to allow multiple users to design workflows simultaneously.

---

## 🛠️ How to Delete Nodes and Edges

- **Delete a Node:** Select any node to reveal its toolbar, then click the **Trash Icon**. Alternatively, select the node and press the **Delete** or **Backspace** key.
- **Delete an Edge:** Click on an edge to select it, then press the **Delete** or **Backspace** key.
