import {
	useMutation,
	useQueryClient,
	useSuspenseQuery,
} from "@tanstack/react-query";
import { toast } from "sonner";
import { useWorkflowsParams } from "./use-workflows-params";
import {
	createWorkflow,
	executeWorkflow,
	getWorkflow,
	listWorkflows,
	removeWorkflow,
	updateWorkflowGraph,
	updateWorkflowName,
} from "@/lib/local-storage";

// Fetch all workflows using suspense
export const useSuspenseWorkflows = () => {
	const [params] = useWorkflowsParams();

	return useSuspenseQuery({
		queryKey: ["workflows", params],
		queryFn: () => listWorkflows(params),
	});
};

//Hook to create a new workflow
export const useCreateWorkflow = () => {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: () => Promise.resolve(createWorkflow()),
		onSuccess: (data) => {
			toast.success(`Workflow "${data.name}" created`);
			queryClient.invalidateQueries({ queryKey: ["workflows"] });
		},
		onError: (error) => {
			toast.error(`Failed to create workflow: ${error.message}`);
		},
	});
};

// Hook to remove a workflow
export const useRemoveWorkflow = () => {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: ({ id }: { id: string }) => Promise.resolve(removeWorkflow(id)),
		onSuccess: (data) => {
			toast.success(`Workflow "${data.name}" removed`);
			queryClient.invalidateQueries({ queryKey: ["workflows"] });
			queryClient.invalidateQueries({ queryKey: ["workflow", data.id] });
		},
		onError: (error) => {
			toast.error(`Failed to remove workflow: ${error.message}`);
		},
	});
};

// Fetch a single workflow using suspense
export const useSuspenseWorkflow = (id: string) => {
	return useSuspenseQuery({
		queryKey: ["workflow", id],
		queryFn: () => getWorkflow(id),
	});
};

//Hook to update workflow name
export const useUpdateWorkflowName = () => {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: ({ id, name }: { id: string; name: string }) =>
			Promise.resolve(updateWorkflowName(id, name)),
		onSuccess: (data) => {
			toast.success(`Workflow "${data.name}" updated`);
			queryClient.invalidateQueries({ queryKey: ["workflows"] });
			queryClient.invalidateQueries({ queryKey: ["workflow", data.id] });
		},
		onError: (error) => {
			toast.error(`Failed to update workflow: ${error.message}`);
		},
	});
};

//Hook to update workflow
export const useUpdateWorkflow = () => {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: (input: {
			id: string;
			nodes: Array<{ id: string; type?: string | null; position: { x: number; y: number }; data?: Record<string, unknown> }>;
			edges: Array<{ source: string; target: string; sourceHandle?: string | null; targetHandle?: string | null }>;
		}) => Promise.resolve(updateWorkflowGraph(input)),
		onSuccess: (data) => {
			toast.success(`Workflow "${data.name}" saved`);
			queryClient.invalidateQueries({ queryKey: ["workflows"] });
			queryClient.invalidateQueries({ queryKey: ["workflow", data.id] });
		},
		onError: (error) => {
			toast.error(`Failed to save workflow: ${error.message}`);
		},
	});
};

//Hook to execute a workflow
export const useExecuteWorkflow = () => {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: ({ id }: { id: string }) => Promise.resolve(executeWorkflow(id)),
		onSuccess: (data) => {
			toast.success(`Workflow "${data.name}" executed`);
			queryClient.invalidateQueries({ queryKey: ["executions"] });
		},
		onError: (error) => {
			toast.error(`Failed to executed workflow: ${error.message}`);
		},
	});
};
