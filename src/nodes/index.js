const aiService = require('../services/ai');
const axios = require('axios');

const nodeHandlers = {
    // 1. userInput: simply passes data through. 
    // In a real app, might validate input.
    userInput: async (node, context) => {
        console.log(`[Node: ${node.id}] Executing userInput`);
        // content is already in context from the trigger, but we could log it or transform it
        return { next: true }; // Signal to proceed to next connected node
    },

    // 2. keywordCondition: checks context.userMessage
    keywordCondition: async (node, context) => {
        console.log(`[Node: ${node.id}] Executing keywordCondition`);
        const keyword = node.data.keyword ? node.data.keyword.toLowerCase() : '';
        const userMessage = context.userMessage ? context.userMessage.toLowerCase() : '';

        const isMatch = userMessage.includes(keyword);
        console.log(`   -> Keyword "${keyword}" in "${userMessage}"? ${isMatch}`);

        return { branch: isMatch ? 'true' : 'false' };
    },

    // 3. aiResponse: Generates AI response
    aiResponse: async (node, context) => {
        console.log(`[Node: ${node.id}] Executing aiResponse`);
        const response = await aiService.generateResponse(context.userMessage);
        context.aiResponse = response; // Store in context
        console.log(`   -> Generated: "${response}"`);
        return { next: true };
    },

    // 4. webhook: Sends POST request
    webhook: async (node, context) => {
        console.log(`[Node: ${node.id}] Executing webhook`);
        const url = node.data.url;
        if (!url) {
            console.error('   -> No URL provided for webhook');
            return { next: true }; // Don't break flow
        }

        try {
            console.log(`   -> Sending to ${url}`);
            // Fire and forget or await? Requirements say "Must not break flow if webhook fails"
            // We'll await to log success/fail but catch errors.
            await axios.post(url, { message: context.aiResponse });
            console.log('   -> Webhook sent successfully');
        } catch (err) {
            console.error(`   -> Webhook failed: ${err.message}`);
        }
        return { next: true };
    },

    // 5. end: Markers completion
    end: async (node, context) => {
        console.log(`[Node: ${node.id}] Executing end`);
        return { isEnd: true };
    }
};

module.exports = nodeHandlers;
