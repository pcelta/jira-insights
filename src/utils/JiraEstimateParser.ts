export class JiraEstimateParser {
  public static parseToHours(jiraText: string): number {
    const matches = jiraText.match('/^(.*[0-9])([a-z]{0,1})$/') || [];

    return Number(matches[0]) || 0;
  }
}
