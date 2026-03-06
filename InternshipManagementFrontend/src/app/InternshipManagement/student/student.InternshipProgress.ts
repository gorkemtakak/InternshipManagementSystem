import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { StudentService } from './student.service';
import {
  CreateInternshipFormRequest,
  Option,
  UploadImageToFormRequest,
} from './student.RequestResponse';
import { AlertService } from '../Common/alert-service/alert.service';

@Component({
  selector: 'student-InternshipProgress-component',
  templateUrl: './student.InternshipProgress.html',
  standalone: false,
})
export class StudentInternshipProgressComponent implements OnInit {
  tabId = 0;
  courseCode = '';
  classYear = 0;
  address = '';
  phone = '';
  instutitionName = '';
  department = '';
  phoneNumber = '';
  instutitionAdvisorName = '';
  dateCount = 0;
  instutitionAdvisorEmail = '';
  instutitionAdvisorTitle = '';
  startDate!: Date;
  isDependentToParent = false;
  endDate!: Date;
  fileName = '';
  documentArray = '';
  internshipTypeId: Option = {
    name: 'Compulsory Internship In Summer Practice',
    value: 0,
  };

  options: Option[] = [
    {
      name: 'Compulsory Internship In Summer Practice',
      value: 0,
    },
    {
      name: 'Compulsory Internship In Spring',
      value: 1,
    },
    {
      name: 'Internship With Parametric WorkDays',
      value: 2,
    },
    {
      name: 'Voluntary Internship',
      value: 3,
    },
  ];

  @ViewChild('fileInput', { static: false }) fileInput!: ElementRef;
  constructor(
    protected studentService: StudentService,
    private alertService: AlertService
  ) {}
  ngOnInit(): void {
    this.studentService.GetAcceptenceForm();
  }

  selectTab(tabId: number) {
    this.tabId = tabId;
  }

  uploadFile(event: Event) {
    debugger;
    const target = event.target as HTMLInputElement;
    const files = target.files;

    if (!files || files.length == 0) return;

    if (files && files[0]) {
      const reader = new FileReader();
      reader.readAsDataURL(files[0]);

      reader.onload = () => {
        const data = reader.result as string;

        const parsedData = data.split(',');
        if (!data) return;

        const dataType = data.split(';base64,')[0].split('data:')[1];

        const base64 = parsedData[1];

        const fileName = files[0].name.split('.')[0];
        this.fileName = fileName;
        const documentArray = base64;
        this.documentArray = documentArray;
      };
    }
  }

  changeInternshipTypeId(opt: Option) {
    this.internshipTypeId = opt;
  }

  saveForInternshipForm() {
    debugger;
    const createFormRequest: CreateInternshipFormRequest = {
      address: this.address,
      classYear: this.classYear.toString(),
      courseCode: this.courseCode,
      dateCount: this.dateCount,
      department: this.studentService.student.department,
      endDate: this.endDate,
      faculty: '',
      instutitionName: this.instutitionName,
      isDependentToParent: this.isDependentToParent,
      phoneNumber: this.phoneNumber,
      studentPhoneNumber: this.phone,
      startDate: this.startDate,
      studentId: this.studentService.student.id,
      studentIdentityNumber: Number.parseInt(
        this.studentService.student.studentSchoolId
      ),
      studentName: this.studentService.student.name,
      studentSurname: this.studentService.student.surname,
      internshipTypeId: this.internshipTypeId.value,
      authorizedPersonTitle: this.instutitionAdvisorTitle,
      authorizedPersonEmail: this.instutitionAdvisorEmail,
    };

    this.studentService.CreateInternshipForm(createFormRequest);
  }

  uploadDocument() {
    const uploadDocumentRequest: UploadImageToFormRequest = {
      id: this.studentService.student.id,
      courseCode: this.courseCode,
      image: this.documentArray,
    };

    this.studentService.UploadImageToForm(uploadDocumentRequest);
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

  async downloadAcceptenceFile(type: string) {
    const file = this.studentService.acceptenceForm;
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
