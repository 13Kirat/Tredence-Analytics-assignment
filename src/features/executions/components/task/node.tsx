'use client';

import { useReactFlow, type Node, type NodeProps } from '@xyflow/react';
import { CheckSquareIcon } from 'lucide-react';
import { memo, useState } from 'react';
import { BaseExecutionNode } from '../base-execution-node';
import { useNodeStatus } from '@/features/executions/hooks/use-node-status';
import { TaskDialog, type TaskFormValues } from './dialog';

type TaskNodeData = {
    title?: string;
    description?: string;
    assignee?: string;
    dueDate?: string;
};

type TaskNodeType = Node<TaskNodeData>;

export const TaskNode = memo((props: NodeProps<TaskNodeType>) => {
    const [dialogOpen, setDialogOpen] = useState(false);
    const { setNodes } = useReactFlow();

    const nodeData = props.data;

    const nodeStatus = useNodeStatus({
        nodeId: props.id,
        channel: '',
        topic: '',
    });

    const handleOpenSettings = () => setDialogOpen(true);

    const handleSubmit = (values: TaskFormValues) => {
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

    const name = nodeData?.title || 'Task';
    const description = nodeData?.assignee ? `Assignee: ${nodeData.assignee}` : 'Task execution node';

    return (
        <>
            <TaskDialog
                open={dialogOpen}
                onOpenChange={setDialogOpen}
                onSubmit={handleSubmit}
                defaultValues={nodeData}
            />
            <BaseExecutionNode
                {...props}
                icon={CheckSquareIcon}
                name={name}
                status={nodeStatus}
                description={description}
                onSettings={handleOpenSettings}
                onDoubleClick={handleOpenSettings}
            />
        </>
    );
});

TaskNode.displayName = 'TaskNode';