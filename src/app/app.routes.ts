import { Routes } from '@angular/router';
import { Shell } from './shell/shell';

export const routes: Routes = [
  {
    path: "",
    component: Shell,
    children: [
      {
        path: "",
        redirectTo: "repo",
        pathMatch: "full",
      },
      {
        path: "repo",
        loadChildren: () =>
          import("./features/repo/repo.routes").then(m => m.REPO_ROUTES),
      },
      {
        path: "issues",
        loadChildren: () =>
          import("./features/issues/issues.routes").then(m => m.ISSUES_ROUTES),
      },
    ],
  },
];