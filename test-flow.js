const axios = require('axios');
const fs = require('fs');

const flow = {
    input: "I need help with price information",
    nodes: [
        { id: '1', type: 'userInput', data: {} },
        { id: '2', type: 'keywordCondition', data: { keyword: 'price' } },
        { id: '3', type: 'aiResponse', data: {} },
        { id: '4', type: 'webhook', data: { url: 'https://postman-echo.com/post' } },
        { id: '5', type: 'end', data: {} },
        { id: '6', type: 'aiResponse', data: { prompt: "fallback" } },
        { id: '7', type: 'end', data: {} }
    ],
    edges: [
        { id: 'e1-2', source: '1', target: '2' },
        { id: 'e2-3', source: '2', target: '3', sourceHandle: 'true' }, // Match path
        { id: 'e3-4', source: '3', target: '4' },
        { id: 'e4-5', source: '4', target: '5' },
        { id: 'e2-6', source: '2', target: '6', sourceHandle: 'false' }, // No match path
        { id: 'e6-7', source: '6', target: '7' }
    ]
};

async function runTest() {
    const logs = [];
    const log = (msg) => {
        console.log(msg);
        logs.push(msg);
    };

    try {
        log('Sending flow execution request...');
        const response = await axios.post('http://localhost:3000/execute-flow', flow);
        log('Response Status: ' + response.status);
        log('Response Data: ' + JSON.stringify(response.data, null, 2));
    } catch (error) {
        log('Test Failed: ' + error.message);
        if (error.response) {
            log('Server Error Data: ' + JSON.stringify(error.response.data));
        }
    } finally {
        fs.writeFileSync('test-result.log', logs.join('\n'));
    }
}

runTest();
