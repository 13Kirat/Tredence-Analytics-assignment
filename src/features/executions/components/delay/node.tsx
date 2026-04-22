'use client';

import { useReactFlow, type Node, type NodeProps } from '@xyflow/react';
import { memo, useState } from 'react';
import { BaseExecutionNode } from '../base-execution-node';
import { useNodeStatus } from '../../hooks/use-node-status';
import { DelayDialog, DelayFormValues } from './dialog';
import { ClockIcon } from 'lucide-react';

type DelayNodeData = {
    delayTime?: number;
    timeout?: number;
};

type DelayNodeType = Node<DelayNodeData>;

export const DelayNode = memo((props: NodeProps<DelayNodeType>) => {
    const [dialogOpen, setDialogOpen] = useState(false);
    const { setNodes } = useReactFlow();
    
    const nodeData = props.data;

    const nodeStatus = useNodeStatus({
        nodeId: props.id,
        channel: '',
        topic: '',
        delay: nodeData?.delayTime,
        timeout: nodeData?.timeout,
    });

    const handleOpenSettings = () => setDialogOpen(true);

    const handleSubmit = (values: DelayFormValues) => {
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
    
    const description = nodeData?.delayTime ? `Wait: ${nodeData.delayTime}ms` : 'Not configured';

    return (
        <>
        <DelayDialog 
            open={dialogOpen}
            onOpenChange={setDialogOpen}
            onSubmit={handleSubmit}
            defaultValues={nodeData}
        />
        <BaseExecutionNode
            {...props}
            id={props.id}
            icon={ClockIcon}
            name='Delay'
            status={nodeStatus}
            description={description}
            onSettings={handleOpenSettings}
            onDoubleClick={handleOpenSettings}
        />
        </>
    );
});

DelayNode.displayName = 'DelayNode';
