import React from 'react';
import { Handle, Position } from 'reactflow';

const WebhookNode = ({ data }) => {
    const onChange = (evt) => {
        data.url = evt.target.value;
    };

    return (
        <div style={{ padding: '10px', borderRadius: '5px', border: '1px solid #777', background: '#fff' }}>
            <Handle type="target" position={Position.Left} />
            <div style={{ fontWeight: 'bold', fontSize: '12px' }}>Webhook Node</div>
            <div style={{ marginTop: '5px' }}>
                <input
                    defaultValue={data.url}
                    onChange={onChange}
                    placeholder="Webhook URL..."
                    style={{ width: '100%', fontSize: '12px' }}
                />
            </div>
            <Handle type="source" position={Position.Right} />
        </div>
    );
};

export default WebhookNode;
