/**
 * LookedIn MCP Server
 *
 * This is a skeleton Model Context Protocol server that exposes
 * LookedIn's capabilities as tools that AI assistants can invoke.
 *
 * MCP lets you connect LookedIn to Claude Desktop, Claude Code, or
 * any MCP-compatible client so the AI can help you reflect.
 *
 * To run: npm run mcp:dev
 *
 * Learn more: https://modelcontextprotocol.io
 */

// MCP server implementation will use @modelcontextprotocol/sdk
// Install it when ready: npm install @modelcontextprotocol/sdk

interface Tool {
  name: string;
  description: string;
  inputSchema: Record<string, unknown>;
}

// Define the tools this MCP server will expose
const TOOLS: Tool[] = [
  {
    name: "start_reflection",
    description:
      "Start a new Socratic reflection session. The user shares what's on their mind, and LookedIn guides them toward clarity through questions.",
    inputSchema: {
      type: "object",
      properties: {
        topic: {
          type: "string",
          description: "What the user wants to reflect on",
        },
      },
      required: ["topic"],
    },
  },
  {
    name: "get_insights",
    description:
      "Retrieve patterns and themes from the user's past reflection sessions.",
    inputSchema: {
      type: "object",
      properties: {
        timeframe: {
          type: "string",
          enum: ["week", "month", "all"],
          description: "Time period to analyze",
        },
      },
    },
  },
  {
    name: "get_action_items",
    description:
      "Get the user's committed action items from their reflection sessions.",
    inputSchema: {
      type: "object",
      properties: {
        status: {
          type: "string",
          enum: ["pending", "completed", "all"],
          description: "Filter by action item status",
        },
      },
    },
  },
];

// Placeholder handler — wire this up when @modelcontextprotocol/sdk is installed
async function handleToolCall(
  name: string,
  args: Record<string, unknown>,
): Promise<string> {
  switch (name) {
    case "start_reflection":
      return `[MCP] Starting reflection on: ${args.topic}. This will connect to the Socratic engine.`;
    case "get_insights":
      return `[MCP] Fetching insights for timeframe: ${args.timeframe ?? "all"}. This will query the database.`;
    case "get_action_items":
      return `[MCP] Fetching action items with status: ${args.status ?? "all"}. This will query the database.`;
    default:
      return `Unknown tool: ${name}`;
  }
}

// Entry point — replace with proper MCP SDK server when ready
console.log("LookedIn MCP Server");
console.log("Available tools:", TOOLS.map((t) => t.name).join(", "));
console.log(
  "\nThis is a skeleton. Install @modelcontextprotocol/sdk to make it functional.",
);
console.log("See: https://modelcontextprotocol.io/quickstart/server");

export { TOOLS, handleToolCall };
