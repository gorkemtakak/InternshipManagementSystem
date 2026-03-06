import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { AlertServiceModule } from '../Common/alert-service/alert-service.module';
import { HttpService } from '../Common/http.service';
import { LoginApiService } from './login.api.service';
import { LoginComponent } from './login.component';
import { LoginService } from './login.service';

@NgModule({
  declarations: [LoginComponent],
  imports: [CommonModule, FormsModule, ReactiveFormsModule, AlertServiceModule],
  exports: [LoginComponent],
  providers: [LoginService, LoginApiService, HttpService],
})
export class LoginModule {}
