import { Injectable } from "@angular/core";
import { Observable, map } from "rxjs";
import { ApiClient } from "../../../shared/api/api-client";
import { Comment, Issue, Label } from "./issues.models";

@Injectable({ providedIn: "root" })
export class IssuesService {
  constructor(private api: ApiClient) {}

  listIssues(args: {
    owner: string;
    repo: string;
    state: "open" | "closed" | "all";
    sort: "created" | "updated" | "comments";
    direction: "asc" | "desc";
    page: number;
    per_page: number;
    labels?: string;
  }): Observable<Issue[]> {
    const { owner, repo, ...params } = args;

    return this.api
      .get<Issue[]>(`/repos/${owner}/${repo}/issues`, { params })
      .pipe(
        // GitHub mezcla Issues + PRs; PRs tienen "pull_request"
        map((items) => items.filter((it) => !("pull_request" in it)))
      );
  }

  listLabels(owner: string, repo: string): Observable<Label[]> {
    return this.api.get<Label[]>(`/repos/${owner}/${repo}/labels`, {
      params: { per_page: 100, page: 1 },
    });
  }

  getIssue(owner: string, repo: string, number: number): Observable<Issue> {
    return this.api.get<Issue>(`/repos/${owner}/${repo}/issues/${number}`);
  }

  listComments(owner: string, repo: string, number: number): Observable<Comment[]> {
    return this.api.get<Comment[]>(`/repos/${owner}/${repo}/issues/${number}/comments`, {
      params: { per_page: 50, page: 1 },
    });
  }
}
