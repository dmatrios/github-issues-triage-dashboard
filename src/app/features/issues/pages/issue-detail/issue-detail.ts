import { CommonModule } from "@angular/common";
import { Component, inject } from "@angular/core";
import { ActivatedRoute, Router, RouterLink } from "@angular/router";
import { catchError, combineLatest, map, of, startWith, switchMap } from "rxjs";
import { IssuesService } from "../../data/issues.service";
import type { Comment, Issue } from "../../data/issues.models";

type ViewState =
  | { kind: "loading" }
  | { kind: "error"; message: string }
  | { kind: "ready"; issue: Issue; comments: Comment[] };

@Component({
  selector: "issue-detail",
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: "./issue-detail.html",
  styleUrl: "./issue-detail.css",
})
export class IssueDetail {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly issues = inject(IssuesService);

  readonly owner$ = this.route.queryParamMap.pipe(map((p) => p.get("owner") ?? ""));
  readonly repo$ = this.route.queryParamMap.pipe(map((p) => p.get("repo") ?? ""));
  readonly number$ = this.route.paramMap.pipe(map((p) => Number(p.get("number") ?? "0")));

  readonly githubUrl$ = combineLatest([this.owner$, this.repo$, this.number$]).pipe(
    map(([owner, repo, number]) => {
      if (!owner || !repo || !number) return null;
      return `https://github.com/${owner}/${repo}/issues/${number}`;
    })
  );

  readonly view$ = combineLatest([this.owner$, this.repo$, this.number$]).pipe(
    switchMap(([owner, repo, number]) => {
      if (!owner || !repo || !number) {
        return of<ViewState>({
          kind: "error",
          message: "Missing owner/repo/issue number. Go back and open an issue again.",
        });
      }

      return this.issues.getIssue(owner, repo, number).pipe(
        switchMap((issue) =>
          this.issues
            .listComments(owner, repo, number)
            .pipe(map((comments) => ({ kind: "ready", issue, comments }) as ViewState))
        ),
        startWith<ViewState>({ kind: "loading" }),
        catchError(() =>
          of<ViewState>({
            kind: "error",
            message: "Failed to load issue detail. Check rate limits or repo permissions.",
          })
        )
      );
    })
  );

  backToList() {
    this.router.navigate(["/issues"], { queryParamsHandling: "merge" });
  }
}
