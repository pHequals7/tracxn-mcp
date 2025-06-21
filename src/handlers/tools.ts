import { Server } from '@modelcontextprotocol/sdk/server/index.js';
import { Tool, ListToolsRequestSchema, CallToolRequestSchema } from '@modelcontextprotocol/sdk/types.js';
import { z } from 'zod';
import axios from 'axios';

// Create axios instance with base configuration
const tracxnClient = axios.create({
  baseURL: 'https://platform.tracxn.com/a/api',
  headers: {
    'Authorization': `Bearer ${process.env.TRACXN_API_KEY}`,
    'Content-Type': 'application/json',
  },
});

// Add retry logic with exponential backoff
tracxnClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    if (error.response?.status === 429) {
      const retryAfter = error.response.headers['retry-after'] || 5;
      const jitter = Math.random() * 1000;
      await new Promise(resolve => setTimeout(resolve, retryAfter * 1000 + jitter));
      return tracxnClient(error.config);
    }
    return Promise.reject(error);
  }
);

interface ToolArgs {
  companyId: string;
}

export async function registerTracxnTools(server: Server) {
  // Example tool for fetching company information
  const getCompanyTool: Tool = {
    name: 'get_company',
    description: 'Fetch detailed information about a company from Tracxn',
    inputSchema: {
      type: 'object',
      properties: {
        companyId: {
          type: 'string',
          description: 'The unique identifier of the company'
        }
      },
      required: ['companyId']
    },
    outputSchema: {
      type: 'object',
      properties: {
        id: { type: 'string' },
        name: { type: 'string' },
        description: { type: 'string' }
      },
      required: ['id', 'name']
    }
  };

  // Register the tool with the server
  server.setRequestHandler(ListToolsRequestSchema, async () => ({
    tools: [getCompanyTool]
  }));

  server.setRequestHandler(CallToolRequestSchema, async (request) => {
    const { name, arguments: args } = request.params;
    if (!args) {
      throw new Error('No arguments provided');
    }
    if (name !== 'get_company') {
      throw new Error(`Unknown tool: ${name}`);
    }
    const toolArgs = args as unknown as ToolArgs;
    if (!toolArgs.companyId) {
      throw new Error('companyId is required');
    }
    const response = await tracxnClient.get(`/companies/${toolArgs.companyId}`);
    return {
      content: [{ type: 'text', text: JSON.stringify(response.data) }],
      isError: false
    };
  });
} 