import { inject, injectable } from 'tsyringe';
import { JiraIssue, JiraChangelogHistory } from '../dtos/jira/Issue';
import { Task } from '../entities/Task';
import { User } from '../entities/User';
import { UserService } from './UserService';
import { TaskRepository } from '../repositories/TaskRepository';

@injectable()
export class TaskService {
  constructor(
    @inject(UserService) protected readonly userService: UserService,
    @inject(TaskRepository) protected readonly taskRepository: TaskRepository
  ) {}

  public async saveFromJira(jiraIssue: JiraIssue): Promise<void> {
    const task = new Task();

    let transitionToInProgress: JiraChangelogHistory | undefined;
    let transitionToDone: JiraChangelogHistory | undefined;

    jiraIssue.changelog?.histories.forEach((historyItem: any) => {

      // in progress transition
      if (historyItem.items[0].to === '3') {
        transitionToInProgress = historyItem;
      }

      // done transition
      if (historyItem.items[0].to === '10000') {
        transitionToDone = historyItem;
      }
    });

    const user = new User();
    user.name = jiraIssue.fields.assignee?.displayName ?? '';
    user.externalUid = jiraIssue.fields.assignee?.accountId ?? '';
    user.email = '';

    this.userService.save(user);

    const existingTask = await this.taskRepository.findByKey(jiraIssue.key);
    if (existingTask) {
      return;
    }
    task.assignee = user;
    task.key = jiraIssue.key;
    task.createdAt = new Date(jiraIssue.fields.created);
    task.description = jiraIssue.fields.summary;
    if (transitionToInProgress) {
      task.startedAt = new Date(transitionToInProgress.created);
    }

    if (transitionToDone) {
      task.finishedAt = new Date(transitionToDone.created);
    }

    let estimate = 0;
    if (jiraIssue.fields.timetracking?.originalEstimateSeconds) {
      estimate = jiraIssue.fields.timetracking?.originalEstimateSeconds / 60;
    }

    task.estimate = estimate;

    this.taskRepository.persist(task, true);
  }
}
