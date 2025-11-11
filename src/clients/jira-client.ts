import { injectable, inject } from 'tsyringe';
import axios, { AxiosInstance } from 'axios';
import { JiraIssue } from '../dtos/jira/Issue';

export interface JiraConfig {
  baseUrl: string;
  email: string;
  apiToken: string;
}

@injectable()
export class JiraClient {
  private client: AxiosInstance;

  constructor() {
    const baseUrl = process.env.JIRA_BASE_URL;
    const email = process.env.JIRA_EMAIL;
    const apiToken = process.env.JIRA_API_TOKEN;

    if (!baseUrl || !email || !apiToken) {
      throw new Error(
        'Missing required Jira configuration. Please set JIRA_BASE_URL, JIRA_EMAIL, and JIRA_API_TOKEN in your .env file or pass config to constructor.'
      );
    }

    this.client = axios.create({
      baseURL: baseUrl,
      auth: {
        username: email,
        password: apiToken,
      },
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
      },
    });
  }

  async searchIssues(jql: string, maxResults: number = 50): Promise<any> {
    try {
      const response = await this.client.get('/rest/api/3/search/jql', {
        params: {
          jql,
          maxResults,
          fields: 'description,',
        },
      });

      return response.data.issues;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        throw new Error(`Jira API error: ${error.response?.data?.errorMessages || error.message}`);
      }
      throw error;
    }
  }

  async getIssue(issueKey: string): Promise<JiraIssue> {
    try {
      const response = await this.client.get(`/rest/api/3/issue/${issueKey}?expand=changelog`);
      return response.data as JiraIssue;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        throw new Error(`Jira API error: ${error.response?.data?.errorMessages || error.message}`);
      }
      throw error;
    }
  }
}
