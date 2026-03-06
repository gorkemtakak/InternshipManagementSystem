import { GetFormDetailResponse } from '../student/student.RequestResponse';

export interface CreateAdvisorRequest {
  id: string;
  name: string;
  surname: string;
  email: string;
  password: string;
  department: string;
  advisorSchoolId: number;
}

export interface UpdateAdvisorRequest {
  id: string;
  advisorId: string;
  name: string;
  surname: string;
  email: string;
  password: string;
  department: string;
}

export interface GetStudentByAdvisorIdResponse {
  id: string;
  advisorId: string;
  name: string;
  surname: string;
  email: string;
  password: string;
  studentSchoolId: number;
  isActive: boolean;
  department: string;
  internshipList: GetInternshipResponse[];
}

export interface Option {
  name: string;
  value: number;
}

export interface GetInstutitionAdvisorByIdResponse {
  id: string;
  email: string;
  instutitionName: string;
  password: string;
}

export interface GetInternshipResponse {
  id: string;
  studentId: string;
  personelId: string;
  studentName: string;
  studentSurname: string;
  department: string;
  companyName: string;
  courseId: string;
  startDate: Date;
  endDate: Date;
  internshipStatusIdByPeronel: number;
  internshipStatusIdBySchool: number;
  internshipDetailLength: number;
  studentSchoolId: number;
  internsipDetailList: GetFormDetailResponse[];
}

export interface GetAdvisorResponseDto {
  id: string;
  name: string;
  surname: string;
  email: string;
  password: string;
  isActive: boolean;
  department: string;
  totalInternships: number;
  totalInternshipForms: number;
  advisorSchoolId: number;
}

export interface CreateForm3Request {
  studentId: string;
  internshipId: string;
  schoolId: number;
  grade: number;
  startDate: Date;
  endDate: Date;
  q1Id: number;
  q2Id: number;
  q3Id: number;
  firmName: string;
  firmType: string;
  country: string;
  departmentName: string;
  firmAddress: string;
  number: string;
  totalNumberOfEmployee: number;
  email: string;
  name: string;
  surname: string;
  phone: string;
  position: string;
}

export interface GetForm3Response {
  id: string;
  studentId: string;
  internshipId: string;
  schoolId: number;
  grade: number;
  startDate: Date;
  endDate: Date;
  q1Id: number;
  q2Id: number;
  q3Id: number;
  firmName: string;
  firmType: string;
  country: string;
  departmentName: string;
  firmAddress: string;
  number: string;
  totalNumberOfEmployee: number;
  email: string;
  name: string;
  surname: string;
  phone: string;
  position: string;
}

export interface CreateAnnouncementRequest {
  title: string;
  status: boolean;
  startDate: Date;
  endDate: Date;
  description: string;
  advisorId: string;
  data?: string;
}

export interface GetAnnouncementResponse {
  id: string;
  title: string;
  status: boolean;
  startDate: Date;
  endDate: Date;
  description: string;
  data?: string;
  advisorId: string;
  studentList: GetStudentResponse[];
}

export interface GetStudentResponse {
  id: string;
  advisorId: string;
  name: string;
  surname: string;
  email: string;
  password: string;
  studentSchoolId: number;
  isActive: boolean;
}

export interface GetStudentByIdResponse {
  id: string;
  advisorId: string;
  name: string;
  surname: string;
  email: string;
  password: string;
  studentSchoolId: string;
  isActive: boolean;
  internshipDone: boolean;
  department: string;
}

export interface UpdateInternshipDetailStatusRequest {
  id: string;
  statusId: number;
}

export interface UpdateInternshipStatusRequest {
  id: string;
  statusId: number;
}

export interface GetForm4Response {
  id: string;
  studentId: string;
  internshipId: string;
  studentName: string;
  studentSurname: string;
  courseCode: string;
  schoolId: number;
  studentDepartment: string;
  studentGrade: number;
  studentEmail: string;
  startDate: Date;
  endDate: Date;
  sndDate: Date;
  q1: string;
  q2: string;
  q3: string;
  q4: string;
  q5: string;
  q6: string;
  q7: string;
  q8: string;
  q9: string;
  q10: string;
  generalAssesment: string;
  instutitionPersonName: string;
  instutitionPersonSurname: string;
  instutitionPersonEmail: string;
  instutitionPersonPosition: string;
  instutitionPersonNumber: string;
  rejectReason?: string;
  approvalStatusId: number;
}
