import { inject, Injectable } from '@angular/core';
import { HttpService } from '../Common/http.service';
import { shareReplay } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { LoginRequest } from './request';

@Injectable({
  providedIn: 'root',
})
export class LoginApiService {
  httpService = inject(HttpService);

  constructor() {}

  loginForStudent(student: LoginRequest) {
    return this.httpService
      .get<string>(
        `https://localhost:44320/api/students/login?studentId=${student.studentId}&password=${student.password}`
      )
      .pipe(shareReplay());
  }
  loginForAdvisor(email: string, password: string) {
    return this.httpService
      .get<string>(
        `https://localhost:44320/api/advisors/login?email=${email}&password=${password}`
      )
      .pipe(shareReplay());
  }

  loginForAdmin(email: string, password: string) {
    return this.httpService
      .get<string>(
        `https://localhost:44320/api/admins/login?email=${email}&password=${password}`
      )
      .pipe(shareReplay());
  }

  loginForInstutitionAdvisor(email: string, password: string) {
    return this.httpService
      .get<string>(
        `https://localhost:44320/api/instutitionAdivors?email=${email}&password=${password}`
      )
      .pipe(shareReplay());
  }

  loginForPersonel(email: string, password: string) {
    return this.httpService
      .get<string>(
        `https://localhost:44320/api/personels?email=${email}&password=${password}`
      )
      .pipe(shareReplay());
  }
}
