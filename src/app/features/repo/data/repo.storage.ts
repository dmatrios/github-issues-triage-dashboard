import { RepoRef } from "./repo.models";

const KEY = "gh_triage:last_repo";

export function loadLastRepo(): RepoRef | null {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<RepoRef>;
    if (!parsed.owner || !parsed.repo) return null;
    return { owner: parsed.owner, repo: parsed.repo };
  } catch {
    return null;
  }
}

export function saveLastRepo(repo: RepoRef): void {
  localStorage.setItem(KEY, JSON.stringify(repo));
}
