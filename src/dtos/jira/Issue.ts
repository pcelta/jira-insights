export interface JiraUser {
  self: string;
  accountId: string;
  avatarUrls?: Record<string, string>;
  displayName: string;
  active: boolean;
  timeZone?: string;
  accountType: string;
}

export interface JiraStatusCategory {
  self: string;
  id: number;
  key: string;
  colorName: string;
  name: string;
}

export interface JiraStatus {
  self: string;
  description: string;
  iconUrl: string;
  name: string;
  id: string;
  statusCategory: JiraStatusCategory;
}

export interface JiraPriority {
  self: string;
  iconUrl: string;
  name: string;
  id: string;
}

export interface JiraResolution {
  self: string;
  id: string;
  description: string;
  name: string;
}

export interface JiraIssueType {
  self: string;
  id: string;
  description: string;
  iconUrl: string;
  name: string;
  subtask: boolean;
  hierarchyLevel: number;
}

export interface JiraProject {
  self: string;
  id: string;
  key: string;
  name: string;
  projectTypeKey: string;
  simplified: boolean;
  avatarUrls?: Record<string, string>;
}

export interface JiraTimeTracking {
  originalEstimate?: string;
  remainingEstimate?: string;
  timeSpent?: string;
  originalEstimateSeconds?: number;
  remainingEstimateSeconds?: number;
  timeSpentSeconds?: number;
}

export interface JiraProgress {
  progress: number;
  total: number;
  percent: number;
}

export interface JiraWatches {
  self: string;
  watchCount: number;
  isWatching: boolean;
}

export interface JiraVotes {
  self: string;
  votes: number;
  hasVoted: boolean;
}

export interface JiraComment {
  comments: any[];
  self: string;
  maxResults: number;
  total: number;
  startAt: number;
}

export interface JiraWorklog {
  startAt: number;
  maxResults: number;
  total: number;
  worklogs: any[];
}

export interface JiraIssueLink {
  id: string;
  type: {
    id: string;
    name: string;
    inward: string;
    outward: string;
  };
  outwardIssue?: {
    id: string;
    key: string;
    self: string;
    fields: Partial<JiraIssueFields>;
  };
  inwardIssue?: {
    id: string;
    key: string;
    self: string;
    fields: Partial<JiraIssueFields>;
  };
}

export interface JiraDocumentContent {
  type: string;
  version: number;
  content: any[];
}

export interface JiraChangelogItem {
  field: string;
  fieldtype: string;
  fieldId?: string;
  from: string | null;
  fromString: string | null;
  to: string | null;
  toString: string | null;
}

export interface JiraChangelogHistory {
  id: string;
  author: JiraUser;
  created: string;
  items: JiraChangelogItem[];
}

export interface JiraChangelog {
  startAt: number;
  maxResults: number;
  total: number;
  histories: JiraChangelogHistory[];
}

export interface JiraIssueFields {
  // Core fields
  summary: string;
  description?: JiraDocumentContent | string | null;
  status: JiraStatus;
  statusCategory: JiraStatusCategory;
  priority?: JiraPriority;
  resolution?: JiraResolution | null;
  issuetype: JiraIssueType;
  project: JiraProject;

  // User fields
  creator?: JiraUser;
  reporter?: JiraUser;
  assignee?: JiraUser | null;

  // Date fields
  created: string;
  updated: string;
  resolutiondate?: string | null;
  duedate?: string | null;
  statuscategorychangedate?: string;

  // Time tracking
  timetracking?: JiraTimeTracking;
  timespent?: number | null;
  timeestimate?: number | null;
  timeoriginalestimate?: number | null;
  aggregatetimespent?: number | null;
  aggregatetimeestimate?: number | null;
  aggregatetimeoriginalestimate?: number | null;

  // Progress
  progress?: JiraProgress;
  aggregateprogress?: JiraProgress;
  workratio?: number;

  // Arrays
  labels?: string[];
  components?: Array<{ id: string; name: string; self?: string }>;
  fixVersions?: Array<{ id: string; name: string; released?: boolean; self?: string }>;
  versions?: Array<{ id: string; name: string; released?: boolean; self?: string }>;
  subtasks?: any[];
  issuelinks?: JiraIssueLink[];
  attachment?: any[];

  // Interaction fields
  watches?: JiraWatches;
  votes?: JiraVotes;
  comment?: JiraComment;
  worklog?: JiraWorklog;
  lastViewed?: string | null;

  // Other fields
  environment?: string | null;
  security?: any | null;
  issuerestriction?: {
    issuerestrictions: Record<string, any>;
    shouldDisplay: boolean;
  };

  // Custom fields (common ones)
  customfield_10016?: number | null; // Story points
  customfield_10020?: any[]; // Sprint
  customfield_10024?: string | null; // Status change date

  // Allow any other custom fields
  [key: string]: any;
}

export interface JiraIssue {
  expand: string;
  id: string;
  key: string;
  self: string;
  fields: JiraIssueFields;
  changelog?: JiraChangelog;
}

export interface JiraSearchResponse {
  expand: string;
  startAt: number;
  maxResults: number;
  total: number;
  issues: JiraIssue[];
}
