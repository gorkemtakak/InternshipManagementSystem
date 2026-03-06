import { Component, OnInit } from '@angular/core';
import { AdminService } from './admin.service';
import { FormControl, FormGroup } from '@angular/forms';
import {
  CreateAdvisorRequest,
  CreatePersonelRequest,
  CreateStudentRequest,
  UpdateAdminRequest,
  UpdateAdvisorRequest,
  UpdatePersonelRequest,
  UpdateStudentRequest,
} from './admin.RequestResponse';
import { AlertService } from '../Common/alert-service/alert.service';
import {
  MatSnackBarData,
  MatSnackBarType,
} from '../Common/alert-service/alert.model';

@Component({
  selector: 'admin-UserPage2-component',
  templateUrl: './admin.UserPage2.html',
  standalone: false,
})
export class AdminUserPage2Component implements OnInit {
  constructor(
    public adminService: AdminService,
    private alertService: AlertService
  ) {}

  ngOnInit(): void {
    if (this.adminService.user) this.form.patchValue(this.adminService.user);
  }
  options = 'Student';
  form = new FormGroup({
    name: new FormControl<string>(''),
    surname: new FormControl<string>(''),
    email: new FormControl<string>(''),
    password: new FormControl<string>(''),
    department: new FormControl<string>(''),
    title: new FormControl<string>(''),
    schoolId: new FormControl<number | undefined>(undefined),
    advisorId: new FormControl<number | undefined>(undefined),
  });

  selectedType(userType: string) {
    this.options = userType;
  }

  save() {
    const adminId = sessionStorage.getItem('userId');

    const requestForStudent: CreateStudentRequest = {
      name: this.form.controls['name'].value
        ? this.form.controls['name'].value
        : '',
      surname: this.form.controls['surname'].value
        ? this.form.controls['surname'].value
        : '',
      email: this.form.controls['email'].value
        ? this.form.controls['email'].value
        : '',
      id: adminId ? adminId : '',
      password: this.form.controls['password'].value
        ? this.form.controls['password'].value
        : '',
      studentSchoolId: this.form.controls['schoolId'].value
        ? Number.parseInt(this.form.controls['schoolId'].value.toString())
        : 0,
      advisorId: this.form.controls['advisorId'].value
        ? Number.parseInt(this.form.controls['advisorId'].value.toString())
        : 0,
      department: this.form.controls['department'].value
        ? this.form.controls['department'].value
        : '',
    };

    const requestForAdvisor: CreateAdvisorRequest = {
      id: adminId ? adminId : '',
      advisorSchoolId: this.form.controls['schoolId'].value
        ? Number.parseInt(this.form.controls['schoolId'].value.toString())
        : 0,
      department: this.form.controls['department'].value
        ? this.form.controls['department'].value
        : '',
      email: this.form.controls['email'].value
        ? this.form.controls['email'].value
        : '',
      name: this.form.controls['name'].value
        ? this.form.controls['name'].value
        : '',
      password: this.form.controls['password'].value
        ? this.form.controls['password'].value
        : '',
      surname: this.form.controls['surname'].value
        ? this.form.controls['surname'].value
        : '',
    };

    const createPersonelRequest: CreatePersonelRequest = {
      department: this.form.controls['department'].value
        ? this.form.controls['department'].value
        : '',
      email: this.form.controls['email'].value
        ? this.form.controls['email'].value
        : '',
      name: this.form.controls['name'].value
        ? this.form.controls['name'].value
        : '',
      password: this.form.controls['password'].value
        ? this.form.controls['password'].value
        : '',
      surname: this.form.controls['surname'].value
        ? this.form.controls['surname'].value
        : '',
      title: this.form.controls['title'].value
        ? this.form.controls['title'].value
        : '',
      personelSchoolId: this.form.controls['schoolId'].value
        ? Number.parseInt(this.form.controls['schoolId'].value.toString())
        : 0,
    };

    switch (this.options) {
      case 'Student':
        if (!this.adminService.user)
          this.adminService.CreateStudent(requestForStudent);
        else {
          const updateStudentRequest: UpdateStudentRequest = {
            advisorId: this.adminService.user.advisorId ?? 0,
            email: this.form.controls['email'].value
              ? this.form.controls['email'].value
              : '',
            name: this.form.controls['name'].value
              ? this.form.controls['name'].value
              : '',
            isActive: true,
            studentId: this.adminService.user.id,
            id: adminId ? adminId : '',
            password: this.form.controls['password'].value
              ? this.form.controls['password'].value
              : '',
            studentSchoolId: this.form.controls['schoolId'].value
              ? Number.parseInt(this.form.controls['schoolId'].value.toString())
              : 0,
            surname: this.form.controls['surname'].value
              ? this.form.controls['surname'].value
              : '',
            department: this.form.controls['department'].value
              ? this.form.controls['department'].value
              : '',
          };
          this.adminService.UpdateStudent(updateStudentRequest);
        }

        break;
      case 'Advisor':
        if (!this.adminService.user)
          this.adminService.CreateAdvisors(requestForAdvisor);
        else {
          const updateAdvisorRequest: UpdateAdvisorRequest = {
            email: this.form.controls['email'].value
              ? this.form.controls['email'].value
              : '',
            name: this.form.controls['name'].value
              ? this.form.controls['name'].value
              : '',
            id: adminId ? adminId : '',
            password: this.form.controls['password'].value
              ? this.form.controls['password'].value
              : '',
            surname: this.form.controls['surname'].value
              ? this.form.controls['surname'].value
              : '',
            advisorId: this.form.controls['schoolId'].value
              ? this.form.controls['schoolId'].value
              : 0,
            advisorSystemId: this.adminService.user.id,
            department: this.form.controls['department'].value
              ? this.form.controls['department'].value
              : '',
          };
          this.adminService.UpdateAdvisors(updateAdvisorRequest);
        }
        break;
      case 'Personnel':
        if (!this.adminService.user)
          this.adminService.CreatePersonel(createPersonelRequest);
        else {
          const updatePersonelRequest: UpdatePersonelRequest = {
            password: this.form.controls['password'].value
              ? this.form.controls['password'].value
              : '',
            surname: this.form.controls['surname'].value
              ? this.form.controls['surname'].value
              : '',
            department: this.form.controls['department'].value
              ? this.form.controls['department'].value
              : '',
            email: this.form.controls['email'].value
              ? this.form.controls['email'].value
              : '',
            name: this.form.controls['name'].value
              ? this.form.controls['name'].value
              : '',
            id: this.adminService.user.id,
            title: this.form.controls['title'].value
              ? this.form.controls['title'].value
              : '',
          };
          this.adminService.UpdatePersonel(updatePersonelRequest);
        }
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
