export type WorkflowContext = Record<string, unknown>;
export type StepTools = {
	run: <T>(key: string, fn: () => Promise<T>) => Promise<T>;
};

export interface NodeExecutorParams<TData = Record<string, unknown>> {
	data: TData;
	nodeId: string;
	userId: string;
	context: WorkflowContext;
	step: StepTools;
	publish: (message: unknown) => Promise<unknown>;
}

export type NodeExecutor<TData = Record<string, unknown>> = (
	params: NodeExecutorParams<TData>,
) => Promise<WorkflowContext>;
