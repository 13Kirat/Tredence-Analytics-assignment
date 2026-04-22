'use client';

import { ErrorView, LoadingView } from "@/components/entity-components";
import { useSuspenseWorkflow } from "@/features/workflows/hooks/use-workflows";
import {
    ReactFlow,
    applyNodeChanges,
    applyEdgeChanges,
    addEdge,
    type Node,
    type Edge,
    type NodeChange,
    type Connection,
    type EdgeChange,
    Background,
    Controls,
    MiniMap,
    Panel,
    SelectionMode
} from '@xyflow/react';
import { useState, useCallback, useMemo } from 'react';

import '@xyflow/react/dist/style.css';
import { nodeComponents } from "@/config/node-components";
import { AddNodeButton } from "./add-node-button";
import { useSetAtom } from "jotai";
import { editorAtom } from "../store/atoms";
import { ExecuteWorkflowButton } from "./execute-workflow-button";
import { NodeType } from "@/lib/types";

export const EditorLoading = () => {
    return <LoadingView message='Loading editor...' />;
};

export const EditorError = () => {
    return <ErrorView message='Error loading editor' />
}

export const Editor = ({ workflowId }: { workflowId: string }) => {
    const { data: workflow } = useSuspenseWorkflow(workflowId);

    const setEditor = useSetAtom(editorAtom);

    const initialNodes = useMemo(() => {
        return workflow.nodes.map((node) => ({
            ...node,
            data: {
                ...node.data,
                workflowId,
            },
        }));
    }, [workflow.nodes, workflowId]);

    const [nodes, setNodes] = useState<Node[]>(initialNodes);
    const [edges, setEdges] = useState<Edge[]>(workflow.edges);

    const onNodesChange = useCallback(
        (changes: NodeChange[]) => setNodes((nodesSnapshot) => applyNodeChanges(changes, nodesSnapshot)),
        [],
    );
    const onEdgesChange = useCallback(
        (changes: EdgeChange[]) => setEdges((edgesSnapshot) => applyEdgeChanges(changes, edgesSnapshot)),
        [],
    );
    const onConnect = useCallback(
        (params: Connection) => setEdges((edgesSnapshot) => addEdge(params, edgesSnapshot)),
        [],
    );

    const onNodesDelete = useCallback((deleted: Node[]) => {
        setNodes((nodes) => nodes.filter((node) => !deleted.some((d) => d.id === node.id)));
        setEdges((edges) => edges.filter((edge) => !deleted.some((d) => d.id === edge.source || d.id === edge.target)));
    }, []);

    const onEdgesDelete = useCallback((deleted: Edge[]) => {
        setEdges((edges) => edges.filter((edge) => !deleted.some((d) => d.id === edge.id)));
    }, []);

    const hasManualTrigger = useMemo(() => {
        return nodes.some((node) => node.type === NodeType.MANUAL_TRIGGER || node.type === NodeType.START || node.type === NodeType.WEBHOOK || node.type === NodeType.GOOGLE_FORM_TRIGGER);
    }, [nodes]);

    return (
        <div className="size-full" tabIndex={0}>
            <ReactFlow
                nodes={nodes}
                edges={edges}
                onNodesChange={onNodesChange}
                onEdgesChange={onEdgesChange}
                onConnect={onConnect}
                onNodesDelete={onNodesDelete}
                onEdgesDelete={onEdgesDelete}
                nodeTypes={nodeComponents}
                onInit={setEditor}
                fitView
                snapGrid={[10, 10]}
                snapToGrid
                panOnScroll
                panOnDrag={true}
                selectionOnDrag={true}
                selectionMode={SelectionMode.Partial}
                deleteKeyboardCodes={['Backspace', 'Delete']}
            >
                <Background />
                <Controls />
                <MiniMap />
                <Panel position="top-right">
                    <AddNodeButton workflowId={workflowId} />
                </Panel>
                {hasManualTrigger && (
                    <Panel position="bottom-center">
                        <ExecuteWorkflowButton workflowId={workflowId} />
                    </Panel>
                )}
            </ReactFlow>
        </div>
    );
};