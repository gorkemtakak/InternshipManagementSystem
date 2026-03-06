export interface CreatePersonelRequest {
  name: string;
  surname: string;
  email: string;
  title: string;
  department: string;
  Ppassword: string;
}

export interface UpdatePersonelRequest {
  id: string;
  name: string;
  surname: string;
  email: string;
  title: string;
  department: string;
  password: string;
}

export interface GetStudentAdvisorWaitingFormCountResponse {
  studentCount: number;
  advisorCount: number;
  waitingFormCount: number;
}

export interface GetPersonelByIdResponse {
  id: string;
  name: string;
  surname: string;
  email: string;
  password: string;
  title: string;
  department: string;
  personelSchoolId: number;
}

export interface CreateInternshipFormRequest {
  id?: string;
  studentId: string;
  studentIdentityNumber: number;
  studentName: string;
  studentSurname: string;
  studentPhoneNumber: string;
  faculty: string;
  department: string;
  classYear: string;
  instutitionName: string;
  address: string;
  phoneNumber: string;
  courseCode: string;
  authorizedPersonTitle?: string;
  authorizedPersonEmail?: string;
  internshipTypeId: number;
  startDate: Date;
  endDate: Date;
  dateCount: number;
  isDependentToParent: boolean;
  name: string;
  surname: string;
  title: string;
  email: string;
  password: string;
  totalNumberOfEmployee: number;
  companyName: string;
  statusId: number;
  rejectReason: string;
}
