import { injectable, inject } from 'tsyringe';
import { JiraClient } from '../clients/jira-client';
import { UtilDate } from '../utils/Date';

@injectable()
export class JiraSearchService {
  constructor(@inject(JiraClient) protected client: JiraClient) {}

  public async searchCompletedIssues(
    dateStart: Date,
    dateEnd: Date,
    maxResults: number
  ): Promise<number[]> {
    const start = new UtilDate(dateStart);
    const end = new UtilDate(dateEnd);
    const jql = `resolution = Done and resolutiondate >= "${start.formatToJQL()}" and resolutiondate <= "${end.formatToJQL()}" and status IN (Resolved, Deployed) AND assignee IN(712020:c1e059e2-cd60-4b86-910f-f3b2328e49fd, 712020:99496765-b316-4dee-a706-252dc75a7bdd,61c15e977aa7ac00706aacd7)`;
    const response = await this.client.searchIssues(jql, maxResults);

    return response.map((issue) => issue.key);
  }
}
