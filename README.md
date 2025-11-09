# Tracxn MCP Server

A Model Context Protocol (MCP) server that wraps the Tracxn REST API, providing a standardized interface for LLMs to interact with Tracxn data.

<a href="https://glama.ai/mcp/servers/@pHequals7/tracxn-mcp">
  <img width="380" height="200" src="https://glama.ai/mcp/servers/@pHequals7/tracxn-mcp/badge" alt="Tracxn Server MCP server" />
</a>

## Prerequisites

- Node.js 20 or higher
- Tracxn API key

## Setup

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd tracxn-mcp
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file:
   ```bash
   cp .env.example .env
   ```

4. Add your Tracxn API key to the `.env` file:
   ```
   TRACXN_API_KEY=your_api_key_here
   ```

## Running the Server

Development mode:
```bash
npm run dev
```

Production mode:
```bash
npm run build
npm start
```

The server will start on port 3000 by default. You can change this by setting the `PORT` environment variable.

## Available Tools

- `get_company`: Fetch detailed information about a company
- More tools will be added based on Tracxn API endpoints

## Resources

- `tracxn_raw`: Access raw JSON data from any Tracxn API endpoint (read-only)

## Error Handling

The server includes:
- Rate limiting with exponential backoff and jitter
- Error classification for common HTTP status codes
- Proper error propagation to clients

## License

MIT