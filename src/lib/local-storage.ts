import { createId } from "@paralleldrive/cuid2";
import { ExecutionStatus, NodeType } from "./types";

const STORAGE_KEY = "nodebase-local-v1";

export type WorkflowListItem = {
	id: string;
	name: string;
	createdAt: Date;
	updatedAt: Date;
};

export type WorkflowNode = {
	id: string;
	workflowId: string;
	name: string;
	type: NodeType;
	position: { x: number; y: number };
	data: Record<string, unknown>;
	createdAt: Date;
	updatedAt: Date;
	credentialId?: string | null;
};

export type WorkflowEdge = {
	id: string;
	workflowId: string;
	fromNodeId: string;
	toNodeId: string;
	fromOutput: string;
	toInput: string;
	createdAt: Date;
	updatedAt: Date;
};

export type WorkflowDetail = {
	id: string;
	name: string;
	nodes: Array<{
		id: string;
		type: NodeType;
		position: { x: number; y: number };
		data: Record<string, unknown>;
	}>;
	edges: Array<{
		id: string;
		source: string;
		target: string;
		sourceHandle: string;
		targetHandle: string;
	}>;
};

export type Credential = {
	id: string;
	name: string;
	value: string;
	type: "OPENAI" | "ANTHROPIC" | "GEMINI";
	createdAt: Date;
	updatedAt: Date;
};

export type Execution = {
	id: string;
	workflowId: string;
	status: ExecutionStatus;
	error?: string | null;
	errorStack?: string | null;
	startedAt: Date;
	completedAt?: Date | null;
	eventId: string;
	output?: Record<string, unknown> | null;
	workflow: {
		id: string;
		name: string;
	};
};

type StoredWorkflow = {
	id: string;
	name: string;
	createdAt: string;
	updatedAt: string;
	nodes: Array<
		Omit<WorkflowNode, "createdAt" | "updatedAt"> & {
			createdAt: string;
			updatedAt: string;
		}
	>;
	connections: Array<
		Omit<WorkflowEdge, "createdAt" | "updatedAt"> & {
			createdAt: string;
			updatedAt: string;
		}
	>;
};

type StoredCredential = Omit<Credential, "createdAt" | "updatedAt"> & {
	createdAt: string;
	updatedAt: string;
};

type StoredExecution = Omit<
	Execution,
	"createdAt" | "updatedAt" | "startedAt" | "completedAt"
> & {
	startedAt: string;
	completedAt?: string | null;
};

type StoredData = {
	workflows: StoredWorkflow[];
	credentials: StoredCredential[];
	executions: StoredExecution[];
};

const isBrowser = () => typeof window !== "undefined";

const createSeedData = (): StoredData => {
	const now = new Date().toISOString();
	const workflowId = createId();
	const nodeId = createId();
	const executionId = createId();
	const credentialId = createId();

	return {
		workflows: [
			{
				id: workflowId,
				name: "Starter workflow",
				createdAt: now,
				updatedAt: now,
				nodes: [
					{
						id: nodeId,
						workflowId,
						name: "INITIAL",
						type: NodeType.INITIAL,
						position: { x: 0, y: 0 },
						data: {},
						createdAt: now,
						updatedAt: now,
						credentialId: null,
					},
				],
				connections: [],
			},
		],
		credentials: [
			{
				id: credentialId,
				name: "Demo API Key",
				value: "demo-key",
				type: "OPENAI",
				createdAt: now,
				updatedAt: now,
			},
		],
		executions: [
			{
				id: executionId,
				workflowId,
				status: ExecutionStatus.SUCCESS,
				error: null,
				errorStack: null,
				startedAt: now,
				completedAt: now,
				eventId: "mock-event-1",
				output: { message: "Mock execution output" },
				workflow: {
					id: workflowId,
					name: "Starter workflow",
				},
			},
		],
	};
};

const loadStoredData = (): StoredData => {
	if (!isBrowser()) {
		return createSeedData();
	}

	const raw = window.localStorage.getItem(STORAGE_KEY);
	if (!raw) {
		const seed = createSeedData();
		window.localStorage.setItem(STORAGE_KEY, JSON.stringify(seed));
		return seed;
	}

	try {
		return JSON.parse(raw) as StoredData;
	} catch {
		const seed = createSeedData();
		window.localStorage.setItem(STORAGE_KEY, JSON.stringify(seed));
		return seed;
	}
};

const saveStoredData = (data: StoredData) => {
	if (!isBrowser()) return;
	window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
};

const toDate = (value: string | null | undefined) =>
	value ? new Date(value) : undefined;

export const listWorkflows = (params: {
	page?: number;
	pageSize?: number;
	search?: string;
}) => {
	const { page = 1, pageSize = 10, search = "" } = params;
	const data = loadStoredData();

	const filtered = data.workflows.filter((workflow) =>
		workflow.name.toLowerCase().includes(search.toLowerCase()),
	);

	const sorted = filtered.sort((a, b) =>
		b.updatedAt.localeCompare(a.updatedAt),
	);
	const totalCount = sorted.length;
	const totalPages = Math.max(1, Math.ceil(totalCount / pageSize));
	const safePage = Math.min(page, totalPages);
	const start = (safePage - 1) * pageSize;
	const items = sorted.slice(start, start + pageSize).map(
		(workflow): WorkflowListItem => ({
			id: workflow.id,
			name: workflow.name,
			createdAt: new Date(workflow.createdAt),
			updatedAt: new Date(workflow.updatedAt),
		}),
	);

	return {
		items,
		page: safePage,
		pageSize,
		totalCount,
		totalPages,
		hasNextPage: safePage < totalPages,
		hasPreviousPage: safePage > 1,
	};
};

export const getWorkflow = (id: string): WorkflowDetail => {
	const data = loadStoredData();
	const workflow = data.workflows.find((item) => item.id === id);
	if (!workflow) {
		throw new Error("Workflow not found");
	}

	return {
		id: workflow.id,
		name: workflow.name,
		nodes: workflow.nodes.map((node) => ({
			id: node.id,
			type: node.type,
			position: node.position,
			data: node.data || {},
		})),
		edges: workflow.connections.map((edge) => ({
			id: edge.id,
			source: edge.fromNodeId,
			target: edge.toNodeId,
			sourceHandle: edge.fromOutput,
			targetHandle: edge.toInput,
		})),
	};
};

export const createWorkflow = (): WorkflowListItem => {
	const data = loadStoredData();
	const now = new Date();
	const nowIso = now.toISOString();
	const workflowId = createId();
	const nodeId = createId();

	const workflow: StoredWorkflow = {
		id: workflowId,
		name: `Workflow ${data.workflows.length + 1}`,
		createdAt: nowIso,
		updatedAt: nowIso,
		nodes: [
			{
				id: nodeId,
				workflowId,
				name: "INITIAL",
				type: NodeType.INITIAL,
				position: { x: 0, y: 0 },
				data: {},
				createdAt: nowIso,
				updatedAt: nowIso,
				credentialId: null,
			},
		],
		connections: [],
	};

	data.workflows.unshift(workflow);
	saveStoredData(data);

	return {
		id: workflow.id,
		name: workflow.name,
		createdAt: new Date(workflow.createdAt),
		updatedAt: new Date(workflow.updatedAt),
	};
};

export const removeWorkflow = (id: string): WorkflowListItem => {
	const data = loadStoredData();
	const index = data.workflows.findIndex((item) => item.id === id);
	if (index === -1) {
		throw new Error("Workflow not found");
	}
	const [removed] = data.workflows.splice(index, 1);
	data.executions = data.executions.filter(
		(execution) => execution.workflowId !== id,
	);
	saveStoredData(data);

	return {
		id: removed.id,
		name: removed.name,
		createdAt: new Date(removed.createdAt),
		updatedAt: new Date(removed.updatedAt),
	};
};

export const updateWorkflowName = (
	id: string,
	name: string,
): WorkflowListItem => {
	const data = loadStoredData();
	const workflow = data.workflows.find((item) => item.id === id);
	if (!workflow) {
		throw new Error("Workflow not found");
	}
	workflow.name = name;
	workflow.updatedAt = new Date().toISOString();
	data.executions = data.executions.map((execution) =>
		execution.workflowId === id
			? { ...execution, workflow: { id, name } }
			: execution,
	);
	saveStoredData(data);

	return {
		id: workflow.id,
		name: workflow.name,
		createdAt: new Date(workflow.createdAt),
		updatedAt: new Date(workflow.updatedAt),
	};
};

export const updateWorkflowGraph = (params: {
	id: string;
	nodes: Array<{
		id: string;
		type?: string | null;
		position: { x: number; y: number };
		data?: Record<string, unknown>;
	}>;
	edges: Array<{
		source: string;
		target: string;
		sourceHandle?: string | null;
		targetHandle?: string | null;
	}>;
}) => {
	const data = loadStoredData();
	const workflow = data.workflows.find((item) => item.id === params.id);
	if (!workflow) {
		throw new Error("Workflow not found");
	}

	const nowIso = new Date().toISOString();
	workflow.nodes = params.nodes.map((node) => ({
		id: node.id,
		workflowId: params.id,
		name: node.type || "unknown",
		type: (node.type as NodeType) || NodeType.INITIAL,
		position: node.position,
		data: node.data || {},
		createdAt: nowIso,
		updatedAt: nowIso,
		credentialId: null,
	}));
	workflow.connections = params.edges.map((edge) => ({
		id: createId(),
		workflowId: params.id,
		fromNodeId: edge.source,
		toNodeId: edge.target,
		fromOutput: edge.sourceHandle || "main",
		toInput: edge.targetHandle || "main",
		createdAt: nowIso,
		updatedAt: nowIso,
	}));
	workflow.updatedAt = nowIso;
	saveStoredData(data);

	return {
		id: workflow.id,
		name: workflow.name,
	};
};

export const executeWorkflow = (workflowId: string) => {
	const data = loadStoredData();
	const workflow = data.workflows.find((item) => item.id === workflowId);
	if (!workflow) {
		throw new Error("Workflow not found");
	}
	const nowIso = new Date().toISOString();
	const executionId = createId();
	const execution: StoredExecution = {
		id: executionId,
		workflowId,
		status: ExecutionStatus.RUNNING,
		error: null,
		errorStack: null,
		startedAt: nowIso,
		completedAt: null,
		eventId: `local-${workflowId}`,
		output: { message: "Mock workflow execution queued", workflowId },
		workflow: {
			id: workflowId,
			name: workflow.name,
		},
	};
	data.executions.unshift(execution);
	saveStoredData(data);

	if (isBrowser()) {
		setTimeout(() => {
			const current = loadStoredData();
			const currentExecution = current.executions.find(
				(item) => item.id === executionId,
			);
			if (!currentExecution) return;

			currentExecution.status = ExecutionStatus.SUCCESS;
			currentExecution.completedAt = new Date().toISOString();
			currentExecution.output = {
				message: "Mock workflow execution completed",
				workflowId,
			};
			saveStoredData(current);
		}, 1500);
	}

	return {
		id: workflow.id,
		name: workflow.name,
	};
};

export const listCredentials = (params: {
	page?: number;
	pageSize?: number;
	search?: string;
}) => {
	const { page = 1, pageSize = 10, search = "" } = params;
	const data = loadStoredData();
	const filtered = data.credentials.filter((credential) =>
		credential.name.toLowerCase().includes(search.toLowerCase()),
	);
	const sorted = filtered.sort((a, b) =>
		b.updatedAt.localeCompare(a.updatedAt),
	);
	const totalCount = sorted.length;
	const totalPages = Math.max(1, Math.ceil(totalCount / pageSize));
	const safePage = Math.min(page, totalPages);
	const start = (safePage - 1) * pageSize;
	const items: Credential[] = sorted
		.slice(start, start + pageSize)
		.map((credential) => ({
			...credential,
			createdAt: new Date(credential.createdAt),
			updatedAt: new Date(credential.updatedAt),
		}));

	return {
		items,
		page: safePage,
		pageSize,
		totalCount,
		totalPages,
		hasNextPage: safePage < totalPages,
		hasPreviousPage: safePage > 1,
	};
};

export const getCredential = (id: string): Credential => {
	const data = loadStoredData();
	const credential = data.credentials.find((item) => item.id === id);
	if (!credential) {
		throw new Error("Credential not found");
	}

	return {
		...credential,
		createdAt: new Date(credential.createdAt),
		updatedAt: new Date(credential.updatedAt),
	};
};

export const createCredential = (input: {
	name: string;
	type: Credential["type"];
	value: string;
}): Credential => {
	const data = loadStoredData();
	const nowIso = new Date().toISOString();
	const credential: StoredCredential = {
		id: createId(),
		name: input.name,
		value: input.value,
		type: input.type,
		createdAt: nowIso,
		updatedAt: nowIso,
	};
	data.credentials.unshift(credential);
	saveStoredData(data);
	return {
		...credential,
		createdAt: new Date(credential.createdAt),
		updatedAt: new Date(credential.updatedAt),
	};
};

export const updateCredential = (input: {
	id: string;
	name: string;
	type: Credential["type"];
	value: string;
}): Credential => {
	const data = loadStoredData();
	const credential = data.credentials.find((item) => item.id === input.id);
	if (!credential) {
		throw new Error("Credential not found");
	}
	credential.name = input.name;
	credential.type = input.type;
	credential.value = input.value;
	credential.updatedAt = new Date().toISOString();
	saveStoredData(data);
	return {
		...credential,
		createdAt: new Date(credential.createdAt),
		updatedAt: new Date(credential.updatedAt),
	};
};

export const removeCredential = (id: string): Credential => {
	const data = loadStoredData();
	const index = data.credentials.findIndex((item) => item.id === id);
	if (index === -1) {
		throw new Error("Credential not found");
	}
	const [removed] = data.credentials.splice(index, 1);
	saveStoredData(data);
	return {
		...removed,
		createdAt: new Date(removed.createdAt),
		updatedAt: new Date(removed.updatedAt),
	};
};

export const listCredentialsByType = (
	type: Credential["type"],
): Credential[] => {
	const data = loadStoredData();
	return data.credentials
		.filter((credential) => credential.type === type)
		.map((credential) => ({
			...credential,
			createdAt: new Date(credential.createdAt),
			updatedAt: new Date(credential.updatedAt),
		}));
};

export const listExecutions = (params: {
	page?: number;
	pageSize?: number;
}) => {
	const { page = 1, pageSize = 10 } = params;
	const data = loadStoredData();
	const sorted = [...data.executions].sort((a, b) =>
		b.startedAt.localeCompare(a.startedAt),
	);
	const totalCount = sorted.length;
	const totalPages = Math.max(1, Math.ceil(totalCount / pageSize));
	const safePage = Math.min(page, totalPages);
	const start = (safePage - 1) * pageSize;

	const items: Execution[] = sorted
		.slice(start, start + pageSize)
		.map((execution) => ({
			...execution,
			startedAt: new Date(execution.startedAt),
			completedAt: toDate(execution.completedAt) || null,
		}));

	return {
		items,
		page: safePage,
		pageSize,
		totalCount,
		totalPages,
		hasNextPage: safePage < totalPages,
		hasPreviousPage: safePage > 1,
	};
};

export const getExecution = (id: string): Execution => {
	const data = loadStoredData();
	const execution = data.executions.find((item) => item.id === id);
	if (!execution) {
		throw new Error("Execution not found");
	}

	return {
		...execution,
		startedAt: new Date(execution.startedAt),
		completedAt: toDate(execution.completedAt) || null,
	};
};

export const clearLocalData = () => {
	if (!isBrowser()) return;
	window.localStorage.removeItem(STORAGE_KEY);
};
