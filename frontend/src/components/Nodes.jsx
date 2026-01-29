import React from 'react';
import { Handle, Position } from 'reactflow';

export const ConditionNode = ({ data }) => (
    <div className="custom-node condition-node">
        <Handle type="target" position={Position.Left} />
        <div className="node-title">⚖️ Keyword Check</div>
        <input
            className="node-input"
            defaultValue={data.keyword}
            onChange={(e) => { data.keyword = e.target.value; }}
            placeholder="Keyword..."
        />
        <div style={{ marginTop: '12px', fontSize: '11px', display: 'flex', justifyContent: 'space-between', fontWeight: 500 }}>
            <span style={{ color: '#4ade80' }}>TRUE</span>
            <span style={{ color: '#f87171' }}>FALSE</span>
        </div>
        <Handle
            type="source"
            position={Position.Right}
            id="true"
            style={{ top: '75%', background: '#4ade80' }}
        />
        <Handle
            type="source"
            position={Position.Right}
            id="false"
            style={{ top: '90%', background: '#f87171' }}
        />
    </div>
);

export const WebhookNode = ({ data }) => (
    <div className="custom-node webhook-node">
        <Handle type="target" position={Position.Left} />
        <div className="node-title">🔗 Webhook POST</div>
        <input
            className="node-input"
            defaultValue={data.url}
            onChange={(e) => { data.url = e.target.value; }}
            placeholder="https://..."
        />
        <Handle type="source" position={Position.Right} />
    </div>
);
