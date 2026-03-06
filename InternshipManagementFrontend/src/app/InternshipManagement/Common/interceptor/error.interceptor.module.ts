import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { AlertServiceModule } from '../alert-service/alert-service.module';
import { HTTP_INTERCEPTORS } from '@angular/common/http';
import { ErrorInterceptor } from './error.interceptor';
import { AlertService } from '../alert-service/alert.service';

@NgModule({
  imports: [CommonModule, AlertServiceModule],
  providers: [
    {
      provide: HTTP_INTERCEPTORS,
      useClass: ErrorInterceptor,
      multi: true,
      deps: [AlertService],
    },
  ],
})
export class InterceptorModule {}
