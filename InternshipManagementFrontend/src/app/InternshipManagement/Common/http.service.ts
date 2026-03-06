import {
  HttpClient,
  HttpContext,
  HttpHeaders,
  HttpParams,
} from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'any' })
export class HttpService {
  constructor(private httpClient: HttpClient) {}

  get<T>(url: string, model?: any, httpContext?: HttpContext): Observable<T> {
    if (model) {
      for (const key in model) {
        if (model[key] == null || model[key] == undefined || model[key] == '') {
          delete model[key];
        }
      }
      const params = new HttpParams({ fromObject: { model } });
      return this.httpClient.get<T>(url, { params, context: httpContext });
    } else {
      return this.httpClient.get<T>(url);
    }
  }

  post<T, D>(url: string, data?: D, httpContext?: HttpContext): Observable<T> {
    return this.httpClient.post<T>(url, JSON.stringify(data), {
      headers: new HttpHeaders(),
      context: httpContext,
    });
  }

  put<T, D>(url: string, data?: D, httpContext?: HttpContext): Observable<T> {
    return this.httpClient.put<T>(url, JSON.stringify(data), {
      context: httpContext,
    });
  }

  patch<T, D>(url: string, data?: D, httpContext?: HttpContext): Observable<T> {
    return this.httpClient.patch<T>(url, JSON.stringify(data), {
      context: httpContext,
    });
  }

  delete<T, D>(
    url: string,
    data?: D,
    httpContext?: HttpContext
  ): Observable<T> {
    return this.httpClient.delete<T>(url, {
      context: httpContext,
      body: JSON.stringify(data),
    });
  }
}
