import { Command } from 'commander';
import { container } from 'tsyringe';
import { JiraIssueService } from './services/JiraIssueService';
import { TaskService } from './services/TaskService';
import { JiraSearchService } from './services/JiraSearchService';
import { MikroORM } from '@mikro-orm/postgresql';
import mikroORMconfig from './config/mikro-orm.config';

export class Bootstrap {
  public async boot(): Promise<void> {
    await this.bootServices();
    await this.initCommands();
  }

  private async bootServices(): Promise<void> {
    container.registerInstance('MikroORM', await MikroORM.init(mikroORMconfig));
  }

  protected async initCommands(): Promise<void> {
    const program = new Command();

    program
      .name('jira-insights')
      .description('CLI tool to extract and transform data from Jira API')
      .version('1.0.0');

    program
      .command('process-completed-issues')
      .description('Search issues using JQL')
      .option('-s, --start <start>', 'Example: 2025-11-02 00:00')
      .option('-e, --end <end>', 'Example: 2025-11-02 23:59')
      .action(async (options) => {
        try {
          const service = container.resolve(JiraSearchService);
          const completedIssues = await service.searchCompletedIssues(
            new Date(options.start),
            new Date(options.end),
            100
          );

          const jiraIssueService = container.resolve(JiraIssueService);
          completedIssues.forEach(async (issueKey, idx) => {
            const issue = await jiraIssueService.getIssue(issueKey);
            console.log(issue);
          });
        } catch (error) {
          console.error('Error:', error instanceof Error ? error.message : error);
          process.exit(1);
        }
      });

    program
      .command('issue')
      .description('Get issue')
      .option('-i, --issue <ISSUE>', 'Issue ID', 'HMF1-5152')
      .action(async (options) => {
        try {
          const jiraIssueService = container.resolve<JiraIssueService>(JiraIssueService);
          const jiraIssue = await jiraIssueService.getIssue(options.issue);

          const taskService = container.resolve(TaskService);
          taskService.saveFromJira(jiraIssue);
        } catch (error) {
          console.error('Error:', error instanceof Error ? error.message : error);
          process.exit(1);
        }
      });

    program.parse();
  }
}
