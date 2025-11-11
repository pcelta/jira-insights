# Jira Insights CLI

A TypeScript-based CLI tool to extract and transform data from Jira using its API.

## Prerequisites

- Node.js (v14 or higher)
- A Jira account with API access
- Jira API token

## Setup

1. Install dependencies:
```bash
npm install
```

2. Create a `.env` file based on `.env.example`:
```bash
cp .env.example .env
```

3. Configure your Jira credentials in `.env`:
```
JIRA_BASE_URL=https://your-domain.atlassian.net
JIRA_EMAIL=your-email@example.com
JIRA_API_TOKEN=your-api-token-here
```

To generate a Jira API token, visit: https://id.atlassian.com/manage-profile/security/api-tokens

4. Build the project:
```bash
npm run build
```

## Usage

### Development Mode

Run the CLI in development mode with `tsx`:
```bash
npm run dev search-issues -- --jql "project = MYPROJECT" --max-results 10
```

### Production Mode

Build and run:
```bash
npm run build
npm start search-issues -- --jql "project = MYPROJECT" --max-results 10
```

### Available Commands

#### search-issues

Search for issues using JQL (Jira Query Language).

Options:
- `-j, --jql <query>` - JQL query string (default: "project = PROJECT")
- `-m, --max-results <number>` - Maximum number of results (default: 50)

Examples:
```bash
# Search issues in a specific project
npm run dev search-issues -- --jql "project = MYPROJECT"

# Search issues with specific status
npm run dev search-issues -- --jql "status = 'In Progress'" --max-results 20

# Search issues assigned to a user
npm run dev search-issues -- --jql "assignee = currentUser() AND status != Done"
```

## Project Structure

```
jira-insights/
├── src/
│   ├── index.ts          # CLI entry point
│   └── jira-client.ts    # Jira API client
├── dist/                 # Compiled output
├── .env                  # Environment variables (not in git)
├── .env.example          # Example environment variables
├── package.json
├── tsconfig.json
└── README.md
```

## Development

To add new commands or functionality, edit the files in the `src/` directory and rebuild the project.
