'use client';

import { useReactFlow, type Node, type NodeProps } from '@xyflow/react';
import { memo, useState } from 'react';
import { BaseExecutionNode } from '../base-execution-node';
import { useNodeStatus } from '../../hooks/use-node-status';
import {  GeminiDialog, GeminiFormValues } from './dialog';

type GeminiNodeData = {
    variableName?: string;
    credentialId?: string;
    systemPrompt?: string;
    userPrompt?: string;
    delay?: number;
    timeout?: number;
};

type GeminiNodeType = Node<GeminiNodeData>;

export const GeminiNode = memo((props: NodeProps<GeminiNodeType>) => {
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

    const handleSubmit = (values: GeminiFormValues) => {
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
    
    const description = nodeData?.userPrompt ? `gemini-2.0-flash: ${nodeData.userPrompt.slice(0, 50)}...` : 'Not configured';
    

    return (
        <>
        <GeminiDialog 
            open={dialogOpen}
            onOpenChange={setDialogOpen}
            onSubmit={handleSubmit}
            defaultValues={nodeData}
        />
        <BaseExecutionNode
            {...props}
            id={props.id}
            icon={'/logos/gemini.svg'}
            name='Gemini'
            status={nodeStatus}
            description={description}
            onSettings={handleOpenSettings}
            onDoubleClick={handleOpenSettings}
        />
        </>
    );
});

GeminiNode.displayName = 'GeminiNode';