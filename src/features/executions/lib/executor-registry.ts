import { NodeExecutor } from "../types";
import { NodeType } from "@/lib/types";

export const executorRegistry: Record<NodeType, NodeExecutor> = {} as any;

export const getExecutor = (type: NodeType): NodeExecutor => {
    return async () => ({});
};
