'use client';

import { useReactFlow, type Node, type NodeProps } from '@xyflow/react';
import { memo, useState } from 'react';
import { BaseTriggerNode } from '../base-trigger-node';
import { useNodeStatus } from '@/features/executions/hooks/use-node-status';
import { WebhookDialog, WebhookFormValues } from './dialog';
import { WebhookIcon } from 'lucide-react';

type WebhookNodeData = {
    endpointURL?: string;
    method?: 'POST' | 'GET' | 'PUT' | 'DELETE';
};

type WebhookNodeType = Node<WebhookNodeData>;

export const WebhookNode = memo((props: NodeProps<WebhookNodeType>) => {
    const [dialogOpen, setDialogOpen] = useState(false);
    const { setNodes } = useReactFlow();
    
    const nodeData = props.data;

    const nodeStatus = useNodeStatus({
        nodeId: props.id,
        channel: '',
        topic: '',
    });

    const handleOpenSettings = () => setDialogOpen(true);

    const handleSubmit = (values: WebhookFormValues) => {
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
    
    const description = nodeData?.endpointURL ? `${nodeData.method}: ${nodeData.endpointURL}` : 'Not configured';

    return (
        <>
        <WebhookDialog 
            open={dialogOpen}
            onOpenChange={setDialogOpen}
            onSubmit={handleSubmit}
            defaultValues={nodeData}
        />
        <BaseTriggerNode
            {...props}
            id={props.id}
            icon={WebhookIcon}
            name='Webhook'
            status={nodeStatus}
            description={description}
            onSettings={handleOpenSettings}
            onDoubleClick={handleOpenSettings}
        />
        </>
    );
});

WebhookNode.displayName = 'WebhookNode';
