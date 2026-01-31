export type IssueState = "open" | "closed";

export type GitHubUser = {
  login: string;
  avatar_url?: string;
  html_url?: string;
};

export type Label = {
  id: number;
  name: string;
  color?: string;
  description?: string | null;
};

export type Issue = {
  id: number;
  number: number;
  title: string;
  state: IssueState;
  comments: number;

  user: GitHubUser;

  labels: Label[];

  body?: string | null;

  created_at: string;
  updated_at: string;

  // si viene, indica que es PR (para filtrar)
  pull_request?: unknown;

  html_url?: string;
};

export type Comment = {
  id: number;
  body: string;
  user: GitHubUser;
  created_at: string;
  updated_at: string;
  html_url?: string;
};
