import {
  HttpErrorResponse,
  HttpEvent,
  HttpHandler,
  HttpInterceptor,
  HttpRequest,
  HttpResponse,
} from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { catchError, EMPTY, Observable } from 'rxjs';
import { AlertService } from '../alert-service/alert.service';
import { DISABLE_INTERCEPTOR } from '../http.context';
import { Router } from '@angular/router';

@Injectable()
export class ErrorInterceptor implements HttpInterceptor {
  constructor(private alertService: AlertService) {}
  router = inject(Router);
  intercept(
    request: HttpRequest<unknown>,
    next: HttpHandler
  ): Observable<HttpEvent<unknown>> {
    if (request.context.get(DISABLE_INTERCEPTOR)) {
      return next.handle(request);
    } else {
      return next.handle(request).pipe(
        catchError((error: HttpErrorResponse) => {
          debugger;
          if (error) {
            this.alertService.open({
              title: this.getErrorTitle(error),
              message: error?.error?.ResultText || this.getErrorMessage(error),
              type: 'danger',
            });
          }
          if (error.status == 422) {
            this.router.navigate(['']);
          }

          return EMPTY;
        })
      );
    }
  }

  private getErrorTitle(error: HttpErrorResponse): string {
    if (error.status == 0) {
      return 'An Error Occured';
    } else if (error.status == 400) return 'Bad Request';
    else if (error.status == 401) return 'Unuthorized';
    else if (error.status == 403) return 'Forbidden';
    else if (error.status == 404) return 'Not Found';
    else if (error.status == 500) return 'Error Occured In API';
    //  else if(error.status==422)
    else {
      return 'Interceptor Error';
    }
  }
  private getErrorMessage(error: HttpErrorResponse): string {
    debugger;
    if (error.status == 0) {
      return 'An Error Occured';
    } else if (error.status == 400) return 'Bad Request';
    else if (error.status == 401) return 'Unuthorized';
    else if (error.status == 403) return 'Forbidden';
    else if (error.status == 404) return 'Not Found';
    else if (error.status == 500) return 'Error Occured In API';
    else {
      return (
        error.error ||
        error.error.ResultText ||
        error.error.Message ||
        'An error occured'
      );
    }
  }
}
