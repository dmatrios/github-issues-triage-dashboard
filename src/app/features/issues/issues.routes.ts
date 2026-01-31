import { Routes } from "@angular/router";
import { IssuesList } from "./pages/issues-list/issues-list";
import { IssueDetail } from "./pages/issue-detail/issue-detail";

export const ISSUES_ROUTES: Routes = [
  {
    path: "",
    component: IssuesList,
  },
  {
    path: ":number",
    component: IssueDetail,
  },
];
