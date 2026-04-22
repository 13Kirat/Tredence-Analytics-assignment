'use client';

import { useReactFlow, type Node, type NodeProps } from '@xyflow/react';
import { PlayIcon } from 'lucide-react';
import { memo, useState } from 'react';
import { BaseTriggerNode } from '../base-trigger-node';
import { useNodeStatus } from '@/features/executions/hooks/use-node-status';
import { StartDialog, type StartFormValues } from './dialog';

type StartNodeData = {
    title?: string;
    metadata?: string;
};

type StartNodeType = Node<StartNodeData>;

export const StartNode = memo((props: NodeProps<StartNodeType>) => {
    const [dialogOpen, setDialogOpen] = useState(false);
    const { setNodes } = useReactFlow();

    const nodeData = props.data;

    const nodeStatus = useNodeStatus({
        nodeId: props.id,
        channel: '',
        topic: '',
    });

    const handleOpenSettings = () => setDialogOpen(true);

    const handleSubmit = (values: StartFormValues) => {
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

    const name = nodeData?.title || 'Start';
    const description = nodeData?.metadata ? 'Metadata configured' : 'Start your workflow here';

    return (
        <>
            <StartDialog
                open={dialogOpen}
                onOpenChange={setDialogOpen}
                onSubmit={handleSubmit}
                defaultValues={nodeData}
            />
            <BaseTriggerNode
                {...props}
                icon={PlayIcon}
                name={name}
                status={nodeStatus}
                description={description}
                onSettings={handleOpenSettings}
                onDoubleClick={handleOpenSettings}
            />
        </>
    );
});

StartNode.displayName = 'StartNode';