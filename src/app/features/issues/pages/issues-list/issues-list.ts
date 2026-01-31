import { CommonModule } from "@angular/common";
import { Component } from "@angular/core";
import { ActivatedRoute, Router, RouterLink } from "@angular/router";
import { catchError, map, of, startWith, switchMap } from "rxjs";
import { IssuesService } from "../../data/issues.service";
import { Issue, Label } from "../../data/issues.models";

type Params = {
  owner: string;
  repo: string;
  state: "open" | "closed" | "all";
  sort: "created" | "updated" | "comments";
  direction: "asc" | "desc";
  page: number;
  per_page: number;
  include_prs: boolean; // ✅ nuevo
};

type ViewState =
  | { kind: "loading" }
  | { kind: "error"; message: string }
  | { kind: "empty" }
  | { kind: "ready"; issues: Issue[] };

@Component({
  selector: "issues-list",
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: "./issues-list.html",
  styleUrl: "./issues-list.css",
})
export class IssuesList {
  readonly owner$;
  readonly repo$;
  readonly params$;
  readonly labels$;
  readonly view$;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private issues: IssuesService
  ) {
    this.owner$ = this.route.queryParamMap.pipe(map((p) => p.get("owner") ?? ""));
    this.repo$ = this.route.queryParamMap.pipe(map((p) => p.get("repo") ?? ""));

    this.params$ = this.route.queryParamMap.pipe(
      map(
        (p): Params => ({
          owner: p.get("owner") ?? "",
          repo: p.get("repo") ?? "",
          state: (p.get("state") ?? "open") as Params["state"],
          sort: (p.get("sort") ?? "updated") as Params["sort"],
          direction: (p.get("direction") ?? "desc") as Params["direction"],
          page: Number(p.get("page") ?? "1"),
          per_page: Number(p.get("per_page") ?? "10"),
          include_prs: p.get("include_prs") === "1", // ✅ nuevo (true si include_prs=1)
        })
      )
    );

    this.labels$ = this.params$.pipe(
      switchMap(({ owner, repo }) => {
        if (!owner || !repo) return of<Label[]>([]);
        return this.issues.listLabels(owner, repo).pipe(catchError(() => of([])));
      })
    );

    this.view$ = this.params$.pipe(
      switchMap((params) => {
        if (!params.owner || !params.repo) {
          return of<ViewState>({
            kind: "error",
            message: "Missing owner/repo. Go back and select a repository.",
          });
        }

        return this.issues.listIssues(params).pipe(
          map((items): ViewState =>
            items.length ? { kind: "ready", issues: items } : { kind: "empty" }
          ),
          startWith<ViewState>({ kind: "loading" }),
          catchError(() =>
            of<ViewState>({
              kind: "error",
              message: "Failed to load issues. Check repo name or rate limits.",
            })
          )
        );
      })
    );
  }

  backToRepo() {
    this.router.navigate(["/repo"]);
  }

  nextPage(params: Params) {
    this.router.navigate([], {
      queryParams: { page: params.page + 1 },
      queryParamsHandling: "merge",
    });
  }

  prevPage(params: Params) {
    this.router.navigate([], {
      queryParams: { page: Math.max(1, params.page - 1) },
      queryParamsHandling: "merge",
    });
  }

  toggleIncludePRs(params: Params) {
    const next = !params.include_prs;

    this.router.navigate([], {
      queryParams: {
        include_prs: next ? "1" : null, // si es false, lo limpiamos del URL
        page: 1, // ✅ UX: al cambiar modo, volvemos a page 1
      },
      queryParamsHandling: "merge",
    });
  }
}
