import { useSuspenseQuery } from "@tanstack/react-query";
import { useExecutionsParams } from "./use-executions-params";
import { getExecution, listExecutions } from "@/lib/local-storage";

// Fetch all executions using suspense
export const useSuspenseExecutions = () => {
	const [params] = useExecutionsParams();

	return useSuspenseQuery({
		queryKey: ["executions", params],
		queryFn: () => listExecutions(params),
	});
};

// Fetch a single credential using suspense
export const useSuspenseExecution = (id: string) => {
	return useSuspenseQuery({
		queryKey: ["execution", id],
		queryFn: () => getExecution(id),
	});
};
