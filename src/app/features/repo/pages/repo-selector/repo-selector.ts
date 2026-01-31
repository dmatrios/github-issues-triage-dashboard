import { CommonModule } from "@angular/common";
import { Component, AfterViewInit, ElementRef } from "@angular/core";
import { FormBuilder, Validators, ReactiveFormsModule } from "@angular/forms";
import { Router } from "@angular/router";
import gsap from "gsap";
import { loadLastRepo, saveLastRepo } from "../../data/repo.storage";

type RepoPreset = {
  owner: string;
  repo: string;
  label: string;
  note?: string;
};

@Component({
  selector: "repo-selector",
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: "./repo-selector.html",
  styleUrl: "./repo-selector.css",
})
export class RepoSelector implements AfterViewInit {
  readonly year = new Date().getFullYear();

  readonly presets: RepoPreset[] = [
    { owner: "facebook", repo: "react", label: "facebook/react", note: "High volume" },
    { owner: "microsoft", repo: "vscode", label: "microsoft/vscode", note: "Great triage" },
    { owner: "angular", repo: "angular", label: "angular/angular", note: "Structured labels" },
    { owner: "vercel", repo: "next.js", label: "vercel/next.js", note: "Modern OSS" },
    { owner: "axios", repo: "axios", label: "axios/axios", note: "Medium repo" },
    { owner: "lodash", repo: "lodash", label: "lodash/lodash", note: "Smaller / edge cases" },
  ];

  readonly form;

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private host: ElementRef
  ) {
    this.form = this.fb.group({
      owner: ["", [Validators.required, Validators.maxLength(100)]],
      repo: ["", [Validators.required, Validators.maxLength(100)]],
    });

    const last = loadLastRepo();
    if (last) this.form.patchValue(last);
  }

  ngAfterViewInit() {
    gsap.from(this.host.nativeElement, {
      opacity: 0,
      y: 10,
      duration: 0.35,
      ease: "power2.out",
    });
  }

  get owner() {
    return this.form.controls.owner;
  }

  get repo() {
    return this.form.controls.repo;
  }

  submit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const owner = (this.owner.value ?? "").trim();
    const repo = (this.repo.value ?? "").trim();

    saveLastRepo({ owner, repo });

    this.router.navigate(["/issues"], {
      queryParams: {
        owner,
        repo,
        state: "open",
        sort: "updated",
        direction: "desc",
        page: 1,
        per_page: 10,
      },
    });
  }

  applyPreset(p: RepoPreset) {
    this.form.patchValue({ owner: p.owner, repo: p.repo });
  }

  tryRandomExample() {
    if (!this.presets.length) return;

    const currentOwner = (this.owner.value ?? "").trim().toLowerCase();
    const currentRepo = (this.repo.value ?? "").trim().toLowerCase();

    // Evita repetir el mismo si justo ya está puesto (mejor UX)
    const candidates = this.presets.filter(
      (p) => !(p.owner.toLowerCase() === currentOwner && p.repo.toLowerCase() === currentRepo)
    );

    const list = candidates.length ? candidates : this.presets;
    const random = list[Math.floor(Math.random() * list.length)];

    this.applyPreset(random);
  }
}
