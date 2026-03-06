import { Component, OnInit } from '@angular/core';
import { StudentService } from './student.service';
import { AlertService } from '../Common/alert-service/alert.service';

@Component({
  selector: 'student-Announcements-component',
  templateUrl: './student.Announcements.html',
  standalone: false,
})
export class StudentAnnouncementComponent implements OnInit {
  constructor(
    protected studentService: StudentService,
    private alertService: AlertService
  ) {}
  ngOnInit(): void {
    this.getStudentById();
    this.getAnnouncement();
  }

  getStudentById() {
    const studentId = sessionStorage.getItem('userId');

    if (studentId) this.studentService.loginForStudent(studentId);
  }

  getAnnouncement() {
    const studentId = sessionStorage.getItem('userId');
    if (studentId) this.studentService.GetAnnouncementForStudent(studentId);
  }

  async downloadFile(type: string, file: string) {
    if (!file) {
      this.alertService.open({ message: 'No file found', type: 'warning' });
      return;
    }
    const dataURI = 'data:' + type + ';base64,' + file;
    const blob = await (await fetch(dataURI)).blob();
    const url = URL.createObjectURL(blob);
    window.open(url);
  }
}
