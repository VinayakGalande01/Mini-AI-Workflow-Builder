import React, { useState, useCallback } from 'react';
import ReactFlow, {
  addEdge,
  Background,
  Controls,
  MiniMap,
  useNodesState,
  useEdgesState,
  MarkerType
} from 'reactflow';
import 'reactflow/dist/style.css';
import axios from 'axios';

import { ConditionNode, WebhookNode } from './components/Nodes';

const nodeTypes = {
  keywordCondition: ConditionNode,
  webhook: WebhookNode,
};

const initialNodes = [
  {
    id: '1',
    type: 'userInput',
    data: { label: '👤 User Input' },
    position: { x: 50, y: 150 },
    className: 'custom-node input-node'
  },
  {
    id: '2',
    type: 'keywordCondition',
    data: { keyword: 'price' },
    position: { x: 300, y: 120 }
  },
  {
    id: '3',
    type: 'aiResponse',
    data: { label: '🤖 AI (True Path)' },
    position: { x: 600, y: 30 },
    className: 'custom-node ai-node'
  },
  {
    id: '6',
    type: 'aiResponse',
    data: { label: '🤖 AI (False Path)' },
    position: { x: 600, y: 250 },
    className: 'custom-node ai-node'
  },
  {
    id: '4',
    type: 'webhook',
    data: { url: 'https://webhook.site/test' },
    position: { x: 880, y: 30 }
  },
  {
    id: '5',
    type: 'end',
    data: { label: '🏁 End' },
    position: { x: 1150, y: 150 },
    className: 'custom-node end-node'
  },
];

const initialEdges = [
  { id: 'e1-2', source: '1', target: '2', animated: true },
  {
    id: 'e2-3-t', source: '2', target: '3', sourceHandle: 'true',
    label: 'MATCHED', labelStyle: { fill: '#4ade80', fontWeight: 700 },
    style: { stroke: '#4ade80' },
    markerEnd: { type: MarkerType.ArrowClosed, color: '#4ade80' }
  },
  {
    id: 'e2-6-f', source: '2', target: '6', sourceHandle: 'false',
    label: 'NO MATCH', labelStyle: { fill: '#f87171', fontWeight: 700 },
    style: { stroke: '#f87171' },
    markerEnd: { type: MarkerType.ArrowClosed, color: '#f87171' }
  },
  { id: 'e3-4', source: '3', target: '4', animated: true },
  { id: 'e4-5', source: '4', target: '5' },
  { id: 'e6-5', source: '6', target: '5', animated: true },
];

function App() {
  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);
  const [userMessage, setUserMessage] = useState('I want to know the price');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const onConnect = useCallback((params) => setEdges((eds) => addEdge(params, eds)), [setEdges]);

  const runFlow = async () => {
    setLoading(true);
    try {
      const res = await axios.post('http://localhost:3000/execute-flow', {
        input: userMessage,
        nodes: nodes.map(n => ({ id: n.id, type: n.type, data: n.data })),
        edges: edges.map(e => ({ id: e.id, source: e.source, target: e.target, sourceHandle: e.sourceHandle }))
      });
      setResult(res.data);
    } catch (err) {
      setResult({ error: 'Connection failed' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ height: '100vh', width: '100vw', display: 'flex', flexDirection: 'column', background: '#0f172a' }}>
      <header style={{
        padding: '16px 24px',
        background: '#1e293b',
        borderBottom: '1px solid #334155',
        display: 'flex',
        gap: '20px',
        alignItems: 'center',
        boxShadow: '0 4px 20px rgba(0,0,0,0.3)'
      }}>
        <div style={{ fontSize: '20px', fontWeight: 800, color: '#38bdf8', letterSpacing: '-0.5px' }}>
          Mini AI Flow
        </div>
        <div style={{ flexGrow: 1, position: 'relative' }}>
          <input
            value={userMessage}
            onChange={(e) => setUserMessage(e.target.value)}
            placeholder="Type your message here..."
            style={{
              width: '100%',
              padding: '12px 16px',
              borderRadius: '10px',
              border: '1px solid #475569',
              background: '#0f172a',
              color: 'white',
              fontSize: '14px',
              boxSizing: 'border-box'
            }}
          />
        </div>
        <button
          onClick={runFlow}
          disabled={loading}
          style={{
            padding: '12px 28px',
            cursor: loading ? 'not-allowed' : 'pointer',
            background: loading ? '#475569' : '#0ea5e9',
            color: 'white',
            border: 'none',
            borderRadius: '10px',
            fontWeight: 700,
            transition: 'all 0.2s',
            boxShadow: '0 4px 14px rgba(14, 165, 233, 0.4)'
          }}
        >
          {loading ? 'Running...' : 'Run Flow'}
        </button>
      </header>

      <div style={{ flexGrow: 1 }}>
        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onConnect={onConnect}
          nodeTypes={nodeTypes}
          fitView
        >
          <Background color="#1e293b" gap={20} />
          <Controls />
        </ReactFlow>
      </div>

      {result && (
        <div style={{
          position: 'absolute', right: '32px', bottom: '32px', width: '380px',
          background: '#1e293b', padding: '24px', borderRadius: '16px',
          boxShadow: '0 20px 50px rgba(0,0,0,0.5)', border: '1px solid #334155', zIndex: 1000,
          color: 'white'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '16px' }}>
            <h3 style={{ margin: 0, fontSize: '18px', color: '#38bdf8' }}>Execution Results</h3>
            <button style={{ background: 'none', border: 'none', color: '#94a3b8', cursor: 'pointer' }} onClick={() => setResult(null)}>✕</button>
          </div>

          <div style={{ background: '#0f172a', padding: '16px', borderRadius: '12px', border: '1px solid #334155' }}>
            <div style={{ fontSize: '12px', color: '#94a3b8', marginBottom: '8px', textTransform: 'uppercase', fontWeight: 700 }}>AI Response</div>
            <div style={{ fontSize: '15px', color: '#e2e8f0', lineHeight: 1.6 }}>{result.response || result.error}</div>
          </div>

          {!result.error && (
            <div style={{ marginTop: '16px' }}>
              <div style={{ fontSize: '12px', color: '#94a3b8', marginBottom: '8px', textTransform: 'uppercase', fontWeight: 700 }}>Full Context</div>
              <pre style={{
                margin: 0, padding: '12px', background: '#0f172a', borderRadius: '8px',
                fontSize: '11px', color: '#4ade80', overflow: 'auto', maxHeight: '150px'
              }}>
                {JSON.stringify(result.context, null, 2)}
              </pre>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default App;
