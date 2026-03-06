import { inject, Injectable } from '@angular/core';
import { LoginApiService } from './login.api.service';
import { LoginRequest } from './request';

@Injectable({
  providedIn: 'root',
})
export class LoginService {
  constructor() {}
  loginApiService = inject(LoginApiService);

  loginForStudent(studentId: string, password: string) {
    const model: LoginRequest = { password: password, studentId: studentId };
    this.loginApiService.loginForStudent(model).subscribe((res) => {
      sessionStorage.setItem('userId', res);
    });
  }

  loginForAdvisor(advisorId: string, password: string) {
    this.loginApiService
      .loginForAdvisor(advisorId, password)
      .subscribe((res) => {
        sessionStorage.setItem('userId', res);
      });
  }

  loginForInstutitionAdvisor(advisorId: string, password: string) {
    this.loginApiService
      .loginForInstutitionAdvisor(advisorId, password)
      .subscribe((res) => {
        sessionStorage.setItem('userId', res);
      });
  }

  loginForPersonel(advisorId: string, password: string) {
    this.loginApiService
      .loginForPersonel(advisorId, password)
      .subscribe((res) => {
        sessionStorage.setItem('userId', res);
      });
  }

  loginForAdmin(advisorId: string, password: string) {
    this.loginApiService.loginForAdmin(advisorId, password).subscribe((res) => {
      sessionStorage.setItem('userId', res);
    });
  }
}
