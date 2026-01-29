const nodeHandlers = require('./nodes');

class FlowExecutor {
    constructor(nodes, edges, input) {
        this.nodes = nodes;
        this.edges = edges;
        this.context = {
            userMessage: input,
            aiResponse: null
        };
    }

    async execute() {
        console.log('--- Starting Flow Execution ---');

        // 1. Find Start Node (Assuming 'userInput' or checking incoming edges)
        // Simple approach: Find node of type 'userInput'
        let currentNode = this.nodes.find(n => n.type === 'userInput');

        if (!currentNode) {
            console.error('No userInput node found. Starting from first node in list fallback.');
            currentNode = this.nodes[0];
        }

        while (currentNode) {
            const handler = nodeHandlers[currentNode.type];

            if (!handler) {
                console.error(`Unknown node type: ${currentNode.type}`);
                break;
            }

            // Execute implementation
            const result = await handler(currentNode, this.context);

            if (result.isEnd) {
                break;
            }

            // Determine next node
            currentNode = this.findNextNode(currentNode.id, result);
        }

        console.log('--- Flow Execution Complete ---');
        return {
            response: this.context.aiResponse,
            context: this.context
        };
    }

    findNextNode(currentId, result) {
        // Find edges starting from current currentId
        const outgoingEdges = this.edges.filter(e => e.source === currentId);

        if (outgoingEdges.length === 0) return null;

        // Condition handling
        if (result.branch) {
            // Check for handle matching branch name (e.g., 'true' or 'false')
            // ReactFlow handles are usually stored in 'sourceHandle' property on edge
            const matchedEdge = outgoingEdges.find(e => e.sourceHandle === result.branch);
            return matchedEdge ? this.getNodeById(matchedEdge.target) : null;
        }

        // Default single path
        return this.getNodeById(outgoingEdges[0].target);
    }

    getNodeById(id) {
        return this.nodes.find(n => n.id === id);
    }
}

module.exports = FlowExecutor;
