export class Issue {
  constructor(
    public readonly id: string,
    public readonly assignee: string,
    public readonly movedToInProgressAt: Date,
    public readonly movedToDoneAt: Date,
    public readonly originalEstimate: string
  ) {}
}
