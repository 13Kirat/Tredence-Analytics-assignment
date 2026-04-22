'use client';

import { useReactFlow, type Node, type NodeProps } from '@xyflow/react';
import { ShieldCheckIcon } from 'lucide-react';
import { memo, useState } from 'react';
import { BaseExecutionNode } from '../base-execution-node';
import { useNodeStatus } from '@/features/executions/hooks/use-node-status';
import { ApprovalDialog, type ApprovalFormValues } from './dialog';

type ApprovalNodeData = {
    title?: string;
    approverRole?: string;
    threshold?: number;
};

type ApprovalNodeType = Node<ApprovalNodeData>;

export const ApprovalNode = memo((props: NodeProps<ApprovalNodeType>) => {
    const [dialogOpen, setDialogOpen] = useState(false);
    const { setNodes } = useReactFlow();

    const nodeData = props.data;

    const nodeStatus = useNodeStatus({
        nodeId: props.id,
        channel: '',
        topic: '',
    });

    const handleOpenSettings = () => setDialogOpen(true);

    const handleSubmit = (values: ApprovalFormValues) => {
        setNodes((nodes) =>
            nodes.map((node) => {
                if (node.id === props.id) {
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

    const name = nodeData?.title || 'Approval';
    const description = nodeData?.approverRole ? `Approver: ${nodeData.approverRole}` : 'Approval execution node';

    return (
        <>
            <ApprovalDialog
                open={dialogOpen}
                onOpenChange={setDialogOpen}
                onSubmit={handleSubmit}
                defaultValues={nodeData}
            />
            <BaseExecutionNode
                {...props}
                icon={ShieldCheckIcon}
                name={name}
                status={nodeStatus}
                description={description}
                onSettings={handleOpenSettings}
                onDoubleClick={handleOpenSettings}
            />
        </>
    );
});

ApprovalNode.displayName = 'ApprovalNode';