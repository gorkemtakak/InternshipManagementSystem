export interface CreateStudentRequest {
  id: string;
  advisorId: string;
  name: string;
  surname: string;
  email: string;
  password: string;
  studentSchoolId: string;
}

export interface UpdateStudentRequest {
  id: string;
  advisorId: string;
  name: string;
  surname: string;
  email: string;
  password: string;
  studentSchoolId: string;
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

export interface CreateForm1Request {
  studentId: string;
  internshipId: string;
  q1Id: number;
  q2Id: number;
  q3Id: number;
  q4Id: number;
  q5Id: number;
  q6Id: number;
  q7Id: number;
  q8Id: number;
  q9: string;
  q10: string;
  q11: string;
  q12: string;
  q13: string;
  q14: string;
  q15: string;
}

export interface GetForm1Response {
  id: string;
  studentId: string;
  internshipId: string;
  q1Id: number;
  q2Id: number;
  q3Id: number;
  q4Id: number;
  q5Id: number;
  q6Id: number;
  q7Id: number;
  q8Id: number;
  q9: string;
  q10: string;
  q11: string;
  q12: string;
  q13: string;
  q14: string;
  q15: string;
}

export interface CreateForm2Request {
  studentId: string;
  internshipId: string;
  description: string;
}

export interface GetForm2Response {
  id: string;
  studentId: string;
  internshipId: string;
  description: string;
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

export interface CreateInternshipRequest {
  id: string;
  institutionId: string;
  internshipFormId: string;
  courseId: string;
  serviceArea: string;
  totalNumberOfEmployee: number;
  companyName: string;
  startDate: Date;
  endDate: Date;
}

export interface GetFormResponse {
  id: string;
  studentId: string;
  studentName: string;
  studentSurname: string;
  department: string;
  companyName: string;
  courseId: string;
  startDate: Date;
  endDate?: Date;
  internshipStatusIdBySchool: number;
  internshipStatusIdByPersonnel: number;
  detailList: GetFormDetailResponse[];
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

export interface UpdateInternshipRequest {
  id: string;
  studentName: string;
  studentSurname: string;
  department: string;
  companyName: string;
  courseId: string;
  startDate: Date;
  endDate: Date;
}

export interface CreateInternshipDetailRequest {
  id: string;
  internshipId: string;
  pageNumber: number;
  dailySubject: string;
  explanation: string;
  department: string;
}

export interface UpdateInternshipDetailRequest {
  id: string;
  department: string;
  dailySubject: string;
  pageNumber: number;
  explanation: string;
}

export interface CreateInternshipFormRequest {
  studentId: string;
  studentIdentityNumber: number;
  studentName: string;
  studentSurname: string;
  studentPhoneNumber: string;
  faculty: string;
  department: string;
  classYear: string;
  courseCode: string;
  address: string;
  phoneNumber: string;
  internshipTypeId: number;
  startDate: Date;
  endDate: Date;
  dateCount: number;
  isDependentToParent: boolean;
  authorizedPersonEmail: string;
  authorizedPersonTitle: string;
  instutitionName: string;
}

export interface UpdateInternshipFormToDetermineInstutitionRequest {
  id: string;
  institutionName: string;
  address: string;
  phoneNumber: string;
  authorizedPersonTitle: string;
}

export interface UpdateInternshipFormRequest {
  id: string;
  studentId: string;
  studentIdentityNumber: number;
  studentName: string;
  studentSurname: string;
  studentPhoneNumber: string;
  faculty: string;
  department: string;
  classYear: string;
  courseCode: string;
  internshipTypeId: number;
  internshipStatusId: number;
  startDate: Date;
  endDate: Date;
  dateCount: number;
  isDependentToParent: boolean;
}

export interface UpdateInternshipFormStatusRequest {
  id: string;
  statusId: number;
  rejectReason?: string;
}

export interface GetInternshipFormResponse {
  id: string;
  studentId: string;
  studentIdentityNumber: number;
  studentName: string;
  studentSurname: string;
  studentPhoneNumber: string;
  faculty: string;
  department: string;
  classYear: string;
  courseCode: string;
  internshipTypeId: number;
  internshipFormStatusId: number;
  rejectionReason?: string;
  startDate: Date;
  endDate?: Date;
  dateCount: number;
  isDependentToParent: boolean;
  institutionName?: string;
  adress?: string;
  phoneNumber?: string;
  authorizedPersonTitle?: string;
  authorizedPersonEmail: string;
  formImage?: string;
  email: string;
}

export interface UploadImageToFormRequest {
  id: string;
  courseCode: string;
  image: string;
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

export interface GetAdvisorResponseDto {
  id: string;
  name: string;
  surname: string;
  email: string;
  password: string;
  department: string;
  isActive: boolean;
}

export interface Option {
  name: string;
  value: number;
}
