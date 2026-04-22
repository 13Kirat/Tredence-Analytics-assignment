import { useAtomValue } from "jotai";
import { nodeStatusesAtom } from "@/features/editor/store/atoms";
import type { NodeStatus } from "@/components/react-flow/node-status-indicator";

interface UseNodeStatusOptions {
	nodeId: string;
	[key: string]: any; // Allow other props for backward compatibility
}

export function useNodeStatus({
	nodeId,
}: UseNodeStatusOptions) {
	const nodeStatuses = useAtomValue(nodeStatusesAtom);
	return nodeStatuses[nodeId] || "initial";
}
