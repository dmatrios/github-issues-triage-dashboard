import { Injectable } from "@angular/core";
import { HttpClient, HttpHeaders, HttpParams } from "@angular/common/http";
import { environment } from "../../../enveroiments/environment";
import { Observable } from "rxjs";

@Injectable({ providedIn: "root" })
export class ApiClient {
  private readonly baseUrl = "https://api.github.com";

  constructor(private http: HttpClient) {}

  get<T>(
    path: string,
    options?: { params?: Record<string, string | number | boolean | undefined> }
  ): Observable<T> {
    const url = `${this.baseUrl}${path}`;

    let params = new HttpParams();
    for (const [k, v] of Object.entries(options?.params ?? {})) {
      if (v === undefined || v === null) continue;
      params = params.set(k, String(v));
    }

    let headers = new HttpHeaders({
      Accept: "application/vnd.github+json",
    });

    // Token opcional (lo agregaremos en env luego)
    const token = (environment as any).githubToken as string | undefined;
    if (token) headers = headers.set("Authorization", `Bearer ${token}`);

    return this.http.get<T>(url, { params, headers });
  }
}
