import { injectable, inject } from 'tsyringe';
import { Issue } from '../entities/Issue';
import { JiraClient } from '../clients/jira-client';
import { JiraIssue } from '../dtos/jira/Issue';

@injectable()
export class JiraIssueService {
  constructor(@inject(JiraClient) protected client: JiraClient) {}

  public async getIssue(issueId: string): Promise<JiraIssue> {
    return this.client.getIssue(issueId);
  }
}
