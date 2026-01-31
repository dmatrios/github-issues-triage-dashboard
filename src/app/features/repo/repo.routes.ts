import { Routes } from "@angular/router";
import { RepoSelector } from "./pages/repo-selector/repo-selector";

export const REPO_ROUTES: Routes = [
  {
    path: "",
    component: RepoSelector,
  },
];
