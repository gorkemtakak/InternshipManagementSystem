import { Component, inject, OnInit } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import {
  MatSnackBarData,
  MatSnackBarType,
} from '../Common/alert-service/alert.model';
import { AlertService } from '../Common/alert-service/alert.service';
import { LoginService } from './login.service';
import { Router } from '@angular/router';

@Component({
  selector: 'login-component',
  templateUrl: './login.component.html',
  standalone: false,
})
export class LoginComponent implements OnInit {
  options: string = 'student';
  form = new FormGroup({
    email: new FormControl<string>(''),
    password: new FormControl<string>(''),
  });
  pageRoute = '';

  constructor(private alertService: AlertService, private router: Router) {}
  ngOnInit(): void {
    sessionStorage.clear();
  }

  selectedType(selectedType: string) {
    this.options = selectedType;
  }

  loginService = inject(LoginService);

  login() {
    debugger;
    switch (this.options) {
      case 'student':
        this.loginService.loginForStudent(
          this.form.controls['email'].value
            ? this.form.controls['email'].value
            : '',
          this.form.controls['password'].value
            ? this.form.controls['password'].value
            : ''
        );
        this.pageRoute = 'student-overview';
        this.router.navigate([this.pageRoute]);
        break;
      case 'teacher':
        this.loginService.loginForAdvisor(
          this.form.controls['email'].value
            ? this.form.controls['email'].value
            : '',
          this.form.controls['password'].value
            ? this.form.controls['password'].value
            : ''
        );
        this.pageRoute = 'advisor-overview';
        this.router.navigate([this.pageRoute]);

        break;
      case 'admin':
        this.loginService.loginForAdmin(
          this.form.controls['email'].value
            ? this.form.controls['email'].value
            : '',
          this.form.controls['password'].value
            ? this.form.controls['password'].value
            : ''
        );
        this.pageRoute = 'admin-overview';
        this.router.navigate([this.pageRoute]);

        break;

      case 'instutitionAdvisor':
        this.loginService.loginForInstutitionAdvisor(
          this.form.controls['email'].value
            ? this.form.controls['email'].value
            : '',
          this.form.controls['password'].value
            ? this.form.controls['password'].value
            : ''
        );
        this.pageRoute = 'instutitionAdvisor-overview';
        this.router.navigate([this.pageRoute]);

        break;

      case 'personel':
        this.loginService.loginForPersonel(
          this.form.controls['email'].value
            ? this.form.controls['email'].value
            : '',
          this.form.controls['password'].value
            ? this.form.controls['password'].value
            : ''
        );
        this.pageRoute = 'personel-overview';
        this.router.navigate([this.pageRoute]);
        break;

      default:
        this.alertService.open({
          type: 'warning' as MatSnackBarType,
          message: 'Wrong user type',
        } as MatSnackBarData);

        break;
    }
  }
}
