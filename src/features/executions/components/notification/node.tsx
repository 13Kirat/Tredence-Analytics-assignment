'use client';

import { useReactFlow, type Node, type NodeProps } from '@xyflow/react';
import { memo, useState } from 'react';
import { BaseExecutionNode } from '../base-execution-node';
import { useNodeStatus } from '../../hooks/use-node-status';
import { NotificationDialog, NotificationFormValues } from './dialog';
import { BellIcon } from 'lucide-react';

type NotificationNodeData = {
    channel?: 'Email' | 'SMS' | 'Push';
    message?: string;
    delay?: number;
    timeout?: number;
};

type NotificationNodeType = Node<NotificationNodeData>;

export const NotificationNode = memo((props: NodeProps<NotificationNodeType>) => {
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

    const handleSubmit = (values: NotificationFormValues) => {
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
    
    const description = nodeData?.channel ? `${nodeData.channel}: ${nodeData.message?.slice(0, 30)}...` : 'Not configured';

    return (
        <>
        <NotificationDialog 
            open={dialogOpen}
            onOpenChange={setDialogOpen}
            onSubmit={handleSubmit}
            defaultValues={nodeData}
        />
        <BaseExecutionNode
            {...props}
            id={props.id}
            icon={BellIcon}
            name='Notification'
            status={nodeStatus}
            description={description}
            onSettings={handleOpenSettings}
            onDoubleClick={handleOpenSettings}
        />
        </>
    );
});

NotificationNode.displayName = 'NotificationNode';
