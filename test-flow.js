const axios = require("axios");

const flowPayload = {
    input: "I need help with price information",
    nodes: [
        { id: "1", type: "userInput", data: {} },
        { id: "2", type: "keywordCondition", data: { keyword: "price" } },
        { id: "3", type: "aiResponse", data: {} },
        { id: "4", type: "webhook", data: { url: "https://webhook.site/your-test-url" } },
        { id: "5", type: "end", data: {} }
    ],
    edges: [
        { id: "e1", source: "1", target: "2" },
        { id: "e2", source: "2", target: "3", sourceHandle: "true" },
        { id: "e3", source: "2", target: "3", sourceHandle: "false" },
        { id: "e4", source: "3", target: "4" },
        { id: "e5", source: "4", target: "5" }
    ]
};

(async () => {
    try {
        const res = await axios.post(
            "http://localhost:3000/execute-flow",
            flowPayload
        );

        console.log("=== FINAL RESPONSE ===");
        console.log(res.data);
    } catch (err) {
        console.error("Test failed:", err.message);
    }
})()
