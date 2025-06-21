import { Server } from '@modelcontextprotocol/sdk/server/index.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import dotenv from 'dotenv';
import { registerTracxnTools } from './handlers/tools';
import { registerTracxnResources } from './handlers/resources';

// Load environment variables
dotenv.config();

async function main() {
  // Create MCP server instance
  const server = new Server(
    {
      name: 'tracxn-mcp',
      version: '1.0.0',
    },
    {
      capabilities: {
        tools: {},
        resources: {},
      },
    }
  );

  // Register tools and resources
  await registerTracxnTools(server);
  await registerTracxnResources(server);

  // Start the server
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.log('Tracxn MCP server running on stdio');
}

main().catch((error) => {
  console.error('Failed to start server:', error);
  process.exit(1);
});
