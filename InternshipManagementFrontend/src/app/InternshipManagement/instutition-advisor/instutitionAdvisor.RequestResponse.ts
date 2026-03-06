export interface CreateInstutitionAdvisorRequest {
  name: string;
  surname: string;
  title: string;
  instutitionName: string;
  email: string;
  password: string;
}

export interface UpdateInsutitionAdvisorRequest {
  id: string;
  name: string;
  surname: string;
  title: string;
  instutitionName: string;
  email: string;
  password: string;
}

export interface CreateForm4Request {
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
  approvalStatusId: number;
  rejectReason: string;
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

export interface Option {
  name: string;
  value: number;
}

export interface UpdateInternshipStatusRequest {
  id: string;
  statusId: number;
}

export interface GetFormDetailResponse {
  id: string;
  internshipId: string;
  department: string;
  dailySubject: string;
  pageNumber: number;
  explanation: string;
  date: Date;
  internshipDetailStatusIdBySchool: number;
  internshipStatusIdByPersonnel: number;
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

export interface GetFormDetailResponse {
  id: string;
  internshipId: string;
  department: string;
  dailySubject: string;
  pageNumber: number;
  explanation: string;
  date: Date;
  internshipDetailStatusIdBySchool: number;
  internshipStatusIdByPersonel: number;
}

export interface GetInternshipResponse {
  id: string;
  studentId: string;
  studentSchoolId: number;
  personelId: string;
  studentName: string;
  studentSurname: string;
  studentEmail: string;
  department: string;
  companyName: string;
  courseId: string;
  startDate: Date;
  endDate: Date;
  internshipStatusIdByPeronel: number;
  internshipStatusIdBySchool: number;
  internshipDetailLength: number;
  internsipDetailList: GetFormDetailResponse[];
}

export interface GetInstutitionAdvisorByIdResponse {
  id: string;
  email: string;
  instutitionName: string;
  password: string;
}

export interface UpdateInternshipDetailStatusRequest {
  id: string;
  statusId: number;
}
