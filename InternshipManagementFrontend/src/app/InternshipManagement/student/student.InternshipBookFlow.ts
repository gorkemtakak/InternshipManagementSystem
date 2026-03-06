import { Component } from '@angular/core';
import { StudentService } from './student.service';
import { GetFormDetailResponse } from './student.RequestResponse';

@Component({
  selector: 'student-InternshipBookFlow-component',
  templateUrl: './student.InternshipBookFlow.html',
  standalone: false,
})
export class StudentInternhsipBookFlowComponent {
  constructor(protected studentService: StudentService) {}

  selectedDetail(selectedDetail: GetFormDetailResponse) {
    this.studentService.selectedDetail = selectedDetail;
  }
}
