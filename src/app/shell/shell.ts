import { Component, AfterViewInit, ElementRef } from "@angular/core";
import { RouterOutlet, RouterLink } from "@angular/router";
import gsap from "gsap";

@Component({
  selector: "app-shell",
  standalone: true,
  imports: [RouterOutlet, RouterLink],
  templateUrl: "./shell.html",
  styleUrl: "./shell.css",
})
export class Shell implements AfterViewInit {
  readonly year = new Date().getFullYear();

  constructor(private host: ElementRef) {}

  ngAfterViewInit() {
    gsap.from(this.host.nativeElement, {
      opacity: 0,
      y: 8,
      duration: 0.4,
      ease: "power2.out",
    });
  }
}
