import { DOCUMENT } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';

export interface ContactRequest {
  name: string;
  email: string;
  subject: string;
  message: string;
  website: string;
}

@Injectable({ providedIn: 'root' })
export class ContactService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl =
    inject(DOCUMENT).querySelector<HTMLMetaElement>('meta[name="api-base-url"]')?.content ?? '';

  /** The free API host sleeps when idle, so wake it before the visitor reaches the form. */
  wake(): void {
    if (this.baseUrl) this.http.get(`${this.baseUrl}/api/health`).subscribe({ error: () => {} });
  }

  send(request: ContactRequest): Observable<void> {
    return this.http.post<void>(`${this.baseUrl}/api/contact`, request);
  }
}
