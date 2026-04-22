'use client';

import { useReactFlow, type Node, type NodeProps } from '@xyflow/react';
import { memo, useState } from 'react';
import { BaseExecutionNode } from '../base-execution-node';
import { useNodeStatus } from '../../hooks/use-node-status';
import { ErrorHandlingDialog, ErrorHandlingFormValues } from './dialog';
import { AlertTriangleIcon } from 'lucide-react';

type ErrorHandlingNodeData = {
    retryCount?: number;
    fallbackNode?: string;
    delay?: number;
    timeout?: number;
};

type ErrorHandlingNodeType = Node<ErrorHandlingNodeData>;

export const ErrorHandlingNode = memo((props: NodeProps<ErrorHandlingNodeType>) => {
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

    const handleSubmit = (values: ErrorHandlingFormValues) => {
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
    
    const description = `Retry: ${nodeData?.retryCount || 0} times`;

    return (
        <>
        <ErrorHandlingDialog 
            open={dialogOpen}
            onOpenChange={setDialogOpen}
            onSubmit={handleSubmit}
            defaultValues={nodeData}
        />
        <BaseExecutionNode
            {...props}
            id={props.id}
            icon={AlertTriangleIcon}
            name='Error Handling'
            status={nodeStatus}
            description={description}
            onSettings={handleOpenSettings}
            onDoubleClick={handleOpenSettings}
        />
        </>
    );
});

ErrorHandlingNode.displayName = 'ErrorHandlingNode';
