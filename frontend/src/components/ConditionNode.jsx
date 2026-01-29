import React from 'react';
import { Handle, Position } from 'reactflow';

const ConditionNode = ({ data }) => {
    const onChange = (evt) => {
        data.keyword = evt.target.value;
    };

    return (
        <div style={{ padding: '10px', borderRadius: '5px', border: '1px solid #777', background: '#fff' }}>
            <Handle type="target" position={Position.Left} />
            <div style={{ fontWeight: 'bold', fontSize: '12px' }}>Keyword Condition</div>
            <div style={{ marginTop: '5px' }}>
                <input
                    defaultValue={data.keyword}
                    onChange={onChange}
                    placeholder="Keyword..."
                    style={{ width: '100%', fontSize: '12px' }}
                />
            </div>
            <div style={{ marginTop: '5px', fontSize: '10px', display: 'flex', justifyContent: 'space-between' }}>
                <div style={{ color: 'green' }}>True ➔</div>
                <div style={{ color: 'red' }}>False ➔</div>
            </div>
            <Handle
                type="source"
                position={Position.Right}
                id="true"
                style={{ top: '65%', background: '#555' }}
            />
            <Handle
                type="source"
                position={Position.Right}
                id="false"
                style={{ top: '85%', background: '#555' }}
            />
        </div>
    );
};

export default ConditionNode;
