'use client';

import { useReactFlow, type Node, type NodeProps, Position } from '@xyflow/react';
import { StopCircleIcon } from 'lucide-react';
import { memo, useState } from 'react';
import { BaseNode, BaseNodeContent } from '@/components/react-flow/base-node';
import { BaseHandle } from "@/components/react-flow/base-handle";
import { WorkflowNode } from "@/components/workflow-node";
import { NodeStatusIndicator } from "@/components/react-flow/node-status-indicator";
import { useNodeStatus } from '@/features/executions/hooks/use-node-status';
import { EndDialog, type EndFormValues } from './dialog';

type EndNodeData = {
    message?: string;
    summaryFlag?: boolean;
};

type EndNodeType = Node<EndNodeData>;

export const EndNode = memo((props: NodeProps<EndNodeType>) => {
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

    const handleSubmit = (values: EndFormValues) => {
        setNodes((nodes) =>
            nodes.map((node) => {
                if (node.id === id) {
                    return {
                        ...node,
                        data: {
                            ...node.data,
                            ...values,
                        },
                    };
                }
                return node;
            })
        );
    };

    const handleDelete = () => {
        setNodes((currentNodes) => currentNodes.filter((node) => node.id !== id));
        setEdges((currentEdges) => currentEdges.filter((edge) => edge.source !== id && edge.target !== id));
    };

    const name = 'End';
    const description = nodeData?.message || 'Workflow completion node';

    return (
        <>
            <EndDialog
                open={dialogOpen}
                onOpenChange={setDialogOpen}
                onSubmit={handleSubmit}
                defaultValues={nodeData}
            />
            <WorkflowNode
                name={name}
                description={description}
                onDelete={handleDelete}
                onSettings={handleOpenSettings}
            >
                <NodeStatusIndicator variant='border' status={nodeStatus} className="rounded-r-2xl">
                    <BaseNode status={nodeStatus} onDoubleClick={handleOpenSettings} className="rounded-r-2xl">
                        <BaseNodeContent>
                            <StopCircleIcon className="size-4 text-muted-foreground" />
                            {/* Input point (Back edge point) */}
                            <BaseHandle
                                id={'target-1'}
                                type="target"
                                position={Position.Left}
                                className="-left-2 w-3 h-3 !bg-slate-500"
                            />
                        </BaseNodeContent>
                    </BaseNode>
                </NodeStatusIndicator>
            </WorkflowNode>
        </>
    );
});

EndNode.displayName = 'EndNode';