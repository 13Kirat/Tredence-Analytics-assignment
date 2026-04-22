'use client';

import { useReactFlow, type Node, type NodeProps } from '@xyflow/react';
import { LayersIcon } from 'lucide-react';
import { memo, useState } from 'react';
import { BaseExecutionNode } from '../base-execution-node';
import { useNodeStatus } from '../../hooks/use-node-status';
import { IntegrationDialog, IntegrationFormValues } from './dialog';

type IntegrationNodeData = {
    service?: 'Slack' | 'Sheets' | 'Stripe' | 'Discord';
    action?: string;
    delay?: number;
    timeout?: number;
};

type IntegrationNodeType = Node<IntegrationNodeData>;

export const IntegrationNode = memo((props: NodeProps<IntegrationNodeType>) => {
    const [dialogOpen, setDialogOpen] = useState(false);
    const { setNodes } = useReactFlow();
    
    const nodeData = props.data;

    const nodeStatus = useNodeStatus({
        nodeId: props.id,
        channel: '',
        topic: '',
        delay: nodeData?.delay,
        timeout: nodeData?.timeout,
    });

    const handleOpenSettings = () => setDialogOpen(true);

    const handleSubmit = (values: IntegrationFormValues) => {
        setNodes((nodes) => nodes.map((node) => {
            if (node.id === props.id) {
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
    
    const description = nodeData?.service ? `${nodeData.service}: ${nodeData.action}` : 'Not configured';

    return (
        <>
        <IntegrationDialog 
            open={dialogOpen}
            onOpenChange={setDialogOpen}
            onSubmit={handleSubmit}
            defaultValues={nodeData}
        />
        <BaseExecutionNode
            {...props}
            id={props.id}
            icon={LayersIcon}
            name='Integration'
            status={nodeStatus}
            description={description}
            onSettings={handleOpenSettings}
            onDoubleClick={handleOpenSettings}
        />
        </>
    );
});

IntegrationNode.displayName = 'IntegrationNode';