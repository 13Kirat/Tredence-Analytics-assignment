'use client';

import { type NodeProps, Position, useReactFlow, type Node, Handle } from "@xyflow/react";
import { SplitIcon } from "lucide-react";
import { memo, useState } from 'react';
import { BaseNode, BaseNodeContent } from '@/components/react-flow/base-node';
import { BaseHandle } from "@/components/react-flow/base-handle";
import { WorkflowNode } from "@/components/workflow-node";
import { NodeStatusIndicator } from "@/components/react-flow/node-status-indicator";
import { useNodeStatus } from "../../hooks/use-node-status";
import { ConditionDialog, ConditionFormValues } from "./dialog";

type ConditionNodeData = {
    conditionExpression?: string;
    delay?: number;
    timeout?: number;
};

type ConditionNodeType = Node<ConditionNodeData>;

export const ConditionNode = memo((props: NodeProps<ConditionNodeType>) => {
    const [dialogOpen, setDialogOpen] = useState(false);
    const { setNodes, setEdges } = useReactFlow();
    
    const nodeData = props.data;
    const { id } = props;

    const nodeStatus = useNodeStatus({
        nodeId: id,
        channel: '',
        topic: '',
    });

    const handleOpenSettings = () => setDialogOpen(true);

    const handleSubmit = (values: ConditionFormValues) => {
        setNodes((nodes) => nodes.map((node) => {
            if (node.id === id) {
                return {
                    ...node,
                    data: {
                        ...node.data,
                        ...values,
                    }
                }
            }
            return node;
        }))
    };

    const handleDelete = () => {
        setNodes((currentNodes) => currentNodes.filter((node) => node.id !== id));
        setEdges((currentEdges) => currentEdges.filter((edge) => edge.source !== id && edge.target !== id));
    };

    const description = nodeData?.conditionExpression ? `If: ${nodeData.conditionExpression}` : 'Not configured';

    return (
        <>
            <ConditionDialog 
                open={dialogOpen}
                onOpenChange={setDialogOpen}
                onSubmit={handleSubmit}
                defaultValues={nodeData}
            />
            <WorkflowNode
                name="Condition"
                description={description}
                onDelete={handleDelete}
                onSettings={handleOpenSettings}
            >
                <NodeStatusIndicator variant='border' status={nodeStatus}>
                    <BaseNode status={nodeStatus} onDoubleClick={handleOpenSettings}>
                        <BaseNodeContent>
                            <SplitIcon className="size-4 text-muted-foreground" />
                            <BaseHandle
                                id={'target-1'}
                                type="target"
                                position={Position.Left}
                            />
                            {/* True Branch */}
                            <div className="absolute -right-2 top-1/4 translate-y-[-50%] flex flex-col items-end">
                                <Handle
                                    type="source"
                                    position={Position.Right}
                                    id="true"
                                    className="!bg-emerald-500 !w-3 !h-3"
                                    style={{ top: '25%' }}
                                />
                                <span className="text-[10px] text-emerald-600 font-bold mr-4 mt-[-6px]">TRUE</span>
                            </div>
                            {/* False Branch */}
                            <div className="absolute -right-2 top-3/4 translate-y-[-50%] flex flex-col items-end">
                                <Handle
                                    type="source"
                                    position={Position.Right}
                                    id="false"
                                    className="!bg-red-500 !w-3 !h-3"
                                    style={{ top: '75%' }}
                                />
                                <span className="text-[10px] text-red-600 font-bold mr-4 mt-[-6px]">FALSE</span>
                            </div>
                        </BaseNodeContent>
                    </BaseNode>
                </NodeStatusIndicator>
            </WorkflowNode>
        </>
    );
});

ConditionNode.displayName = 'ConditionNode';
