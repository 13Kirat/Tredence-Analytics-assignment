'use client';

import { useReactFlow, type Node, type NodeProps } from '@xyflow/react';
import { BotIcon } from 'lucide-react';
import { memo, useState } from 'react';
import { BaseExecutionNode } from '../base-execution-node';
import { useNodeStatus } from '@/features/executions/hooks/use-node-status';
import { AutomatedDialog, type AutomatedFormValues } from './dialog';

type AutomatedNodeData = {
    actionType?: 'API Call' | 'Script' | 'Database';
    dynamicParams?: string;
};

type AutomatedNodeType = Node<AutomatedNodeData>;

export const AutomatedNode = memo((props: NodeProps<AutomatedNodeType>) => {
    const [dialogOpen, setDialogOpen] = useState(false);
    const { setNodes } = useReactFlow();

    const nodeData = props.data;

    const nodeStatus = useNodeStatus({
        nodeId: props.id,
        channel: '',
        topic: '',
    });

    const handleOpenSettings = () => setDialogOpen(true);

    const handleSubmit = (values: AutomatedFormValues) => {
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

    const name = 'Automated Action';
    const description = nodeData?.actionType ? `Type: ${nodeData.actionType}` : 'Automated execution node';

    return (
        <>
            <AutomatedDialog
                open={dialogOpen}
                onOpenChange={setDialogOpen}
                onSubmit={handleSubmit}
                defaultValues={nodeData}
            />
            <BaseExecutionNode
                {...props}
                icon={BotIcon}
                name={name}
                status={nodeStatus}
                description={description}
                onSettings={handleOpenSettings}
                onDoubleClick={handleOpenSettings}
            />
        </>
    );
});

AutomatedNode.displayName = 'AutomatedNode';